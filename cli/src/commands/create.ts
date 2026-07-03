/**
 * @cli/src/commands/create.ts
 * `stackforge create [project-name]`
 * Interactive guided wizard that mirrors the web generator flow.
 * Uses the shared engine for all stack logic — zero duplication.
 */

import { Command } from "commander";
import { runCreateFlow } from "../prompts/index.js";

export const createCommand = new Command("create")
  .description("Create a new project with an interactive stack wizard")
  .argument("[project-name]", "Project directory name", "my-app")
  .option("-t, --template <id>", "Use a built-in template (e.g. saas-next-supabase), skipping the wizard")
  .option("--pm <manager>", "Package manager: npm | pnpm | bun | yarn")
  .option("--dry-run", "Generate and print commands only — never executes, ignores --execute")
  .option("-e, --execute", "Run the generated commands on this machine after confirmation")
  .option("--no-confirm", "Skip the confirmation prompt before executing (use with --execute)")
  .option("--force", "Execute even if incompatible stack selections were detected")
  .option("--timeout <seconds>", "Kill any single command that runs longer than this (useful for CI/headless runs)")
  .addHelpText(
    "after",
    `
Examples:
  $ stackforge create my-app                          Interactive wizard, prints commands only
  $ stackforge create my-app --execute                 Wizard, then confirm + run the commands
  $ stackforge create my-app -t saas-next-supabase      Skip the wizard, use a built-in template
  $ stackforge create my-app -t saas-next-supabase --execute --no-confirm
                                                        Non-interactive: template + auto-run,
                                                        for scripts, CI, or AI agents
  $ stackforge create my-app --dry-run                  Just show what would happen

Safety notes:
  - Nothing is ever executed without --execute. The default is preview-only.
  - With --execute, StackForge still asks for confirmation unless --no-confirm is set.
  - Execution stops immediately on the first failed command — it never continues past
    an error or leaves a half-finished project without telling you exactly what broke.
  - Stacks with incompatible selections refuse to execute unless --force is passed.`
  )
  .action(async (projectName: string, options) => {
    await runCreateFlow({ projectName, ...options });
  });
