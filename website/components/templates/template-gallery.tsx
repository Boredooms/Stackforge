"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Search, Rocket, Check, Layers, X } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { useGeneratorStore } from "@/store/generator";
import { cn } from "@/lib/utils";
import {
  BUILT_IN_TEMPLATES,
  CATEGORIES,
  getCategoryMeta,
  type Template,
  type ProjectCategory,
} from "@stackforge/core";

// ─── Template Card ─────────────────────────────────────────────────────────

function TemplateCard({ template, onUse }: { template: Template; onUse: () => void }) {
  const categoryLabels = template.categories
    .map((c) => {
      try {
        return getCategoryMeta(c).label;
      } catch {
        return c;
      }
    })
    .join(" · ");

  const chips = [
    template.stack.framework,
    template.stack.database,
    template.stack.auth,
    template.stack.deployment,
  ].filter((v) => v && v !== "none");

  return (
    <div className="sf-card flex h-full flex-col justify-between gap-4 p-5 transition-colors hover:border-foreground/30 hover:bg-white/[0.03]">
      <div className="flex flex-col gap-3">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="text-sm font-semibold text-foreground">{template.name}</h3>
            <p className="mt-0.5 text-xs text-muted-foreground">{categoryLabels}</p>
          </div>
          {template.isOfficial && (
            <span className="flex-shrink-0 rounded-full border border-blue-500/20 bg-blue-500/10 px-2 py-0.5 text-[10px] font-medium text-blue-400">
              Official
            </span>
          )}
        </div>

        <p className="text-xs leading-relaxed text-muted-foreground line-clamp-3">
          {template.description}
        </p>

        <div className="flex flex-wrap gap-1.5">
          {chips.map((chip) => (
            <span
              key={chip}
              className="rounded px-1.5 py-0.5 text-[10px] bg-white/5 text-muted-foreground border border-border capitalize"
            >
              {chip}
            </span>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap gap-x-2 gap-y-1">
          {template.tags.slice(0, 4).map((tag) => (
            <span key={tag} className="text-[10px] text-muted-foreground/70">
              #{tag}
            </span>
          ))}
        </div>
        <button
          type="button"
          onClick={onUse}
          className={cn(buttonVariants({ variant: "secondary", size: "sm" }), "gap-1.5 w-full")}
        >
          <Rocket size={13} />
          Use this template
        </button>
      </div>
    </div>
  );
}

// ─── Gallery ────────────────────────────────────────────────────────────────

export function TemplateGallery() {
  const router = useRouter();
  const loadTemplate = useGeneratorStore((s) => s.loadTemplate);
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<ProjectCategory | "all">("all");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BUILT_IN_TEMPLATES.filter((t) => {
      const matchesCategory =
        activeCategory === "all" || t.categories.includes(activeCategory);
      const matchesQuery =
        q.length === 0 ||
        t.name.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.tags.some((tag) => tag.toLowerCase().includes(q));
      return matchesCategory && matchesQuery;
    });
  }, [query, activeCategory]);

  const featured = useMemo(
    () => BUILT_IN_TEMPLATES.filter((t) => t.tags.includes("popular")),
    []
  );

  const usedCategories = useMemo(() => {
    const ids = new Set<ProjectCategory>();
    BUILT_IN_TEMPLATES.forEach((t) => t.categories.forEach((c) => ids.add(c)));
    return CATEGORIES.filter((c) => ids.has(c.id));
  }, []);

  const handleUse = (template: Template) => {
    loadTemplate(template);
    router.push("/generate");
  };

  return (
    <div className="flex flex-col gap-10">
      {/* ── Featured carousel ── */}
      {featured.length > 0 && (
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2">
            <Layers size={15} className="text-muted-foreground" />
            <h2 className="text-base font-semibold text-foreground">Popular starters</h2>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-2 -mx-1 px-1 [&::-webkit-scrollbar]:h-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-zinc-800/80 [&::-webkit-scrollbar-thumb]:rounded-full">
            {featured.map((t) => (
              <div key={t.id} className="w-[300px] flex-shrink-0">
                <TemplateCard template={t} onUse={() => handleUse(t)} />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── Search + filter ── */}
      <div className="flex flex-col gap-4">
        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, tag, or description…"
            className="w-full rounded-lg border border-border bg-white/[0.02] py-2.5 pl-9 pr-9 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              aria-label="Clear search"
            >
              <X size={14} />
            </button>
          )}
        </div>

        <div className="flex gap-2 overflow-x-auto pb-1 [&::-webkit-scrollbar]:hidden">
          <button
            type="button"
            onClick={() => setActiveCategory("all")}
            className={cn(
              "flex-shrink-0 rounded-full border px-3 py-1 text-xs font-medium transition-colors",
              activeCategory === "all"
                ? "border-foreground/40 bg-white/[0.08] text-foreground"
                : "border-border text-muted-foreground hover:text-foreground hover:border-foreground/20"
            )}
          >
            All
          </button>
          {usedCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={cn(
                "flex-shrink-0 rounded-full border px-3 py-1 text-xs font-medium transition-colors",
                activeCategory === cat.id
                  ? "border-foreground/40 bg-white/[0.08] text-foreground"
                  : "border-border text-muted-foreground hover:text-foreground hover:border-foreground/20"
              )}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* ── Results grid ── */}
      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-border py-16 text-center">
          <Search size={22} className="text-muted-foreground" />
          <div>
            <p className="text-sm font-medium text-foreground">No templates found</p>
            <p className="mt-1 text-xs text-muted-foreground">
              Try a different search term or clear the category filter.
            </p>
          </div>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => {
              setQuery("");
              setActiveCategory("all");
            }}
          >
            Clear filters
          </Button>
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <p className="text-xs text-muted-foreground">
              {filtered.length} template{filtered.length === 1 ? "" : "s"}
            </p>
            <div className="flex items-center gap-1.5">
              <Check size={12} className="text-emerald-400" />
              <p className="text-xs text-muted-foreground">
                All templates version-checked and compatibility-validated
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((t, i) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(i * 0.03, 0.3) }}
              >
                <TemplateCard template={t} onUse={() => handleUse(t)} />
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
