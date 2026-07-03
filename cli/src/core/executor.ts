/**
 * @cli/src/core/executor.ts
 * Executes a resolved GeneratedOutput's commands on the user's machine.
 *
 * Safety model — read before changing anything in this file:
 * - Execution is always opt-in. Nothing in this module runs unless the
 *   caller (create.ts / prompts/index.ts) explicitly invokes it after the
 *   user passed --execute and confirmed (or passed --no-confirm knowingly).
 * - Refuses to run when the resolved stack has "incompatible" compatibility
 *   results, unless the caller passes { force: true }.
 * - Every command is printed before it runs — nothing executes silently.
 * - Commands run sequentially. Execution stops immediately on the first
 *   non-zero exit code or spawn error; it never continues past a failure.
 * - Uses inherited stdio so interactive sub-installers (shadcn init,
 *   prisma init, wrangler login, convex dev) can still prompt the user
 *   directly instead of hanging silently.
 * - "cd <dir>" segments are never spawned as a subprocess (a child
 *   process's cwd change doesn't survive it anyway). Instead we track a
 *   virtual working directory across commands, exactly like a shell
 *   script would, and validate the target directory exists before
 *   "moving" into it.
 * - An optional timeout guards non-interactive (headless/CI/agent) runs
 *   so a stuck OAuth prompt or hung installer can't block forever with
 *   no human present to intervene.
 */

import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import pc from "picocolors";
import type { GeneratedOutput } from "@stackforge/core";

export interface ExecuteOptions {
  /** Run even if "incompatible" compatibility results were found. */
  force?: boolean;
  /**
   * Max time (ms) any single command may run before being killed.
   * Leave undefined for no timeout (used when a human is present).
   */
  timeoutMs?: number;
}

export interface ExecuteResult {
  ok: boolean;
  /** Human-readable reason execution stopped, if it failed. */
  reason?: string;
  /** The block label that was running when it failed, if any. */
  failedBlock?: string;
  /** The exact command that failed, if any. */
  failedCommand?: string;
  /** Exit code of the failed command, if known. */
  exitCode?: number | null;
}

/**
 * Splits a compound "a && b && c" command into ordered segments.
 * StackForge only ever generates simple "&&" chains — never subshells,
 * pipes, or redirects — so a plain split is safe here.
 */
function splitChain(command: string): string[] {
  return command
    .split("&&")
    .map((part) => part.trim())
    .filter(Boolean);
}

/** Matches a standalone `cd <path>` segment, unquoting if needed. */
function matchCd(segment: string): string | null {
  const match = segment.match(/^cd\s+(.+)$/);
  if (!match) return null;
  return match[1].trim().replace(/^["']|["']$/g, "");
}

function runSegment(
  segment: string,
  cwd: string,
  timeoutMs?: number
): { ok: boolean; exitCode: number | null; timedOut: boolean } {
  const result = spawnSync(segment, {
    cwd,
    shell: true,
    stdio: "inherit",
    timeout: timeoutMs,
  });

  if (result.error) {
    const err = result.error as NodeJS.ErrnoException;
    console.error(pc.red(`\n  ✗ Failed to run: ${segment}`));
    console.error(pc.dim(`    ${err.message}`));
    return { ok: false, exitCode: null, timedOut: err.code === "ETIMEDOUT" };
  }

  if (result.signal === "SIGTERM" && timeoutMs) {
    console.error(pc.red(`\n  ✗ Command timed out after ${Math.round(timeoutMs / 1000)}s: ${segment}`));
    return { ok: false, exitCode: result.status, timedOut: true };
  }

  return { ok: result.status === 0, exitCode: result.status, timedOut: false };
}

/**
 * Executes every command block in a GeneratedOutput, in order.
 * Never throws — always resolves to an ExecuteResult describing the
 * outcome, so callers can decide how to report it.
 */
export function executeCommands(
  output: GeneratedOutput,
  options: ExecuteOptions = {}
): ExecuteResult {
  const blockingIssues = output.compatibility.filter(
    (r) => r.status === "incompatible"
  );

  if (blockingIssues.length > 0 && !options.force) {
    return {
      ok: false,
      reason: "Refusing to execute: incompatible stack selections were found.",
      failedBlock: "Compatibility Check",
      failedCommand: blockingIssues.map((i) => i.message).join("; "),
    };
  }

  let cwd = process.cwd();

  for (const block of output.commands) {
    console.log(pc.cyan(pc.bold(`\n▶ ${block.label}`)));

    for (const command of block.commands) {
      for (const segment of splitChain(command)) {
        const cdTarget = matchCd(segment);

        if (cdTarget) {
          const nextCwd = resolve(cwd, cdTarget);
          if (!existsSync(nextCwd)) {
            console.error(pc.red(`  ✗ Directory does not exist: ${nextCwd}`));
            return {
              ok: false,
              reason: "Expected directory was not created by the previous command.",
              failedBlock: block.label,
              failedCommand: command,
            };
          }
          cwd = nextCwd;
          continue;
        }

        console.log(`  ${pc.dim("$")} ${segment}`);
        const { ok, exitCode, timedOut } = runSegment(segment, cwd, options.timeoutMs);

        if (!ok) {
          return {
            ok: false,
            reason: timedOut
              ? "Command exceeded its timeout and was killed."
              : `Command exited with code ${exitCode ?? "unknown"}.`,
            failedBlock: block.label,
            failedCommand: segment,
            exitCode,
          };
        }
      }
    }

    console.log(pc.green(`  ✓ ${block.label} complete`));
  }

  return { ok: true };
}
