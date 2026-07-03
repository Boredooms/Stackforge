/**
 * @lib/engine/command-builder.ts
 * Deterministic command generation engine.
 * Takes a resolved StackSelection and returns ordered CommandBlocks.
 * All package manager translation happens here via the PM translation map.
 * Never hardcode command strings in UI or CLI — always use this module.
 */

import type {
  StackSelection,
  CommandBlock,
  Framework,
  Database,
  ORM,
  AuthProvider,
  UILibrary,
  DeploymentTarget,
  DevTool,
} from "../schemas/stack";
import { getPMMeta } from "../constants/package-managers";

// ─── Framework Init Commands ──────────────────────────────────────────────

function getFrameworkInitCommands(
  framework: Framework,
  projectName: string,
  stack: StackSelection
): string[] {
  const pm = getPMMeta(stack.packageManager);

  switch (framework) {
    case "nextjs":
      return [
        `${pm.create} next-app@latest ${projectName} --typescript --tailwind --eslint --app --import-alias "@/*" --use-${stack.packageManager}`,
        `cd ${projectName}`,
      ];
    case "react-vite":
      return [
        `${pm.create} vite@latest ${projectName} -- --template react-ts`,
        `cd ${projectName}`,
        `${pm.install}`,
      ];
    case "astro":
      return [
        `${pm.create} astro@latest ${projectName} -- --template minimal --typescript strict --no-git`,
        `cd ${projectName}`,
        `${pm.install}`,
      ];
    case "sveltekit":
      return [
        `${pm.create} svelte@latest ${projectName}`,
        `cd ${projectName}`,
        `${pm.install}`,
      ];
    case "nuxt":
      return [
        `${pm.dlx} nuxi@latest init ${projectName}`,
        `cd ${projectName}`,
        `${pm.install}`,
      ];
    case "remix":
      return [
        `${pm.create} remix@latest ${projectName}`,
        `cd ${projectName}`,
        `${pm.install}`,
      ];
    case "hono":
      return [
        `${pm.create} hono@latest ${projectName}`,
        `cd ${projectName}`,
        `${pm.install}`,
      ];
    case "express":
      return [
        `mkdir ${projectName} && cd ${projectName}`,
        `${pm.install.replace("install", "init")} -y`,
        `${pm.add} express`,
        `${pm.addDev} typescript @types/node @types/express ts-node`,
      ];
    case "nestjs":
      return [
        `${pm.dlx} @nestjs/cli new ${projectName}`,
        `cd ${projectName}`,
      ];
    case "fastify":
      return [
        `mkdir ${projectName} && cd ${projectName}`,
        `${pm.install.replace("install", "init")} -y`,
        `${pm.add} fastify`,
        `${pm.addDev} typescript @types/node ts-node`,
      ];
    default:
      return [`mkdir ${projectName} && cd ${projectName}`];
  }
}

// ─── Styling Commands ─────────────────────────────────────────────────────

function getStylingCommands(stack: StackSelection): string[] {
  const pm = getPMMeta(stack.packageManager);
  // Tailwind is already included in the Next.js/Astro scaffold
  if (
    stack.styling === "tailwind" &&
    (stack.framework === "nextjs" || stack.framework === "astro")
  ) {
    return [];
  }
  if (stack.styling === "tailwind") {
    return [
      `${pm.addDev} tailwindcss @tailwindcss/vite`,
    ];
  }
  if (stack.styling === "styled-components") {
    return [`${pm.add} styled-components`, `${pm.addDev} @types/styled-components`];
  }
  if (stack.styling === "scss") {
    return [`${pm.addDev} sass`];
  }
  return [];
}

// ─── UI Library Commands ──────────────────────────────────────────────────

function getUILibraryCommands(uiLibrary: UILibrary, stack: StackSelection): string[] {
  const pm = getPMMeta(stack.packageManager);
  switch (uiLibrary) {
    case "shadcn":
      return [`${pm.dlx} shadcn@latest init`];
    case "radix":
      return [`${pm.add} @radix-ui/themes`];
    case "nextui":
      return [`${pm.add} @nextui-org/react framer-motion`];
    case "mantine":
      return [`${pm.add} @mantine/core @mantine/hooks`];
    case "chakra":
      return [`${pm.add} @chakra-ui/react @emotion/react @emotion/styled framer-motion`];
    case "antd":
      return [`${pm.add} antd`];
    case "none":
    default:
      return [];
  }
}

// ─── Database Commands ────────────────────────────────────────────────────

function getDatabaseCommands(database: Database, stack: StackSelection): string[] {
  const pm = getPMMeta(stack.packageManager);
  switch (database) {
    case "supabase":
      return [`${pm.add} @supabase/supabase-js`];
    case "convex":
      return [
        `${pm.add} convex`,
        `${pm.dlx} convex dev`,
      ];
    case "neon":
      return [`${pm.add} @neondatabase/serverless`];
    case "turso":
      return [`${pm.add} @libsql/client`];
    case "firebase":
      return [`${pm.add} firebase`];
    case "mongodb":
      return [`${pm.add} mongodb`];
    case "postgresql":
    case "mysql":
    case "sqlite":
    case "none":
    default:
      return [];
  }
}

// ─── ORM Commands ────────────────────────────────────────────────────────

function getORMCommands(orm: ORM, stack: StackSelection): string[] {
  const pm = getPMMeta(stack.packageManager);
  switch (orm) {
    case "prisma":
      return [
        `${pm.addDev} prisma`,
        `${pm.add} @prisma/client`,
        `${pm.dlx} prisma init`,
      ];
    case "drizzle":
      return [
        `${pm.add} drizzle-orm`,
        `${pm.addDev} drizzle-kit`,
      ];
    case "mongoose":
      return [`${pm.add} mongoose`];
    case "kysely":
      return [`${pm.add} kysely`];
    case "none":
    default:
      return [];
  }
}

