/**
 * @cli/src/core/engine.ts
 * CLI-side engine bridge.
 * Imports the shared engine from the @stackforge/core workspace package.
 * This is the ONLY place the CLI connects to the shared engine.
 * Do not import engine logic elsewhere in the CLI.
 */

import {
  resolveStack,
  generateOutput,
  StackSelectionSchema,
  type GeneratedOutput,
} from "@stackforge/core";

/**
 * Parses and generates output from a raw JSON stack config file.
 * Used by the `stackforge preview` command.
 */
export function generateFromFile(config: unknown): GeneratedOutput {
  const parsed = StackSelectionSchema.safeParse(config);
  if (!parsed.success) {
    throw new Error(
      `Invalid stack config: ${JSON.stringify(parsed.error.flatten(), null, 2)}`
    );
  }

  const stack = resolveStack(parsed.data);

  return generateOutput(stack);
}

export { resolveStack, generateOutput };
