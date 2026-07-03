"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { CompatibilityResult } from "@stackforge/core";

const STATUS_CONFIG = {
  valid: {
    label: "Compatible",
    className: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    dot: "bg-emerald-400",
  },
  recommended: {
    label: "Recommended",
    className: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    dot: "bg-blue-400",
  },
  optional: {
    label: "Optional",
    className: "bg-zinc-500/10 text-zinc-400 border-zinc-500/20",
    dot: "bg-zinc-400",
  },
  deprecated: {
    label: "Deprecated",
    className: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    dot: "bg-amber-400",
  },
  incompatible: {
    label: "Incompatible",
    className: "bg-red-500/10 text-red-400 border-red-500/20",
    dot: "bg-red-500",
  },
  "needs-review": {
    label: "Review Needed",
    className: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
    dot: "bg-yellow-400",
  },
} as const;

interface CompatibilityBadgeProps {
  result: CompatibilityResult;
  className?: string;
}

export function CompatibilityBadge({ result, className }: CompatibilityBadgeProps) {
  const config = STATUS_CONFIG[result.status];

  return (
    <motion.div
      initial={{ opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        "flex items-start gap-2 rounded-md border px-3 py-2 text-xs",
        config.className,
        className
      )}
    >
      <span
        className={cn(
          "mt-0.5 h-1.5 w-1.5 flex-shrink-0 rounded-full",
          config.dot
        )}
        aria-hidden="true"
      />
      <div className="flex flex-col gap-0.5">
        <span className="font-medium">{config.label}</span>
        <span className="opacity-80 leading-relaxed">{result.message}</span>
        {result.suggestion && (
          <span className="mt-0.5 opacity-60">↳ {result.suggestion}</span>
        )}
      </div>
    </motion.div>
  );
}

interface CompatibilityListProps {
  results: CompatibilityResult[];
  className?: string;
}

export function CompatibilityList({ results, className }: CompatibilityListProps) {
  if (results.length === 0) return null;

  const issues = results.filter(
    (r) => r.status === "incompatible" || r.status === "deprecated"
  );
  const warnings = results.filter((r) => r.status === "needs-review");

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      {issues.map((r) => (
        <CompatibilityBadge key={r.key} result={r} />
      ))}
      {warnings.map((r) => (
        <CompatibilityBadge key={r.key} result={r} />
      ))}
    </div>
  );
}
