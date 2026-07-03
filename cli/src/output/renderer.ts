/**
 * @cli/src/output/renderer.ts
 * Terminal output renderer for generated commands using picocolors.
 * Renders CommandBlocks in a clean terminal style with styled boxes.
 */

import pc from "picocolors";
import type { GeneratedOutput } from "@stackforge/core";

interface RenderOptions {
  isPreview?: boolean;
}

export function renderOutput(
  output: GeneratedOutput,
  options: RenderOptions = {}
): void {
  const { isPreview = false } = options;

  console.log();
  console.log(pc.bold(pc.blue(`  StackForge ${isPreview ? "Preview" : "Generator"}`)));
  console.log(pc.dim("  ──────────────────────────────────────────"));
  console.log();

  // Compatibility summary
  const issues = output.compatibility.filter(
    (r) => r.status === "incompatible" || r.status === "deprecated"
  );
  const warnings = output.compatibility.filter(
    (r) => r.status === "needs-review"
  );

  if (issues.length > 0) {
    console.log(pc.red("  [!] Compatibility Issues:"));
    for (const issue of issues) {
      console.log(`      ${pc.red("✗")}  ${issue.message}`);
      if (issue.suggestion) {
        console.log(`         ${pc.dim("→")} ${pc.yellow(issue.suggestion)}`);
      }
    }
    console.log();
  }

  if (warnings.length > 0) {
    console.log(pc.yellow("  [?] Review Needed:"));
    for (const w of warnings) {
      console.log(`      ${pc.yellow("⚠")}  ${w.message}`);
    }
    console.log();
  }

  if (output.isValid) {
    console.log(`  ${pc.green("✓")}  ${pc.dim("All compatibility checks passed")}\n`);
  }

  // Command blocks
  for (const block of output.commands) {
    console.log(`  ${pc.cyan(pc.bold(`▶ ${block.label}`))}`);
    
    // Draw box for commands
    console.log(pc.dim("  ┌───────────────────────────────────────────────────────────"));
    for (const cmd of block.commands) {
      console.log(`${pc.dim("  │")} ${pc.green("$")} ${cmd}`);
    }
    console.log(pc.dim("  └───────────────────────────────────────────────────────────"));

    if (block.note) {
      console.log(`    ${pc.dim("↳")} ${pc.italic(pc.gray(block.note))}`);
    }
    console.log();
  }
}
