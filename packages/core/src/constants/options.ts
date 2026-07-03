/**
 * @lib/constants/options.ts
 * Centralized option definitions for all technology choices in StackForge.
 * Used by both the Web Wizard UI and the CLI interactive prompts to ensure 
 * 100% consistency and eliminate duplicated hardcoded strings.
 */

import type {
  Framework,
  Language,
  PackageManager,
  Styling,
  UILibrary,
  Database,
  ORM,
  AuthProvider,
  DeploymentTarget,
  DevTool
} from "../schemas/stack";

export interface Option<T> {
  id: T;
  label: string;
  description?: string;
  note?: string;
  tags?: string[];
}

// ─── Frameworks ────────────────────────────────────────────────────────────
export const FRAMEWORK_OPTIONS: Option<Framework>[] = [
  { id: "nextjs", label: "Next.js", description: "Full-stack React framework with App Router", tags: ["react", "ssr", "popular"] },
  { id: "react-vite", label: "React + Vite", description: "Fast client-side React with Vite bundler", tags: ["react", "spa", "fast"] },
  { id: "astro", label: "Astro", description: "Content-first framework with islands architecture", tags: ["static", "content", "fast"] },
  { id: "sveltekit", label: "SvelteKit", description: "Full-stack Svelte with SSR support", tags: ["svelte", "ssr"] },
  { id: "remix", label: "Remix", description: "Full-stack React with nested routing", tags: ["react", "ssr", "forms"] },
  { id: "nuxt", label: "Nuxt", description: "Full-stack Vue.js framework", tags: ["vue", "ssr"] },
  { id: "hono", label: "Hono", description: "Ultra-fast server framework for edge", tags: ["api", "edge", "backend"] },
  { id: "express", label: "Express", description: "Minimal Node.js web framework", tags: ["api", "backend", "node"] },
  { id: "nestjs", label: "NestJS", description: "Opinionated TypeScript backend framework", tags: ["api", "backend", "typescript"] },
  { id: "fastify", label: "Fastify", description: "High-performance Node.js API framework", tags: ["api", "backend", "fast"] },
];

// ─── Languages ─────────────────────────────────────────────────────────────
export const LANGUAGE_OPTIONS: Option<Language>[] = [
  { id: "typescript", label: "TypeScript", description: "Strongly typed JavaScript — recommended" },
  { id: "javascript", label: "JavaScript", description: "Dynamic scripting language" },
];

// ─── Package Managers ──────────────────────────────────────────────────────
export const PACKAGE_MANAGER_OPTIONS: Option<PackageManager>[] = [
  { id: "npm", label: "npm", description: "Node.js default package manager" },
  { id: "pnpm", label: "pnpm", description: "Fast, disk-efficient package manager" },
  { id: "bun", label: "bun", description: "Ultra-fast all-in-one JavaScript runtime" },
  { id: "yarn", label: "Yarn", description: "Reliable, fast dependency management" },
];

// ─── Styling ───────────────────────────────────────────────────────────────
export const STYLING_OPTIONS: Option<Styling>[] = [
  { id: "tailwind", label: "Tailwind CSS", description: "Utility-first CSS framework" },
  { id: "css-modules", label: "CSS Modules", description: "Scoped CSS with module syntax" },
  { id: "styled-components", label: "Styled Components", description: "CSS-in-JS with tagged template literals" },
  { id: "scss", label: "SCSS", description: "Sass CSS preprocessor" },
  { id: "unocss", label: "UnoCSS", description: "Atomic CSS engine, faster than Tailwind" },
  { id: "none", label: "None", description: "No styling needed" },
];

// ─── UI Libraries ──────────────────────────────────────────────────────────
export const UI_LIBRARY_OPTIONS: Option<UILibrary>[] = [
  { id: "shadcn", label: "shadcn/ui", description: "Composable components built on Radix UI" },
  { id: "radix", label: "Radix UI", description: "Unstyled, accessible component primitives" },
  { id: "nextui", label: "NextUI", description: "Beautiful, modern React component library" },
  { id: "mantine", label: "Mantine", description: "Full-featured React component library" },
  { id: "chakra", label: "Chakra UI", description: "Accessible component library" },
  { id: "antd", label: "Ant Design", description: "Enterprise-grade UI design system" },
  { id: "none", label: "None", description: "No UI component library" },
];