// ─── Auth Commands ────────────────────────────────────────────────────────

function getAuthCommands(auth: AuthProvider, stack: StackSelection): string[] {
  const pm = getPMMeta(stack.packageManager);
  switch (auth) {
    case "better-auth":
      return [`${pm.add} better-auth`];
    case "clerk":
      if (stack.framework === "nextjs") {
        return [`${pm.add} @clerk/nextjs`];
      }
      return [`${pm.add} @clerk/clerk-react`];
    case "next-auth":
      return [`${pm.add} next-auth@beta`];
    case "supabase-auth":
      // already included with @supabase/supabase-js
      return [];
    case "firebase-auth":
      return [`${pm.add} firebase`];
    case "auth0":
      return [`${pm.add} @auth0/nextjs-auth0`];
    case "none":
    default:
      return [];
  }
}

// ─── Dev Tools Commands ───────────────────────────────────────────────────

function getDevToolCommands(devTools: DevTool[], stack: StackSelection): string[] {
  const pm = getPMMeta(stack.packageManager);
  const commands: string[] = [];

  if (devTools.includes("eslint") || devTools.includes("prettier")) {
    const pkgs: string[] = [];
    if (devTools.includes("prettier")) pkgs.push("prettier");
    if (
      devTools.includes("eslint") &&
      stack.framework !== "nextjs" // nextjs includes eslint-config-next
    ) {
      pkgs.push("eslint");
    }
    if (pkgs.length > 0) {
      commands.push(`${pm.addDev} ${pkgs.join(" ")}`);
    }
  }
  if (devTools.includes("husky") && devTools.includes("lint-staged")) {
    commands.push(`${pm.addDev} husky lint-staged`);
    commands.push(`${pm.dlx} husky init`);
  } else if (devTools.includes("husky")) {
    commands.push(`${pm.addDev} husky`);
    commands.push(`${pm.dlx} husky init`);
  }
  if (devTools.includes("vitest")) {
    commands.push(`${pm.addDev} vitest @vitest/ui jsdom`);
  }
  if (devTools.includes("playwright")) {
    commands.push(`${pm.addDev} @playwright/test`);
    commands.push(`${pm.dlx} playwright install`);
  }

  return commands;
}

// ─── Deployment Commands ──────────────────────────────────────────────────

function getDeploymentCommands(
  deployment: DeploymentTarget,
  stack: StackSelection
): string[] {
  const pm = getPMMeta(stack.packageManager);
  switch (deployment) {
    case "vercel":
      return [`${pm.addDev} vercel`];
    case "cloudflare":
      return [
        `${pm.addDev} wrangler`,
        `${pm.dlx} wrangler login`,
      ];
    case "railway":
    case "fly-io":
    case "render":
    case "netlify":
    case "none":
    default:
      return [];
  }
}

// ─── Main Builder ─────────────────────────────────────────────────────────

/**
 * Builds ordered command blocks for a validated StackSelection.
 * The output is deterministic and ready for terminal/shell/CLI rendering.
 *
 * @param stack - A validated StackSelection
 * @param projectName - The target project folder name (default: "my-app")
 * @returns Ordered array of CommandBlock objects
 */
export function buildCommands(
  stack: StackSelection,
  projectName = "my-app"
): CommandBlock[] {
  const blocks: CommandBlock[] = [];

  // 1. Framework initialization
  const initCmds = getFrameworkInitCommands(stack.framework, projectName, stack);
  if (initCmds.length > 0) {
    blocks.push({
      label: "Create Project",
      commands: initCmds,
      note: `Initializes a new ${stack.framework} project named '${projectName}'`,
    });
  }

  // 2. Styling
  const stylingCmds = getStylingCommands(stack);
  if (stylingCmds.length > 0) {
    blocks.push({ label: "Install Styling", commands: stylingCmds });
  }

  // 3. UI Library
  const uiCmds = getUILibraryCommands(stack.uiLibrary, stack);
  if (uiCmds.length > 0) {
    blocks.push({
      label: "Install UI Library",
      commands: uiCmds,
      note:
        stack.uiLibrary === "shadcn"
          ? "Run shadcn init to configure components"
          : undefined,
    });
  }

  // 4. Database
  const dbCmds = getDatabaseCommands(stack.database, stack);
  if (dbCmds.length > 0) {
    blocks.push({
      label: "Install Database",
      commands: dbCmds,
      note:
        stack.database === "convex"
          ? "Run 'npx convex dev' to link your Convex cloud project"
          : undefined,
    });
  }

  // 5. ORM
  const ormCmds = getORMCommands(stack.orm, stack);
  if (ormCmds.length > 0) {
    blocks.push({ label: "Install ORM", commands: ormCmds });
  }

  // 6. Auth
  const authCmds = getAuthCommands(stack.auth, stack);
  if (authCmds.length > 0) {
    blocks.push({ label: "Install Auth", commands: authCmds });
  }

  // 7. Dev Tools
  const devToolCmds = getDevToolCommands(stack.devTools, stack);
  if (devToolCmds.length > 0) {
    blocks.push({ label: "Install Dev Tools", commands: devToolCmds });
  }

  // 8. Deployment
  const deployCmds = getDeploymentCommands(stack.deployment, stack);
  if (deployCmds.length > 0) {
    blocks.push({ label: "Install Deployment Tools", commands: deployCmds });
  }

  return blocks;
}
