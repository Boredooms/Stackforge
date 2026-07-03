/**
 * @lib/schemas/session.ts
 * Schema for the generator wizard session state.
 * Used by the Zustand store (web) and config import/export (CLI).
 */

import { z } from "zod";
import { StackSelectionSchema, GeneratedOutputSchema } from "./stack";

export const WizardStepSchema = z.enum([
  "category",
  "framework",
  "language",
  "package-manager",
  "styling",
  "ui-library",
  "database",
  "orm",
  "auth",
  "deployment",
  "extras",
  "output",
]);

export type WizardStep = z.infer<typeof WizardStepSchema>;

export const WIZARD_STEPS: WizardStep[] = [
  "category",
  "framework",
  "language",
  "package-manager",
  "styling",
  "ui-library",
  "database",
  "orm",
  "auth",
  "deployment",
  "extras",
  "output",
];

/**
 * Persisted session payload — shared between web and CLI.
 * The CLI can import/export this as JSON to reproduce a setup.
 */
export const GeneratorSessionSchema = z.object({
  id: z.string(),
  selection: StackSelectionSchema.partial(),
  output: GeneratedOutputSchema.optional(),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export type GeneratorSession = z.infer<typeof GeneratorSessionSchema>;
