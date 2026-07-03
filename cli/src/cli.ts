#!/usr/bin/env node
/**
 * @cli/src/cli.ts
 * StackForge CLI entry point.
 * Uses Commander for command routing and Inquirer for interactive prompts.
 * All stack logic is delegated to the shared engine in ../../lib/engine/.
 */

import { Command } from "commander";
import { createCommand } from "./commands/create.js";
import { previewCommand } from "./commands/preview.js";
import { doctorCommand } from "./commands/doctor.js";

const program = new Command();

program
  .name("stackforge")
  .description(
    "Generate complete, compatibility-checked dev stack setup commands"
  )
  .version("0.1.0");

// Register commands
program.addCommand(createCommand);
program.addCommand(previewCommand);
program.addCommand(doctorCommand);

// Default: show help if no command
program.action(() => {
  program.help();
});

program.parse(process.argv);
