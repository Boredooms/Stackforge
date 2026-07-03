/**
 * @lib/engine/resolver.ts
 * Stack resolution engine.
 * Merges user selections with category defaults, applies template overrides,
 * and returns a fully-specified, normalized StackSelection.
 */

import type { StackSelection, ProjectCategory } from "../schemas/stack";
import { StackSelectionSchema } from "../schemas/stack";
import { CATEGORY_DEFAULTS } from "../constants/defaults";
import type { Template } from "../schemas/template";

/**
 * Resolves a partial user selection by merging with category defaults.
 * Returns a fully-specified StackSelection ready for compatibility checks.
 *
 * @param partial - Partial user selections (must include category)
 */
export function resolveStack(
  partial: Partial<StackSelection> & { category: ProjectCategory }
): StackSelection {
  const defaults = CATEGORY_DEFAULTS[partial.category];
  const merged = {
    ...defaults,
    ...partial,
    devTools: partial.devTools ?? defaults.devTools ?? [],
  };

  // Validate via Zod to catch any missing fields
  return StackSelectionSchema.parse(merged);
}

/**
 * Resolves a StackSelection from a Template.
 * Applies the template's default stack and merges any user overrides.
 *
 * @param template - A built-in or community template
 * @param overrides - Optional user overrides applied on top of the template defaults
 */
export function resolveFromTemplate(
  template: Template,
  overrides?: Partial<StackSelection>
): StackSelection {
  const merged = {
    category: template.categories[0],
    ...template.stack,
    ...overrides,
    devTools: overrides?.devTools ?? template.stack.devTools ?? [],
  };
  return StackSelectionSchema.parse(merged);
}
