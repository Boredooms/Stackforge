"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useGeneratorStore } from "@/store/generator";
import {
  PACKAGE_MANAGER_OPTIONS,
  LANGUAGE_OPTIONS,
  STYLING_OPTIONS,
  UI_LIBRARY_OPTIONS,
  DATABASE_OPTIONS,
  ORM_OPTIONS,
  AUTH_OPTIONS,
  DEPLOYMENT_OPTIONS,
  DEV_TOOL_OPTIONS,
  type Option,
  type WizardStep,
} from "@stackforge/core";

// ─── Generic option selector used for most steps ──────────────────────────

interface OptionStepProps<T extends string> {
  title: string;
  subtitle?: string;
  options: Option<T>[];
  selected: T | null;
  onSelect: (v: T) => void;
  layout?: "grid" | "list";
}

function OptionStep<T extends string>({
  title, subtitle, options, selected, onSelect, layout = "list"
}: OptionStepProps<T>) {
  const layoutId = `${title.toLowerCase().replace(/\s+/g, "-")}-selected`;

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-lg font-semibold text-foreground">{title}</h2>
        {subtitle && <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>}
      </div>

      {layout === "grid" ? (
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {options.map((opt, i) => {
            const isSelected = selected === opt.id;
            return (
              <motion.button
                key={opt.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.03 }}
                onClick={() => onSelect(opt.id)}
                className={cn(
                  "relative flex flex-col items-start gap-1 rounded-lg border px-4 py-3 text-left transition-all w-full",
                  "hover:border-foreground/20 hover:bg-white/[0.03]",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  isSelected ? "border-foreground/40 bg-white/[0.05]" : "border-border"
                )}
              >
                <div className="z-10 w-full">
                  <p className={cn("text-sm font-medium", isSelected ? "text-foreground" : "text-foreground/80")}>
                    {opt.label}
                  </p>
                  {opt.description && (
                    <p className="mt-0.5 text-xs text-muted-foreground">{opt.description}</p>
                  )}
                </div>
                {isSelected && (
                  <motion.div
                    layoutId={layoutId}
                    className="absolute inset-0 rounded-lg border border-foreground/30 bg-white/[0.04]"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
                  />
                )}
              </motion.button>
            );
          })}
        </div>
      ) : (
        <div className="flex flex-col gap-2">
          {options.map((opt, i) => {
            const isSelected = selected === opt.id;
            return (
              <motion.button
                key={opt.id}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04 }}
                onClick={() => onSelect(opt.id)}
                className={cn(
                  "relative flex items-center justify-between rounded-lg border px-4 py-3 text-left transition-all w-full",
                  "hover:border-foreground/20 hover:bg-white/[0.03]",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  isSelected ? "border-foreground/40 bg-white/[0.05]" : "border-border"
                )}
              >
                <div className="z-10 flex flex-col gap-0.5">
                  <span className={cn("text-sm font-medium", isSelected ? "text-foreground" : "text-foreground/80")}>
                    {opt.label}
                  </span>
                  {opt.description && (
                    <span className="text-xs text-muted-foreground">{opt.description}</span>
                  )}
                </div>
                <div className="z-10 flex items-center gap-1.5 flex-shrink-0 ml-3">
                  {opt.note && (
                    <span className="rounded px-1.5 py-0.5 text-[10px] bg-white/5 text-muted-foreground border border-border">
                      {opt.note}
                    </span>
                  )}
                </div>
                {isSelected && (
                  <motion.div
                    layoutId={layoutId}
                    className="absolute inset-0 rounded-lg border border-foreground/30 bg-white/[0.04]"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
                  />
                )}
              </motion.button>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ─── Dynamic Step Router ──────────────────────────────────────────────────

export function DynamicOptionStep({ step }: { step: WizardStep }) {
  const store = useGeneratorStore();
  const next = () => setTimeout(() => store.nextStep(), 300);

  switch (step) {
    case "language":
      return (
        <OptionStep
          title="Language"
          subtitle="TypeScript is recommended for type safety and better tooling."
          options={LANGUAGE_OPTIONS}
          selected={store.language}
          onSelect={(v) => { store.setLanguage(v); next(); }}
        />
      );
    case "package-manager":
      return (
        <OptionStep
          title="Package manager"
          subtitle="All commands will be adapted to your chosen package manager."
          options={PACKAGE_MANAGER_OPTIONS}
          selected={store.packageManager}
          onSelect={(v) => { store.setPackageManager(v); next(); }}
        />
      );
    case "styling":
      return (
        <OptionStep
          title="Styling system"
          options={STYLING_OPTIONS}
          selected={store.styling}
          onSelect={(v) => { store.setStyling(v); next(); }}
        />
      );
    case "ui-library":
      return (
        <OptionStep
          title="UI library"
          subtitle="Optional — adds pre-built component primitives to your project."
          options={UI_LIBRARY_OPTIONS}
          selected={store.uiLibrary}
          onSelect={(v) => { store.setUILibrary(v); next(); }}
        />
      );
    case "database":
      return (
        <OptionStep
          title="Database"
          options={DATABASE_OPTIONS}
          selected={store.database}
          onSelect={(v) => { store.setDatabase(v); next(); }}
        />
      );
    case "orm":
      return (
        <OptionStep
          title="ORM / data layer"
          subtitle="Some databases include their own SDK — check compatibility."
          options={ORM_OPTIONS}
          selected={store.orm}
          onSelect={(v) => { store.setORM(v); next(); }}
        />
      );
    case "auth":
      return (
        <OptionStep
          title="Authentication"
          options={AUTH_OPTIONS}
          selected={store.auth}
          onSelect={(v) => { store.setAuth(v); next(); }}
        />
      );
    case "deployment":
      return (
        <OptionStep
          title="Deployment target"
          options={DEPLOYMENT_OPTIONS}
          selected={store.deployment}
          onSelect={(v) => { store.setDeployment(v); next(); }}
        />
      );
    default:
      return null;
  }
}

// ─── Extras Step ──────────────────────────────────────────────────────────

export function ExtrasStep() {
  const { devTools, toggleDevTool } = useGeneratorStore();

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h2 className="text-lg font-semibold text-foreground">Dev tools & extras</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Select optional tools to add to your project. These are all optional.
        </p>
      </div>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        {DEV_TOOL_OPTIONS.map((opt, i) => {
          const isSelected = devTools.includes(opt.id);
          return (
            <motion.button
              key={opt.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03 }}
              onClick={() => toggleDevTool(opt.id)}
              className={cn(
                "relative flex flex-col items-start gap-1 rounded-lg border px-4 py-3 text-left transition-all w-full",
                "hover:border-foreground/20 hover:bg-white/[0.03]",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                isSelected ? "border-foreground/40 bg-white/[0.05]" : "border-border"
              )}
            >
              <div className="z-10 flex flex-col gap-0.5 w-full">
                <span className={cn("text-sm font-medium", isSelected ? "text-foreground" : "text-foreground/80")}>
                  {opt.label}
                </span>
                {opt.description && (
                  <span className="mt-0.5 text-xs text-muted-foreground">{opt.description}</span>
                )}
              </div>
              <div className="z-10 flex items-center gap-1.5 flex-shrink-0 mt-2">
                {opt.note && (
                  <span className="rounded px-1.5 py-0.5 text-[10px] bg-white/5 text-muted-foreground border border-border">
                    {opt.note}
                  </span>
                )}
              </div>
              {isSelected && (
                <div className="absolute inset-0 rounded-lg border border-foreground/30 bg-white/[0.04]" />
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
