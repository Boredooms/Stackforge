import { describe, it, expect } from "vitest";
import { generateOutput } from "../../src/engine/formatter";
import type { StackSelection } from "../../src/schemas/stack";

const BASE_STACK: StackSelection = {
  category: "api",
  framework: "express",
  language: "typescript",
  packageManager: "npm",
  styling: "none",
  uiLibrary: "none",
  database: "mongodb",
  orm: "mongoose",
  auth: "none",
  deployment: "render",
  devTools: ["eslint"],
};

describe("formatter", () => {
  it("generates a complete GeneratedOutput object", () => {
    const output = generateOutput(BASE_STACK, "my-api");
    
    expect(output.stack).toEqual(BASE_STACK);
    expect(Array.isArray(output.commands)).toBe(true);
    expect(Array.isArray(output.compatibility)).toBe(true);
    expect(typeof output.isValid).toBe("boolean");
    expect(typeof output.shellScript).toBe("string");
    expect(typeof output.readme).toBe("string");
  });

  it("includes shell script correctly formatted", () => {
    const output = generateOutput(BASE_STACK, "my-api");
    expect(output.shellScript).toContain("#!/bin/bash");
    expect(output.shellScript).toContain("set -e");
    // Verify it includes one of the command lines
    const firstBlockCmd = output.commands[0].commands[0];
    expect(output.shellScript).toContain(firstBlockCmd);
  });

  it("includes readme with project name and instructions", () => {
    const output = generateOutput(BASE_STACK, "my-api");
    expect(output.readme).toContain("# my-api");
    expect(output.readme).toContain("express");
    expect(output.readme).toContain("mongoose");
  });
});
