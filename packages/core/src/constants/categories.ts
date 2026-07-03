/**
 * @lib/constants/categories.ts
 * Project category definitions with display metadata and default stack hints.
 * Used by the wizard step and CLI prompts — no UI logic here.
 */

import type { ProjectCategory } from "../schemas/stack";

export interface CategoryMeta {
  id: ProjectCategory;
  label: string;
  description: string;
  icon: string; // Lucide icon name
  /** Default framework hint for this category */
  defaultFramework: string;
  /** Tags used for search/filtering */
  tags: string[];
}

export const CATEGORIES: CategoryMeta[] = [
  {
    id: "saas",
    label: "SaaS App",
    description: "Subscription-based web application with auth and billing",
    icon: "Layers",
    defaultFramework: "nextjs",
    tags: ["full-stack", "auth", "payments", "popular"],
  },
  {
    id: "ai-app",
    label: "AI App",
    description: "AI-powered application with LLM integration and streaming",
    icon: "Sparkles",
    defaultFramework: "nextjs",
    tags: ["ai", "llm", "streaming", "popular"],
  },
  {
    id: "dashboard",
    label: "Dashboard",
    description: "Data visualization and analytics interface",
    icon: "LayoutDashboard",
    defaultFramework: "nextjs",
    tags: ["data", "analytics", "charts"],
  },
  {
    id: "web-app",
    label: "Web App",
    description: "General purpose interactive web application",
    icon: "Globe",
    defaultFramework: "nextjs",
    tags: ["general", "popular"],
  },
  {
    id: "ecommerce",
    label: "Ecommerce",
    description: "Online store with products, cart, and checkout",
    icon: "ShoppingCart",
    defaultFramework: "nextjs",
    tags: ["store", "payments", "products"],
  },
  {
    id: "blog",
    label: "Blog",
    description: "Content-focused site with articles and SEO optimization",
    icon: "FileText",
    defaultFramework: "astro",
    tags: ["content", "seo", "static"],
  },
  {
    id: "portfolio",
    label: "Portfolio",
    description: "Personal or professional showcase website",
    icon: "User",
    defaultFramework: "astro",
    tags: ["personal", "static", "showcase"],
  },
  {
    id: "landing-page",
    label: "Landing Page",
    description: "Marketing page with conversion-focused layout",
    icon: "Rocket",
    defaultFramework: "astro",
    tags: ["marketing", "static", "conversion"],
  },
  {
    id: "api",
    label: "API",
    description: "REST or GraphQL backend service",
    icon: "Server",
    defaultFramework: "hono",
    tags: ["backend", "api", "rest", "graphql"],
  },
  {
    id: "ai-agent",
    label: "AI Agent",
    description: "Autonomous AI agent with tool use and memory",
    icon: "Bot",
    defaultFramework: "nextjs",
    tags: ["ai", "agent", "tools"],
  },
  {
    id: "web3",
    label: "Web3 App",
    description: "Blockchain-connected decentralized application",
    icon: "Link",
    defaultFramework: "nextjs",
    tags: ["blockchain", "defi", "nft"],
  },
  {
    id: "internal-tool",
    label: "Internal Tool",
    description: "Admin panels and internal productivity tools",
    icon: "Settings",
    defaultFramework: "nextjs",
    tags: ["admin", "internal", "ops"],
  },
];

export const CATEGORY_MAP = new Map<ProjectCategory, CategoryMeta>(
  CATEGORIES.map((c) => [c.id, c])
);

export function getCategoryMeta(id: ProjectCategory): CategoryMeta {
  const meta = CATEGORY_MAP.get(id);
  if (!meta) throw new Error(`Unknown category: ${id}`);
  return meta;
}
