/**
 * @cli/src/commands/preview.ts
 * `stackforge preview`
 * Loads a stack config JSON and prints the generated commands.
 * Safe — never executes anything.
 */

import { Command } from "commander";
import { readFileSync } from "fs";
import { renderOutput } from "../output/renderer.js";
import { generateFromFile } from "../core/engine.js";

export const previewCommand = new Command("preview")
  .description("Preview commands for a saved stack config JSON file")
  .argument("<config-file>", "Path to stack-config.json")
  .action(async (configFile: string) => {
    try {
      const raw = readFileSync(configFile, "utf-8");
      const config = JSON.parse(raw);
      const output = generateFromFile(config);
      renderOutput(output, { isPreview: true });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      console.error(`\nError: ${msg}\n`);
      process.exit(1);
    }
  });