// ─── Databases ─────────────────────────────────────────────────────────────
export const DATABASE_OPTIONS: Option<Database>[] = [
  { id: "supabase", label: "Supabase", description: "Open-source Firebase alternative with Postgres" },
  { id: "convex", label: "Convex", description: "Real-time database with built-in functions" },
  { id: "postgresql", label: "PostgreSQL", description: "Robust open-source relational database" },
  { id: "neon", label: "Neon", description: "Serverless PostgreSQL with branching" },
  { id: "turso", label: "Turso", description: "SQLite for production with global replication" },
  { id: "mongodb", label: "MongoDB", description: "Flexible NoSQL document database" },
  { id: "firebase", label: "Firebase", description: "Google's real-time cloud database" },
  { id: "mysql", label: "MySQL", description: "Popular open-source relational database" },
  { id: "none", label: "None", description: "No database needed" },
];

// ─── ORMs ──────────────────────────────────────────────────────────────────
export const ORM_OPTIONS: Option<ORM>[] = [
  { id: "prisma", label: "Prisma", description: "Next-generation TypeScript ORM" },
  { id: "drizzle", label: "Drizzle", description: "Lightweight TypeScript ORM with SQL-like syntax" },
  { id: "mongoose", label: "Mongoose", description: "MongoDB object modeling" },
  { id: "kysely", label: "Kysely", description: "Type-safe SQL query builder" },
  { id: "none", label: "None", description: "No ORM — use raw queries or DB SDK" },
];

// ─── Authentication ────────────────────────────────────────────────────────
export const AUTH_OPTIONS: Option<AuthProvider>[] = [
  { id: "better-auth", label: "Better Auth", description: "Flexible, framework-agnostic auth library" },
  { id: "clerk", label: "Clerk", description: "Complete auth UI + backend with embeddable components" },
  { id: "next-auth", label: "Auth.js (NextAuth)", description: "Authentication for Next.js — v5 beta" },
  { id: "supabase-auth", label: "Supabase Auth", description: "Built-in auth from Supabase" },
  { id: "firebase-auth", label: "Firebase Auth", description: "Google's authentication service" },
  { id: "auth0", label: "Auth0", description: "Enterprise-grade identity platform" },
  { id: "none", label: "None", description: "Handle auth manually or later" },
];

// ─── Deployment Targets ────────────────────────────────────────────────────
export const DEPLOYMENT_OPTIONS: Option<DeploymentTarget>[] = [
  { id: "vercel", label: "Vercel", description: "Zero-config deployment for Next.js and more" },
  { id: "netlify", label: "Netlify", description: "Fast web deployment with edge functions" },
  { id: "cloudflare", label: "Cloudflare", description: "Global edge network with Workers runtime" },
  { id: "railway", label: "Railway", description: "Simple infrastructure platform" },
  { id: "fly-io", label: "Fly.io", description: "Run apps close to users worldwide" },
  { id: "render", label: "Render", description: "Cloud platform with free tier" },
  { id: "none", label: "None", description: "Self-hosted or decide later" },
];

// ─── Dev Tools & Extras ────────────────────────────────────────────────────
export const DEV_TOOL_OPTIONS: Option<DevTool>[] = [
  { id: "eslint", label: "ESLint", description: "JavaScript and TypeScript linter" },
  { id: "prettier", label: "Prettier", description: "Opinionated code formatter" },
  { id: "husky", label: "Husky", description: "Git hooks made easy" },
  { id: "lint-staged", label: "lint-staged", description: "Run linters on staged git files" },
  { id: "vitest", label: "Vitest", description: "Fast unit test runner" },
  { id: "playwright", label: "Playwright", description: "End-to-end browser testing" },
  { id: "docker", label: "Docker", description: "Container platform" },
  { id: "github-actions", label: "GitHub Actions", description: "CI/CD automation" },
  { id: "storybook", label: "Storybook", description: "UI component explorer" },
  { id: "turborepo", label: "Turborepo", description: "Monorepo build system" },
];
