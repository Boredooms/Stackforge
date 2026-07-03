/**
 * @cli/src/prompts/index.ts
 * Interactive Clack-based wizard that mirrors the web generator flow.
 * Each prompt step corresponds to a wizard step in the web app.
 * All stack logic is delegated to the shared engine.
 */

import * as p from "@clack/prompts";
import pc from "picocolors";
import { resolveStack, generateOutput } from "../core/engine.js";
import { renderOutput } from "../output/renderer.js";
import { executeCommands } from "../core/executor.js";
import {
  CATEGORIES,
  FRAMEWORK_OPTIONS, LANGUAGE_OPTIONS, PACKAGE_MANAGER_OPTIONS, STYLING_OPTIONS,
  UI_LIBRARY_OPTIONS, DATABASE_OPTIONS, ORM_OPTIONS, AUTH_OPTIONS,
  DEPLOYMENT_OPTIONS, DEV_TOOL_OPTIONS,
  getTemplate, resolveFromTemplate,
  type ProjectCategory, type Framework, type Language, type PackageManager, type Styling,
  type UILibrary, type Database, type ORM, type AuthProvider, type DeploymentTarget, type DevTool,
} from "@stackforge/core";

interface CreateFlowOptions {
  projectName: string;
  template?: string;
  pm?: string;
  confirm?: boolean;
  dryRun?: boolean;
  execute?: boolean;
  force?: boolean;
  timeout?: string;
}

const VALID_PMS = ["npm", "pnpm", "bun", "yarn"];

export async function runCreateFlow(options: CreateFlowOptions): Promise<void> {
  const { projectName = "my-app", dryRun = false } = options;

  console.clear();

  p.intro(`${pc.bgCyan(pc.black(" STACKFORGE "))} ${pc.dim("Generate your perfect dev stack")}`);

  // ── Template mode: skip the wizard entirely and load a built-in stack ──
  if (options.template) {
    const template = getTemplate(options.template);
    if (!template) {
      p.cancel(`Unknown template: "${options.template}". Run "stackforge preview --help" or check the docs for valid template IDs.`);
      process.exit(1);
    }

    const overrides = options.pm && VALID_PMS.includes(options.pm)
      ? { packageManager: options.pm as PackageManager }
      : undefined;

    const stack = resolveFromTemplate(template, overrides);
    await finishFlow(stack, projectName, options, dryRun);
    return;
  }

  // 1. Category
  const category = await p.select({
    message: "What are you building?",
    options: CATEGORIES.map(c => ({ label: c.label, value: c.id, hint: c.description })),
  });
  if (p.isCancel(category)) { p.cancel("Operation cancelled."); process.exit(0); }

  // 2. Framework
  const framework = await p.select({
    message: "Choose a framework:",
    options: FRAMEWORK_OPTIONS.map(f => ({ label: f.label, value: f.id, hint: f.description })),
  });
  if (p.isCancel(framework)) { p.cancel("Operation cancelled."); process.exit(0); }

  // 3. Language
  const language = await p.select({
    message: "Language:",
    options: LANGUAGE_OPTIONS.map(l => ({ label: l.label, value: l.id })),
  });
  if (p.isCancel(language)) { p.cancel("Operation cancelled."); process.exit(0); }

  // 4. Package Manager
  const pmChoice = options.pm && VALID_PMS.includes(options.pm)
    ? options.pm
    : undefined;

  let packageManager = pmChoice;
  if (!packageManager) {
    packageManager = await p.select({
      message: "Package manager:",
      options: PACKAGE_MANAGER_OPTIONS.map(pm => ({ label: pm.label, value: pm.id })),
    }) as string;
    if (p.isCancel(packageManager)) { p.cancel("Operation cancelled."); process.exit(0); }
  }

  // 5. Styling
  const styling = await p.select({
    message: "Styling system:",
    options: STYLING_OPTIONS.map(s => ({ label: s.label, value: s.id })),
  });
  if (p.isCancel(styling)) { p.cancel("Operation cancelled."); process.exit(0); }

  // 6. UI Library
  const uiLibrary = await p.select({
    message: "UI library:",
    options: UI_LIBRARY_OPTIONS.map(u => ({ label: u.label, value: u.id })),
  });
  if (p.isCancel(uiLibrary)) { p.cancel("Operation cancelled."); process.exit(0); }

  // 7. Database
  const database = await p.select({
    message: "Database:",
    options: DATABASE_OPTIONS.map(d => ({ label: d.label, value: d.id })),
  });
  if (p.isCancel(database)) { p.cancel("Operation cancelled."); process.exit(0); }

  // 8. ORM
  const orm = await p.select({
    message: "ORM / data layer:",
    options: ORM_OPTIONS.map(o => ({ label: o.label, value: o.id })),
  });
  if (p.isCancel(orm)) { p.cancel("Operation cancelled."); process.exit(0); }

  // 9. Auth
  const auth = await p.select({
    message: "Authentication:",
    options: AUTH_OPTIONS.map(a => ({ label: a.label, value: a.id })),
  });
  if (p.isCancel(auth)) { p.cancel("Operation cancelled."); process.exit(0); }

  // 10. Deployment
  const deployment = await p.select({
    message: "Deployment target:",
    options: DEPLOYMENT_OPTIONS.map(d => ({ label: d.label, value: d.id })),
  });
  if (p.isCancel(deployment)) { p.cancel("Operation cancelled."); process.exit(0); }

  // 11. Extras
  const devTools = await p.multiselect({
    message: "Dev tools & extras:",
    options: DEV_TOOL_OPTIONS.map(d => ({ label: d.label, value: d.id })),
    required: false,
    initialValues: ["eslint", "prettier"]
  });
  if (p.isCancel(devTools)) { p.cancel("Operation cancelled."); process.exit(0); }

  const stack = resolveStack({
    category: category as ProjectCategory,
    framework: framework as Framework,
    language: language as Language,
    packageManager: packageManager as PackageManager,
    styling: styling as Styling,
    uiLibrary: uiLibrary as UILibrary,
    database: database as Database,
    orm: orm as ORM,
    auth: auth as AuthProvider,
    deployment: deployment as DeploymentTarget,
    devTools: devTools as DevTool[]
  });

  await finishFlow(stack, projectName, options, dryRun);
}

