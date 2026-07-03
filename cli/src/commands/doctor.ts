/**
 * @cli/src/commands/doctor.ts
 * `stackforge doctor`
 * Checks the local environment for required CLI tooling
 * (node, npm, git, etc.) and reports readiness.
 */

import { Command } from "commander";
import { execSync } from "child_process";

interface Tool {
  name: string;
  command: string;
  required: boolean;
}

const TOOLS: Tool[] = [
  { name: "Node.js", command: "node --version", required: true },
  { name: "npm", command: "npm --version", required: true },
  { name: "git", command: "git --version", required: true },
  { name: "pnpm", command: "pnpm --version", required: false },
  { name: "bun", command: "bun --version", required: false },
  { name: "yarn", command: "yarn --version", required: false },
];

function checkTool(tool: Tool): { ok: boolean; version: string } {
  try {
    const version = execSync(tool.command, { stdio: "pipe" })
      .toString()
      .trim()
      .split("\n")[0];
    return { ok: true, version };
  } catch {
    return { ok: false, version: "not found" };
  }
}

export const doctorCommand = new Command("doctor")
  .description("Check local environment for required tooling")
  .action(() => {
    console.log("\nStackForge Doctor\n");

    let allRequired = true;

    for (const tool of TOOLS) {
      const { ok, version } = checkTool(tool);
      const icon = ok ? "✓" : tool.required ? "✗" : "–";
      const label = ok ? version : tool.required ? "MISSING (required)" : "not installed";
      console.log(`  ${icon}  ${tool.name.padEnd(12)} ${label}`);
      if (!ok && tool.required) allRequired = false;
    }

    console.log("");

    if (allRequired) {
      console.log("  All required tools found. You are ready to use StackForge.\n");
    } else {
      console.log("  Some required tools are missing. Install them and try again.\n");
      process.exit(1);
    }
  });
