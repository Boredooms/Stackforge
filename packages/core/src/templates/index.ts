/**
 * @data/templates/index.ts
 * Built-in StackForge template registry.
 * Each template is a pre-validated stack blueprint.
 * These are the "presets" available via CLI --template flag and web quick-start.
 */

import type { Template } from "../schemas/template";

export const BUILT_IN_TEMPLATES: Template[] = [
  // ─── SaaS Next.js ─────────────────────────────────────────────────────
  {
    id: "saas-next-supabase",
    name: "SaaS Starter",
    description:
      "Full-stack SaaS with Next.js, Supabase, Prisma, Better Auth, Stripe-ready, and Tailwind",
    categories: ["saas", "web-app"],
    stack: {
      framework: "nextjs",
      language: "typescript",
      packageManager: "npm",
      styling: "tailwind",
      uiLibrary: "shadcn",
      database: "supabase",
      orm: "prisma",
      auth: "better-auth",
      deployment: "vercel",
      devTools: ["eslint", "prettier", "husky"],
    },
    tags: ["saas", "auth", "database", "popular", "full-stack"],
    meta: {
      frameworkVersion: "15.3",
      verifiedAt: "2025-06-01",
      isActive: true,
      hasDeprecations: false,
    },
    isOfficial: true,
  },

  // ─── AI Chat App ──────────────────────────────────────────────────────
  {
    id: "ai-chat-app",
    name: "AI Chat App",
    description:
      "AI-powered chat application with Next.js, Convex, Clerk, and Vercel AI SDK",
    categories: ["ai-app", "saas"],
    stack: {
      framework: "nextjs",
      language: "typescript",
      packageManager: "npm",
      styling: "tailwind",
      uiLibrary: "shadcn",
      database: "convex",
      orm: "none",
      auth: "clerk",
      deployment: "vercel",
      devTools: ["eslint", "prettier"],
    },
    tags: ["ai", "chat", "llm", "streaming", "popular"],
    meta: {
      frameworkVersion: "15.3",
      verifiedAt: "2025-06-01",
      isActive: true,
      hasDeprecations: false,
    },
    isOfficial: true,
  },

  // ─── Dashboard Pro ────────────────────────────────────────────────────
  {
    id: "dashboard-pro",
    name: "Dashboard Pro",
    description:
      "Analytics dashboard with Next.js, Supabase, Drizzle, Better Auth, and charts",
    categories: ["dashboard", "saas", "internal-tool"],
    stack: {
      framework: "nextjs",
      language: "typescript",
      packageManager: "npm",
      styling: "tailwind",
      uiLibrary: "shadcn",
      database: "supabase",
      orm: "drizzle",
      auth: "better-auth",
      deployment: "vercel",
      devTools: ["eslint", "prettier"],
    },
    tags: ["dashboard", "analytics", "charts", "data"],
    meta: {
      frameworkVersion: "15.3",
      verifiedAt: "2025-06-01",
      isActive: true,
      hasDeprecations: false,
    },
    isOfficial: true,
  },

  // ─── Blog Starter ─────────────────────────────────────────────────────
  {
    id: "blog-starter",
    name: "Blog Starter",
    description:
      "Content-focused blog with Astro, Tailwind, and SEO optimization",
    categories: ["blog", "portfolio"],
    stack: {
      framework: "astro",
      language: "typescript",
      packageManager: "npm",
      styling: "tailwind",
      uiLibrary: "none",
      database: "none",
      orm: "none",
      auth: "none",
      deployment: "vercel",
      devTools: ["eslint", "prettier"],
    },
    tags: ["blog", "content", "seo", "static", "fast"],
    meta: {
      frameworkVersion: "5.x",
      verifiedAt: "2025-06-01",
      isActive: true,
      hasDeprecations: false,
    },
    isOfficial: true,
  },

  // ─── Portfolio Starter ────────────────────────────────────────────────
  {
    id: "portfolio-starter",
    name: "Portfolio Starter",
    description: "Personal portfolio with Astro, Tailwind, and smooth animations",
    categories: ["portfolio", "landing-page"],
    stack: {
      framework: "astro",
      language: "typescript",
      packageManager: "npm",
      styling: "tailwind",
      uiLibrary: "none",
      database: "none",
      orm: "none",
      auth: "none",
      deployment: "vercel",
      devTools: ["eslint", "prettier"],
    },
    tags: ["portfolio", "personal", "showcase", "static"],
    meta: {
      frameworkVersion: "5.x",
      verifiedAt: "2025-06-01",
      isActive: true,
      hasDeprecations: false,
    },
    isOfficial: true,
  },

  // ─── API Starter ──────────────────────────────────────────────────────
  {
    id: "api-starter",
    name: "API Starter",
    description:
      "Lightweight REST API with Hono, TypeScript, Drizzle, and Cloudflare Workers",
    categories: ["api"],
    stack: {
      framework: "hono",
      language: "typescript",
      packageManager: "npm",
      styling: "css-modules",
      uiLibrary: "none",
      database: "postgresql",
      orm: "drizzle",
      auth: "none",
      deployment: "cloudflare",
      devTools: ["eslint", "prettier", "vitest"],
    },
    tags: ["api", "backend", "rest", "edge", "workers"],
    meta: {
      frameworkVersion: "4.x",
      verifiedAt: "2025-06-01",
      isActive: true,
      hasDeprecations: false,
    },
    isOfficial: true,
  },
];

const TEMPLATE_MAP = new Map<string, Template>(
  BUILT_IN_TEMPLATES.map((t) => [t.id, t])
);

export function getTemplate(id: string): Template | undefined {
  return TEMPLATE_MAP.get(id);
}

export function getTemplatesByCategory(category: string): Template[] {
  return BUILT_IN_TEMPLATES.filter((t) => t.categories.includes(category as never));
}
