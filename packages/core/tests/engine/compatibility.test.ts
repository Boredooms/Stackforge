/**
 * @tests/engine/compatibility.test.ts
 * Unit tests for the compatibility validation engine.
 */

import { describe, it, expect } from "vitest";
import {
  validateCompatibility,
  isStackValid,
  getBlockingIssues,
} from "../../src/engine/compatibility";
import type { StackSelection } from "../../src/schemas/stack";

const VALID_STACK: StackSelection = {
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
  devTools: [],
};

describe("validateCompatibility", () => {
  it("returns empty issues for a valid SaaS stack", () => {
    const results = validateCompatibility(VALID_STACK);
    const blocking = getBlockingIssues(results);
    expect(blocking).toHaveLength(0);
  });

  it("flags shadcn + sveltekit as incompatible", () => {
    const stack = { ...VALID_STACK, framework: "sveltekit" as const };
    const results = validateCompatibility(stack);
    const blocking = getBlockingIssues(results);
    expect(blocking.some((r) => r.status === "incompatible")).toBe(true);
  });

  it("flags convex + prisma as incompatible", () => {
    const stack = { ...VALID_STACK, database: "convex" as const, orm: "prisma" as const };
    const results = validateCompatibility(stack);
    const blocking = getBlockingIssues(results);
    expect(blocking.some((r) => r.key.includes("convex") && r.status === "incompatible")).toBe(true);
  });

  it("flags orm without database as incompatible", () => {
    const stack = { ...VALID_STACK, database: "none" as const, orm: "prisma" as const };
    const results = validateCompatibility(stack);
    const blocking = results.filter((r) => r.key === "orm-requires-database");
    expect(blocking.length).toBeGreaterThan(0);
    expect(blocking[0].status).toBe("incompatible");
  });

  it("flags mongodb + drizzle as incompatible", () => {
    const stack = { ...VALID_STACK, database: "mongodb" as const, orm: "drizzle" as const };
    const results = validateCompatibility(stack);
    const blocking = getBlockingIssues(results);
    expect(blocking.some((r) => r.status === "incompatible")).toBe(true);
  });

  it("flags next-auth + react-vite as incompatible", () => {
    const stack = {
      ...VALID_STACK,
      framework: "react-vite" as const,
      auth: "next-auth" as const,
    };
    const results = validateCompatibility(stack);
    const blocking = getBlockingIssues(results);
    expect(blocking.some((r) => r.status === "incompatible")).toBe(true);
  });

  it("marks supabase-auth without supabase DB as needs-review", () => {
    const stack = {
      ...VALID_STACK,
      database: "postgresql" as const,
      auth: "supabase-auth" as const,
    };
    const results = validateCompatibility(stack);
    const review = results.filter((r) => r.key === "supabase-auth-without-supabase-db");
    expect(review.length).toBeGreaterThan(0);
    expect(review[0].status).toBe("needs-review");
  });

  it("isStackValid returns true for valid stack", () => {
    const results = validateCompatibility(VALID_STACK);
    expect(isStackValid(results)).toBe(true);
  });

  it("isStackValid returns false for incompatible stack", () => {
    const stack = { ...VALID_STACK, database: "convex" as const, orm: "prisma" as const };
    const results = validateCompatibility(stack);
    expect(isStackValid(results)).toBe(false);
  });
});
