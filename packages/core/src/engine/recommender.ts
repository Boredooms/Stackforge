/**
 * @lib/engine/recommender.ts
 * Rule-based stack recommendation engine.
 * Given a project category, returns a complete default StackSelection.
 * This is the only place category→stack mapping lives — do not duplicate.
 */

import type { ProjectCategory, StackSelection } from "../schemas/stack";
import { CATEGORY_DEFAULTS } from "../constants/defaults";

/**
 * Returns a recommended StackSelection for the given project category.
 * The output is a complete, validated default — the user can modify it
 * before final generation.
 */
export function recommendStack(category: ProjectCategory): StackSelection {
  const defaults = CATEGORY_DEFAULTS[category];
  if (!defaults) {
    throw new Error(`No default stack found for category: ${category}`);
  }
  return {
    category,
    ...defaults,
  };
}

/**
 * Returns the recommended package manager for a given framework.
 * Some frameworks work better with specific package managers.
 */
export function recommendPackageManager(
  framework: StackSelection["framework"]
): StackSelection["packageManager"] {
  switch (framework) {
    case "nextjs":
    case "react-vite":
      return "npm";
    case "astro":
      return "npm";
    case "sveltekit":
      return "npm";
    case "hono":
      return "npm";
    default:
      return "npm";
  }
}
