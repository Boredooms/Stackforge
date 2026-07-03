/**
 * @lib/constants/package-managers.ts
 * Package manager command translation maps.
 * The command builder uses these to rewrite commands per PM selection.
 * This is the single source of truth for PM syntax — do not duplicate.
 */

import type { PackageManager } from "../schemas/stack";

export interface PackageManagerMeta {
  id: PackageManager;
  label: string;
  /** Base install command (e.g. "npm install") */
  install: string;
  /** Command for adding a production dependency (e.g. "npm install <pkg>") */
  add: string;
  /** Command for adding a dev dependency */
  addDev: string;
  /** Command for running a local script (e.g. "npm run dev") */
  run: string;
  /** Command for executing a package without installing (e.g. "npx") */
  dlx: string;
  /** Command for creating a new project (e.g. "npm create next-app@latest") */
  create: string;
  /** Whether to use "x" subcommand for dlx (bun x, pnpm dlx) */
  dlxPrefix: string;
}

export const PACKAGE_MANAGERS: PackageManagerMeta[] = [
  {
    id: "npm",
    label: "npm",
    install: "npm install",
    add: "npm install",
    addDev: "npm install -D",
    run: "npm run",
    dlx: "npx",
    create: "npm create",
    dlxPrefix: "npx",
  },
  {
    id: "pnpm",
    label: "pnpm",
    install: "pnpm install",
    add: "pnpm add",
    addDev: "pnpm add -D",
    run: "pnpm",
    dlx: "pnpm dlx",
    create: "pnpm create",
    dlxPrefix: "pnpm dlx",
  },
  {
    id: "bun",
    label: "bun",
    install: "bun install",
    add: "bun add",
    addDev: "bun add -d",
    run: "bun run",
    dlx: "bunx",
    create: "bun create",
    dlxPrefix: "bunx",
  },
  {
    id: "yarn",
    label: "Yarn",
    install: "yarn",
    add: "yarn add",
    addDev: "yarn add -D",
    run: "yarn",
    dlx: "yarn dlx",
    create: "yarn create",
    dlxPrefix: "yarn dlx",
  },
];

export const PM_MAP = new Map<PackageManager, PackageManagerMeta>(
  PACKAGE_MANAGERS.map((pm) => [pm.id, pm])
);

export function getPMMeta(id: PackageManager): PackageManagerMeta {
  const meta = PM_MAP.get(id);
  if (!meta) throw new Error(`Unknown package manager: ${id}`);
  return meta;
}

/**
 * Translates a command from npm syntax to the target package manager.
 * E.g. translateCommand("npx shadcn@latest init", "pnpm") → "pnpm dlx shadcn@latest init"
 */
export function translateCommand(
  command: string,
  pm: PackageManager
): string {
  const meta = getPMMeta(pm);
  return command
    .replace(/^npx\s+/, `${meta.dlxPrefix} `)
    .replace(/^npm install\s+-D\s+/, `${meta.addDev} `)
    .replace(/^npm install\s+/, `${meta.add} `)
    .replace(/^npm run\s+/, `${meta.run} `);
}
