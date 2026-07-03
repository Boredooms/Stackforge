/**
 * @data/versions/registry.ts
 * Version metadata for frameworks, databases, and auth providers.
 * Update this when official CLI commands or packages change version.
 * Verified against official docs — see comments for source.
 */

export interface VersionRecord {
  /** Package or tool identifier matching schema enum values */
  id: string;
  /** Current stable version */
  version: string;
  /** ISO date of last verification against official docs */
  verifiedAt: string;
  /** Whether this version is still actively maintained */
  isActive: boolean;
  /** Whether this tool has known deprecation warnings */
  isDeprecated: boolean;
  /** Notes about version-specific behavior */
  notes?: string;
}

// ─── Frameworks ───────────────────────────────────────────────────────────
// Sources: official Next.js, Astro, SvelteKit, Hono changelogs

export const FRAMEWORK_VERSIONS: VersionRecord[] = [
  {
    id: "nextjs",
    version: "15.3",
    verifiedAt: "2025-06-01",
    isActive: true,
    isDeprecated: false,
    notes: "Uses App Router. create-next-app@latest is the recommended initializer.",
  },
  {
    id: "react-vite",
    version: "18.3 + Vite 6",
    verifiedAt: "2025-06-01",
    isActive: true,
    isDeprecated: false,
    notes: "Use: npm create vite@latest -- --template react-ts",
  },
  {
    id: "astro",
    version: "5.x",
    verifiedAt: "2025-06-01",
    isActive: true,
    isDeprecated: false,
    notes: "Use: npm create astro@latest",
  },
  {
    id: "sveltekit",
    version: "2.x",
    verifiedAt: "2025-06-01",
    isActive: true,
    isDeprecated: false,
    notes: "Use: npm create svelte@latest",
  },
  {
    id: "hono",
    version: "4.x",
    verifiedAt: "2025-06-01",
    isActive: true,
    isDeprecated: false,
    notes: "Install: npm install hono. Works on Cloudflare Workers, Node, Bun.",
  },
  {
    id: "express",
    version: "5.x",
    verifiedAt: "2025-06-01",
    isActive: true,
    isDeprecated: false,
  },
  {
    id: "nestjs",
    version: "10.x",
    verifiedAt: "2025-06-01",
    isActive: true,
    isDeprecated: false,
    notes: "Use: npm i -g @nestjs/cli && nest new project-name",
  },
  {
    id: "remix",
    version: "2.x",
    verifiedAt: "2025-06-01",
    isActive: true,
    isDeprecated: false,
    notes: "Use: npx create-remix@latest",
  },
  {
    id: "nuxt",
    version: "3.x",
    verifiedAt: "2025-06-01",
    isActive: true,
    isDeprecated: false,
    notes: "Use: npx nuxi@latest init",
  },
  {
    id: "fastify",
    version: "5.x",
    verifiedAt: "2025-06-01",
    isActive: true,
    isDeprecated: false,
  },
];

// ─── Databases ────────────────────────────────────────────────────────────

export const DATABASE_VERSIONS: VersionRecord[] = [
  {
    id: "supabase",
    version: "2.x (JS SDK)",
    verifiedAt: "2025-06-01",
    isActive: true,
    isDeprecated: false,
    notes: "Install: npm install @supabase/supabase-js",
  },
  {
    id: "convex",
    version: "1.x",
    verifiedAt: "2025-06-01",
    isActive: true,
    isDeprecated: false,
    notes: "Install: npm install convex && npx convex dev to link project",
  },
  {
    id: "postgresql",
    version: "16.x",
    verifiedAt: "2025-06-01",
    isActive: true,
    isDeprecated: false,
  },
  {
    id: "neon",
    version: "Serverless Postgres",
    verifiedAt: "2025-06-01",
    isActive: true,
    isDeprecated: false,
    notes: "Install: npm install @neondatabase/serverless",
  },
  {
    id: "turso",
    version: "libSQL",
    verifiedAt: "2025-06-01",
    isActive: true,
    isDeprecated: false,
    notes: "Install: npm install @libsql/client",
  },
];

// ─── ORMs ─────────────────────────────────────────────────────────────────

export const ORM_VERSIONS: VersionRecord[] = [
  {
    id: "prisma",
    version: "6.x",
    verifiedAt: "2025-06-01",
    isActive: true,
    isDeprecated: false,
    notes: "Install: npm install prisma @prisma/client && npx prisma init",
  },
  {
    id: "drizzle",
    version: "0.30+",
    verifiedAt: "2025-06-01",
    isActive: true,
    isDeprecated: false,
    notes: "Install: npm install drizzle-orm drizzle-kit",
  },
  {
    id: "mongoose",
    version: "8.x",
    verifiedAt: "2025-06-01",
    isActive: true,
    isDeprecated: false,
    notes: "Install: npm install mongoose",
  },
];

// ─── Auth Providers ───────────────────────────────────────────────────────

export const AUTH_VERSIONS: VersionRecord[] = [
  {
    id: "better-auth",
    version: "1.x",
    verifiedAt: "2025-06-01",
    isActive: true,
    isDeprecated: false,
    notes: "Install: npm install better-auth. Supports multiple adapters.",
  },
  {
    id: "clerk",
    version: "5.x",
    verifiedAt: "2025-06-01",
    isActive: true,
    isDeprecated: false,
    notes: "Install: npm install @clerk/nextjs",
  },
  {
    id: "next-auth",
    version: "5.x (Auth.js)",
    verifiedAt: "2025-06-01",
    isActive: true,
    isDeprecated: false,
    notes: "Install: npm install next-auth@beta. Also known as Auth.js.",
  },
];

export const ALL_VERSIONS: VersionRecord[] = [
  ...FRAMEWORK_VERSIONS,
  ...DATABASE_VERSIONS,
  ...ORM_VERSIONS,
  ...AUTH_VERSIONS,
];

const VERSION_MAP = new Map<string, VersionRecord>(
  ALL_VERSIONS.map((v) => [v.id, v])
);

export function getVersion(id: string): VersionRecord | undefined {
  return VERSION_MAP.get(id);
}
