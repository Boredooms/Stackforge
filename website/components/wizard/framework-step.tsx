"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useGeneratorStore } from "@/store/generator";
import { useEffect } from "react";
import { recommendStack, FRAMEWORK_OPTIONS, type Framework } from "@stackforge/core";

export function FrameworkStep() {
  const { framework, setFramework, nextStep, category } = useGeneratorStore();

  // Pre-select the recommended framework for this category
  useEffect(() => {
    if (category && !framework) {
      const rec = recommendStack(category);
      setFramework(rec.framework);
    }
  }, [category, framework, setFramework]);

  const handleSelect = (id: Framework) => {
    setFramework(id);
    setTimeout(() => nextStep(), 300);
  };

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-lg font-semibold text-foreground">Choose a framework</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Select the core framework for your project.
        </p>
      </div>

      <div className="flex flex-col gap-2">
        {FRAMEWORK_OPTIONS.map((fw, i) => {
          const isSelected = framework === fw.id;
          return (
            <motion.button
              key={fw.id}
              id={`framework-${fw.id}`}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.04 }}
              onClick={() => handleSelect(fw.id)}
              className={cn(
                "relative flex items-center justify-between rounded-lg border px-4 py-3 text-left transition-all",
                "hover:border-foreground/20 hover:bg-white/[0.03]",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                isSelected
                  ? "border-foreground/40 bg-white/[0.05]"
                  : "border-border"
              )}
            >
              <div className="flex flex-col gap-0.5">
                <span className={cn(
                  "text-sm font-medium",
                  isSelected ? "text-foreground" : "text-foreground/80"
                )}>
                  {fw.label}
                </span>
                <span className="text-xs text-muted-foreground">{fw.description}</span>
              </div>
              <div className="flex items-center gap-1.5 flex-shrink-0 ml-3">
                {fw.tags?.slice(0, 2).map((tag) => (
                  <span
                    key={tag}
                    className="rounded px-1.5 py-0.5 text-[10px] bg-white/5 text-muted-foreground border border-border"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              {isSelected && (
                <motion.div
                  layoutId="framework-selected"
                  className="absolute inset-0 rounded-lg border border-foreground/30 bg-white/[0.04]"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
                />
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
