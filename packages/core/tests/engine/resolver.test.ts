import { describe, it, expect } from "vitest";
import { resolveStack, resolveFromTemplate } from "../../src/engine/resolver";
import type { ProjectCategory, StackSelection } from "../../src/schemas/stack";
import type { Template } from "../../src/schemas/template";
import { CATEGORY_DEFAULTS } from "../../src/constants/defaults";

describe("resolver", () => {
  describe("resolveStack", () => {
    it("merges partial selection with category defaults", () => {
      const partial = { category: "saas" as ProjectCategory };
      const resolved = resolveStack(partial);
      
      const defaults = CATEGORY_DEFAULTS["saas"];
      expect(resolved.category).toBe("saas");
      expect(resolved.framework).toBe(defaults.framework);
      expect(resolved.database).toBe(defaults.database);
    });

    it("allows user overrides of defaults", () => {
      const partial = { 
        category: "saas" as ProjectCategory,
        framework: "remix" as StackSelection["framework"],
        uiLibrary: "none" as StackSelection["uiLibrary"]
      };
      const resolved = resolveStack(partial);
      
      expect(resolved.framework).toBe("remix");
      expect(resolved.uiLibrary).toBe("none");
      // Other defaults remain untouched
      expect(resolved.database).toBe(CATEGORY_DEFAULTS["saas"].database);
    });

    it("ensures devTools default to empty array if omitted", () => {
      // Use "api" since it exists in CATEGORY_DEFAULTS
      const partial = { category: "api" as ProjectCategory };
      const resolved = resolveStack(partial);
      expect(Array.isArray(resolved.devTools)).toBe(true);
    });
  });

  describe("resolveFromTemplate", () => {
    const dummyTemplate: Template = {
      id: "test-template",
      name: "Test",
      description: "Test template",
      categories: ["ecommerce"],
      stack: {
        framework: "nextjs",
        language: "typescript",
        packageManager: "npm",
        styling: "tailwind",
        uiLibrary: "shadcn",
        database: "mongodb",
        orm: "mongoose",
        auth: "next-auth",
        deployment: "vercel",
        devTools: ["eslint"],
      },
      tags: ["ecommerce"],
      meta: { frameworkVersion: "15", verifiedAt: new Date().toISOString(), isActive: true, hasDeprecations: false },
      isOfficial: false,
    };

    it("resolves template defaults correctly", () => {
      const resolved = resolveFromTemplate(dummyTemplate);
      expect(resolved.category).toBe("ecommerce");
      expect(resolved.database).toBe("mongodb");
      expect(resolved.devTools).toContain("eslint");
    });

    it("allows overrides on top of template", () => {
      const resolved = resolveFromTemplate(dummyTemplate, {
        database: "postgresql",
        packageManager: "pnpm",
        devTools: ["prettier", "husky"]
      });
      expect(resolved.database).toBe("postgresql");
      expect(resolved.packageManager).toBe("pnpm");
      expect(resolved.devTools).toEqual(["prettier", "husky"]);
    });
  });
});
