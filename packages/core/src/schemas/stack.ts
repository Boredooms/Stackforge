/**
 * @lib/schemas/stack.ts
 * Core Zod schemas for StackForge stack selections, compatibility results,
 * and generated output. Used by both the web app and CLI — do not place
 * UI-specific or CLI-specific logic here.
 */

import { z } from "zod";

// ─── Project Categories ────────────────────────────────────────────────────

export const ProjectCategorySchema = z.enum([
  "web-app",
  "saas",
  "dashboard",
  "ai-app",
  "ai-agent",
  "ecommerce",
  "blog",
  "portfolio",
  "landing-page",
  "api",
  "mobile-app",
  "web3",
  "chrome-extension",
  "internal-tool",
]);

export type ProjectCategory = z.infer<typeof ProjectCategorySchema>;

// ─── Framework ────────────────────────────────────────────────────────────

export const FrameworkSchema = z.enum([
  "nextjs",
  "react-vite",
  "astro",
  "nuxt",
  "sveltekit",
  "remix",
  "express",
  "hono",
  "nestjs",
  "fastify",
]);

export type Framework = z.infer<typeof FrameworkSchema>;

// ─── Language ─────────────────────────────────────────────────────────────

export const LanguageSchema = z.enum(["typescript", "javascript"]);

export type Language = z.infer<typeof LanguageSchema>;

// ─── Package Manager ──────────────────────────────────────────────────────

export const PackageManagerSchema = z.enum(["npm", "pnpm", "bun", "yarn"]);

export type PackageManager = z.infer<typeof PackageManagerSchema>;

// ─── Styling ─────────────────────────────────────────────────────────────

export const StylingSchema = z.enum([
  "tailwind",
  "css-modules",
  "styled-components",
  "scss",
  "unocss",
  "none",
]);

export type Styling = z.infer<typeof StylingSchema>;

// ─── UI Library ───────────────────────────────────────────────────────────

export const UILibrarySchema = z.enum([
  "shadcn",
  "radix",
  "nextui",
  "mantine",
  "chakra",
  "antd",
  "none",
]);

export type UILibrary = z.infer<typeof UILibrarySchema>;

// ─── Database ─────────────────────────────────────────────────────────────

export const DatabaseSchema = z.enum([
  "supabase",
  "convex",
  "postgresql",
  "mysql",
  "sqlite",
  "mongodb",
  "neon",
  "firebase",
  "turso",
  "none",
]);

export type Database = z.infer<typeof DatabaseSchema>;

// ─── ORM ──────────────────────────────────────────────────────────────────

export const ORMSchema = z.enum([
  "prisma",
  "drizzle",
  "mongoose",
  "kysely",
  "none",
]);

export type ORM = z.infer<typeof ORMSchema>;

// ─── Auth Provider ────────────────────────────────────────────────────────

export const AuthProviderSchema = z.enum([
  "better-auth",
  "clerk",
  "next-auth",
  "supabase-auth",
  "firebase-auth",
  "auth0",
  "none",
]);

export type AuthProvider = z.infer<typeof AuthProviderSchema>;

// ─── Deployment Target ────────────────────────────────────────────────────

export const DeploymentTargetSchema = z.enum([
  "vercel",
  "netlify",
  "cloudflare",
  "railway",
  "fly-io",
  "render",
  "none",
]);

export type DeploymentTarget = z.infer<typeof DeploymentTargetSchema>;

// ─── Optional Dev Tools ───────────────────────────────────────────────────

export const DevToolSchema = z.enum([
  "eslint",
  "prettier",
  "husky",
  "lint-staged",
  "vitest",
  "playwright",
  "docker",
  "github-actions",
  "storybook",
  "turborepo",
]);

export type DevTool = z.infer<typeof DevToolSchema>;

// ─── Stack Selection ──────────────────────────────────────────────────────

/**
 * The full set of user selections that drives command generation and
 * compatibility validation. This is the primary input to the engine.
 */
export const StackSelectionSchema = z.object({
  category: ProjectCategorySchema,
  framework: FrameworkSchema,
  language: LanguageSchema,
  packageManager: PackageManagerSchema,
  styling: StylingSchema,
  uiLibrary: UILibrarySchema,
  database: DatabaseSchema,
  orm: ORMSchema,
  auth: AuthProviderSchema,
  deployment: DeploymentTargetSchema,
  devTools: z.array(DevToolSchema).default([]),
});

export type StackSelection = z.infer<typeof StackSelectionSchema>;

// ─── Compatibility Result ─────────────────────────────────────────────────

export const CompatibilityStatusSchema = z.enum([
  "valid",
  "recommended",
  "optional",
  "deprecated",
  "incompatible",
  "needs-review",
]);

export type CompatibilityStatus = z.infer<typeof CompatibilityStatusSchema>;

export const CompatibilityResultSchema = z.object({
  /** Short machine-readable key for the check (e.g. "framework-ui-lib") */
  key: z.string(),
  status: CompatibilityStatusSchema,
  /** Human-readable explanation shown in the UI */
  message: z.string(),
  /** Optional fix suggestion when status is incompatible or deprecated */
  suggestion: z.string().optional(),
});

export type CompatibilityResult = z.infer<typeof CompatibilityResultSchema>;

// ─── Command Block ────────────────────────────────────────────────────────

export const CommandBlockSchema = z.object({
  /** Section label shown in the preview panel (e.g. "Create Project") */
  label: z.string(),
  /** Ordered list of shell command strings */
  commands: z.array(z.string()),
  /** Optional explanatory note shown below this block */
  note: z.string().optional(),
});

export type CommandBlock = z.infer<typeof CommandBlockSchema>;

// ─── Generated Output ─────────────────────────────────────────────────────

/**
 * The full output produced by the engine for a given StackSelection.
 * Used by both the web preview panel and the CLI output renderer.
 */
export const GeneratedOutputSchema = z.object({
  /** Resolved stack selection (may differ slightly from input after validation) */
  stack: StackSelectionSchema,
  /** All compatibility check results */
  compatibility: z.array(CompatibilityResultSchema),
  /** Whether the stack passed all compatibility checks */
  isValid: z.boolean(),
  /** Ordered command blocks for terminal/shell execution */
  commands: z.array(CommandBlockSchema),
  /** README markdown snippet */
  readme: z.string(),
  /** Executable shell script content */
  shellScript: z.string(),
  /** Environment variable example file content */
  envExample: z.string(),
  /** ASCII file tree representation */
  fileTree: z.string(),
  /** ISO timestamp of generation */
  generatedAt: z.string(),
});

export type GeneratedOutput = z.infer<typeof GeneratedOutputSchema>;
