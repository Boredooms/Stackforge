/**
 * @lib/schemas/template.ts
 * Schema for StackForge template/recipe definitions.
 * Templates are pre-validated stack blueprints stored in data/templates/.
 */

import { z } from "zod";
import {
  FrameworkSchema,
  LanguageSchema,
  PackageManagerSchema,
  StylingSchema,
  UILibrarySchema,
  DatabaseSchema,
  ORMSchema,
  AuthProviderSchema,
  DeploymentTargetSchema,
  DevToolSchema,
  ProjectCategorySchema,
} from "./stack";

// ─── Template Metadata ────────────────────────────────────────────────────

export const TemplateVersionMetaSchema = z.object({
  /** Semver of the framework (e.g. "15.3.0") */
  frameworkVersion: z.string(),
  /** ISO date this template was last verified against official docs */
  verifiedAt: z.string(),
  /** Whether this template is still actively maintained */
  isActive: z.boolean().default(true),
  /** Whether any tool in this template is deprecated */
  hasDeprecations: z.boolean().default(false),
});

export type TemplateVersionMeta = z.infer<typeof TemplateVersionMetaSchema>;

export const TemplateSchema = z.object({
  /** Unique slug used for CLI --template flag (e.g. "saas-next-supabase") */
  id: z.string(),
  /** Human-readable display name */
  name: z.string(),
  /** Short description */
  description: z.string(),
  /** Project categories this template targets */
  categories: z.array(ProjectCategorySchema),
  /** Default stack for this template */
  stack: z.object({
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
  }),
  /** Tags for filtering and search */
  tags: z.array(z.string()).default([]),
  /** Version and verification metadata */
  meta: TemplateVersionMetaSchema,
  /** Whether this is a built-in StackForge template */
  isOfficial: z.boolean().default(true),
});

export type Template = z.infer<typeof TemplateSchema>;
