"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useGeneratorStore } from "@/store/generator";
import { CATEGORIES, type ProjectCategory } from "@stackforge/core";
import {
  Layers, Sparkles, LayoutDashboard, Globe, ShoppingCart,
  FileText, User, Rocket, Server, Bot, Link, Settings
} from "lucide-react";

const ICON_MAP: Record<string, React.ElementType> = {
  Layers, Sparkles, LayoutDashboard, Globe, ShoppingCart,
  FileText, User, Rocket, Server, Bot, Link, Settings,
};

export function CategoryStep() {
  const { category, setCategory, nextStep } = useGeneratorStore();

  const handleSelect = (id: ProjectCategory) => {
    setCategory(id);
    setTimeout(() => nextStep(), 300);
  };

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-lg font-semibold text-foreground">What are you building?</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Choose a project type to get a recommended starting stack.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
        {CATEGORIES.map((cat, i) => {
          const Icon = ICON_MAP[cat.icon] ?? Globe;
          const isSelected = category === cat.id;

          return (
            <motion.button
              key={cat.id}
              id={`category-${cat.id}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.04 }}
              onClick={() => handleSelect(cat.id)}
              className={cn(
                "group relative flex flex-col gap-2 rounded-lg border p-3 text-left transition-all",
                "hover:border-foreground/20 hover:bg-white/[0.03]",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                isSelected
                  ? "border-foreground/40 bg-white/[0.05]"
                  : "border-border bg-transparent"
              )}
            >
              {isSelected && (
                <motion.div
                  layoutId="category-selected"
                  className="absolute inset-0 rounded-lg border border-foreground/30 bg-white/[0.04]"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
                />
              )}
              <div className="relative z-10">
                <div className={cn(
                  "flex h-7 w-7 items-center justify-center rounded-md transition-colors",
                  isSelected ? "text-foreground" : "text-muted-foreground group-hover:text-foreground"
                )}>
                  <Icon size={16} />
                </div>
                <div className="mt-2">
                  <p className={cn(
                    "text-xs font-medium leading-tight transition-colors",
                    isSelected ? "text-foreground" : "text-foreground/80"
                  )}>
                    {cat.label}
                  </p>
                  <p className="mt-0.5 text-[11px] text-muted-foreground leading-tight line-clamp-2">
                    {cat.description}
                  </p>
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
