/**
 * @tests/engine/command-builder.test.ts
 * Unit tests for the command generation engine.
 * Verifies deterministic output, PM translation, and install ordering.
 */

import { describe, it, expect } from "vitest";
import { buildCommands } from "../../src/engine/command-builder";
import type { StackSelection } from "../../src/schemas/stack";

const BASE_STACK: StackSelection = {
  category: "saas",
  framework: "nextjs",
  language: "typescript",
  packageManager: "npm",
  styling: "tailwind",
  uiLibrary: "shadcn",
  database: "supabase",
  orm: "prisma",
  auth: "better-auth",
  deployment: "vercel",
  devTools: ["eslint", "prettier"],
};

describe("buildCommands", () => {
  it("returns ordered command blocks for a full SaaS stack", () => {
    const blocks = buildCommands(BASE_STACK, "my-saas");
    expect(blocks.length).toBeGreaterThan(0);

    const labels = blocks.map((b) => b.label);
    // Create Project must always be first
    expect(labels[0]).toBe("Create Project");
  });

  it("generates npm commands for npm package manager", () => {
    const blocks = buildCommands(BASE_STACK, "test");
    const allCommands = blocks.flatMap((b) => b.commands).join("\n");

    // npm creates with "npm create next-app@latest"
    expect(allCommands).toContain("next-app");
    // pnpm or bun commands should NOT appear
    expect(allCommands).not.toContain("pnpm add");
    expect(allCommands).not.toContain("bun add");
  });

  it("translates to pnpm when pnpm is selected", () => {
    const stack = { ...BASE_STACK, packageManager: "pnpm" as const };
    const blocks = buildCommands(stack, "test");
    const allCommands = blocks.flatMap((b) => b.commands).join("\n");

    // pnpm dlx or pnpm add should appear
    expect(allCommands).toMatch(/pnpm/);
    expect(allCommands).not.toContain("npm install");
  });

  it("translates to bun when bun is selected", () => {
    const stack = { ...BASE_STACK, packageManager: "bun" as const };
    const blocks = buildCommands(stack, "test");
    const allCommands = blocks.flatMap((b) => b.commands).join("\n");

    expect(allCommands).toMatch(/bun/);
    expect(allCommands).not.toContain("npm install");
  });

  it("includes shadcn init command when uiLibrary is shadcn", () => {
    const blocks = buildCommands(BASE_STACK, "test");
    const uiBlock = blocks.find((b) => b.label === "Install UI Library");
    expect(uiBlock).toBeDefined();
    expect(uiBlock!.commands.join(" ")).toContain("shadcn");
  });

  it("includes prisma init when orm is prisma", () => {
    const blocks = buildCommands(BASE_STACK, "test");
    const ormBlock = blocks.find((b) => b.label === "Install ORM");
    expect(ormBlock).toBeDefined();
    expect(ormBlock!.commands.join(" ")).toContain("prisma");
  });

  it("includes better-auth when auth is better-auth", () => {
    const blocks = buildCommands(BASE_STACK, "test");
    const authBlock = blocks.find((b) => b.label === "Install Auth");
    expect(authBlock).toBeDefined();
    expect(authBlock!.commands.join(" ")).toContain("better-auth");
  });

  it("omits ORM block when orm is none", () => {
    const stack = { ...BASE_STACK, orm: "none" as const };
    const blocks = buildCommands(stack, "test");
    const ormBlock = blocks.find((b) => b.label === "Install ORM");
    expect(ormBlock).toBeUndefined();
  });

  it("omits UI Library block when uiLibrary is none", () => {
    const stack = { ...BASE_STACK, uiLibrary: "none" as const };
    const blocks = buildCommands(stack, "test");
    const uiBlock = blocks.find((b) => b.label === "Install UI Library");
    expect(uiBlock).toBeUndefined();
  });

  it("generates Hono init for hono framework", () => {
    const stack: StackSelection = {
      ...BASE_STACK,
      framework: "hono",
      uiLibrary: "none",
      orm: "drizzle",
      auth: "none",
      deployment: "cloudflare",
    };
    const blocks = buildCommands(stack, "my-api");
    const allCommands = blocks.flatMap((b) => b.commands).join("\n");
    expect(allCommands).toContain("hono");
  });

  it("uses correct project name in init command", () => {
    const blocks = buildCommands(BASE_STACK, "awesome-project");
    const createBlock = blocks.find((b) => b.label === "Create Project");
    expect(createBlock!.commands[0]).toContain("awesome-project");
  });
});
