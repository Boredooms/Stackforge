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
  .option("-t, --template <id>", "Use a built-in template (e.g. saas-next-supabase)")
  .option("--pm <manager>", "Package manager: npm | pnpm | bun | yarn", "npm")
  .option("--no-confirm", "Skip confirmation before running commands")
  .option("--dry-run", "Preview commands without executing")
  .action(async (projectName: string, options) => {
    await runCreateFlow({ projectName, ...options });
  });
