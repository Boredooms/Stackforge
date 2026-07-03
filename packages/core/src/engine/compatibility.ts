/**
 * @lib/engine/compatibility.ts
 * Rule-based compatibility validation engine.
 * Validates a StackSelection against the compatibility matrix in data/rules/.
 * Returns an array of CompatibilityResult — never throws for invalid stacks,
 * always returns structured results so callers can act on them.
 */

import type {
  StackSelection,
  CompatibilityResult,
} from "../schemas/stack";
import {
  FRAMEWORK_UI_RULES,
  DATABASE_ORM_RULES,
  AUTH_FRAMEWORK_RULES,
  DATABASE_AUTH_RULES,
} from "../rules/compatibility-matrix";

/**
 * Validates a StackSelection against all compatibility rules.
 * Returns every check result — valid or not.
 */
export function validateCompatibility(
  stack: StackSelection
): CompatibilityResult[] {
  const results: CompatibilityResult[] = [];

  // ─── Framework + UI Library checks ──────────────────────────────────
  for (const rule of FRAMEWORK_UI_RULES) {
    if (
      rule.framework === stack.framework &&
      rule.uiLibrary === stack.uiLibrary
    ) {
      results.push({
        key: `${rule.key}-${rule.framework}-${rule.uiLibrary}`,
        status: rule.status,
        message: rule.message,
        suggestion: rule.suggestion,
      });
    }
  }

  // ─── Database + ORM checks ───────────────────────────────────────────
  for (const rule of DATABASE_ORM_RULES) {
    if (rule.database === stack.database && rule.orm === stack.orm) {
      results.push({
        key: `${rule.key}-${rule.database}-${rule.orm}`,
        status: rule.status,
        message: rule.message,
        suggestion: rule.suggestion,
      });
    }
  }

  // ─── Auth + Framework checks ─────────────────────────────────────────
  for (const rule of AUTH_FRAMEWORK_RULES) {
    if (rule.auth === stack.auth && rule.framework === stack.framework) {
      results.push({
        key: `${rule.key}-${rule.auth}-${rule.framework}`,
        status: rule.status,
        message: rule.message,
        suggestion: rule.suggestion,
      });
    }
  }

  // ─── Database + Auth checks ──────────────────────────────────────────
  for (const rule of DATABASE_AUTH_RULES) {
    if (rule.database === stack.database && rule.auth === stack.auth) {
      results.push({
        key: `${rule.key}-${rule.database}-${rule.auth}`,
        status: rule.status,
        message: rule.message,
        suggestion: rule.suggestion,
      });
    }
  }

  // ─── Cross-cutting rules (always checked) ────────────────────────────

  // ORM requires a database
  if (stack.orm !== "none" && stack.database === "none") {
    results.push({
      key: "orm-requires-database",
      status: "incompatible",
      message: `ORM '${stack.orm}' requires a database, but none is selected.`,
      suggestion: "Select a database or set ORM to 'none'",
    });
  }

  // Supabase auth should pair with Supabase DB
  if (stack.auth === "supabase-auth" && stack.database !== "supabase") {
    results.push({
      key: "supabase-auth-without-supabase-db",
      status: "needs-review",
      message: "Supabase Auth is typically used with the Supabase database",
      suggestion:
        "Consider switching the database to Supabase, or use a different auth provider",
    });
  }

  return results;
}

/**
 * Returns true if the stack passes all compatibility checks (no incompatible results).
 */
export function isStackValid(results: CompatibilityResult[]): boolean {
  return !results.some((r) => r.status === "incompatible");
}

/**
 * Returns only the incompatible and deprecated results.
 */
export function getBlockingIssues(
  results: CompatibilityResult[]
): CompatibilityResult[] {
  return results.filter(
    (r) => r.status === "incompatible" || r.status === "deprecated"
  );
}
