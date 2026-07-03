/**
 * @stackforge/core
 * Shared entry point re-exporting all schemas, constants, engine functions,
 * compatibility rules, and templates used by both the website and the CLI.
 */

export * from "./schemas/stack";
export * from "./schemas/session";
export * from "./schemas/template";

export * from "./constants/categories";
export * from "./constants/defaults";
export * from "./constants/options";
export * from "./constants/package-managers";

export * from "./engine/command-builder";
export * from "./engine/compatibility";
export * from "./engine/formatter";
export * from "./engine/recommender";
export * from "./engine/resolver";

export * from "./rules/compatibility-matrix";

export * from "./templates/index";

export * from "./versions/registry";