/**
 * Shared tail of the create flow: generate output, render it, and — if
 * the user opted in — confirm and execute the generated commands.
 * Used by both the interactive wizard and --template shortcut.
 */
async function finishFlow(
  stack: ReturnType<typeof resolveStack>,
  projectName: string,
  options: CreateFlowOptions,
  dryRun: boolean
): Promise<void> {
  const s = p.spinner();
  s.start("Validating stack and generating commands");

  // Small delay for the spinner effect
  await new Promise(r => setTimeout(r, 400));

  const output = generateOutput(stack, projectName);

  s.stop("Stack resolved successfully");

  renderOutput(output, { isPreview: dryRun });

  const hasBlockingIssues = output.compatibility.some((r) => r.status === "incompatible");

  if (dryRun) {
    p.outro(`${pc.dim("Dry run — no commands were executed.")}`);
    return;
  }

  if (!options.execute) {
    p.note(
      "Copy the commands above to run them manually, or re-run with --execute to have\nStackForge run them for you (you'll be asked to confirm first).",
      "Execution"
    );
    p.outro(`✨ Good luck with your project!`);
    return;
  }

  // ── --execute was passed: confirm (unless --no-confirm) and run ──
  if (hasBlockingIssues && !options.force) {
    p.log.error(pc.red("Refusing to execute: this stack has incompatible selections."));
    p.log.message(pc.dim("Re-run with --force to execute anyway, or fix the selections above."));
    p.outro("Execution skipped.");
    process.exitCode = 1;
    return;
  }

  if (options.confirm !== false) {
    const shouldRun = await p.confirm({
      message: hasBlockingIssues
        ? "This stack has compatibility warnings. Run the commands above anyway?"
        : "Run the commands above now? This will create files and install packages.",
      initialValue: false,
    });
    if (p.isCancel(shouldRun) || !shouldRun) {
      p.cancel("Execution cancelled. Nothing was run.");
      return;
    }
  }

  const timeoutMs = options.timeout ? Number(options.timeout) * 1000 : undefined;

  p.log.step("Running commands — press Ctrl+C at any time to stop.");

  const result = executeCommands(output, {
    force: options.force,
    timeoutMs: Number.isFinite(timeoutMs) ? timeoutMs : undefined,
  });

  if (result.ok) {
    p.outro(pc.green(`✓ ${projectName} is ready. Good luck with your project!`));
    return;
  }

  p.log.error(pc.red(result.reason ?? "Execution failed."));
  if (result.failedBlock) p.log.message(`  Block: ${result.failedBlock}`);
  if (result.failedCommand) p.log.message(`  Command: ${result.failedCommand}`);
  p.outro(pc.red("Setup stopped early. Fix the issue above and re-run, or finish the remaining steps manually."));
  process.exitCode = 1;
}
