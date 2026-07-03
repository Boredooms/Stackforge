"use client";

import { useCallback, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft, ChevronRight, Zap, Check, Layers, Blocks, Code2, Package,
  Palette, Boxes, Database, DatabaseZap, Shield, Cloud, Sparkles, Terminal as TerminalIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import { useGeneratorStore } from "@/store/generator";
import { CategoryStep } from "./category-step";
import { FrameworkStep } from "./framework-step";
import { DynamicOptionStep, ExtrasStep } from "./option-steps";
import { CommandOutput } from "@/components/stack-preview/command-output";
import { ArchitectureGraph } from "@/components/stack-preview/architecture-graph";
import { CompatibilityList } from "@/components/stack-preview/compatibility-badge";
import {
  WIZARD_STEPS,
  resolveStack,
  validateCompatibility,
  type WizardStep,
  type ProjectCategory,
} from "@stackforge/core";

// ─── Step label + icon map ─────────────────────────────────────────────────

const STEP_LABELS: Record<WizardStep, string> = {
  "category": "Project Type",
  "framework": "Framework",
  "language": "Language",
  "package-manager": "Package Manager",
  "styling": "Styling",
  "ui-library": "UI Library",
  "database": "Database",
  "orm": "ORM",
  "auth": "Auth",
  "deployment": "Deployment",
  "extras": "Extras",
  "output": "Output",
};

const STEP_ICONS: Record<WizardStep, React.ElementType> = {
  "category": Layers,
  "framework": Blocks,
  "language": Code2,
  "package-manager": Package,
  "styling": Palette,
  "ui-library": Boxes,
  "database": Database,
  "orm": DatabaseZap,
  "auth": Shield,
  "deployment": Cloud,
  "extras": Sparkles,
  "output": TerminalIcon,
};

// ─── Step component router ────────────────────────────────────────────────

function StepComponent({ step }: { step: WizardStep }) {
  switch (step) {
    case "category": return <CategoryStep />;
    case "framework": return <FrameworkStep />;
    case "extras": return <ExtrasStep />;
    case "output": return null; // Output is rendered in the panel
    default: return <DynamicOptionStep step={step} />;
  }
}

// ─── Sidebar ────────────────────────────────────────────────────────────────

function WizardSidebar({
  stepIndex,
  onStepClick,
}: {
  stepIndex: number;
  onStepClick: (step: WizardStep) => void;
}) {
  return (
    <div className="w-full lg:w-60 shrink-0 border-b lg:border-b-0 lg:border-r border-border bg-sf-surface-1 dark:bg-black/20">
      <div className="flex items-center gap-2.5 px-5 py-5 border-b border-border">
        <div className="flex h-8 w-8 items-center justify-center rounded-md bg-foreground text-background shrink-0">
          <Zap size={15} />
        </div>
        <div className="flex flex-col leading-tight">
          <span className="text-[10px] uppercase tracking-wider text-muted-foreground">Generator</span>
          <span className="text-sm font-semibold text-foreground">StackForge</span>
        </div>
      </div>

      <nav className="p-3 flex flex-col gap-0.5 overflow-x-auto lg:overflow-visible">
        <span className="hidden lg:block px-3 pt-2 pb-2.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground/60">
          Setup steps
        </span>
        <div className="flex lg:flex-col gap-1">
          {WIZARD_STEPS.map((step, i) => {
            const StepIcon = STEP_ICONS[step];
            const isDone = i < stepIndex;
            const isCurrent = i === stepIndex;
            const isLocked = i > stepIndex;

            return (
              <button
                key={step}
                type="button"
                disabled={isLocked}
                onClick={() => onStepClick(step)}
                className={cn(
                  "flex items-center gap-2.5 rounded-md px-3 py-2 text-[13px] font-medium transition-colors whitespace-nowrap shrink-0",
                  isCurrent && "bg-white/6 text-foreground",
                  !isCurrent && !isLocked && "text-muted-foreground hover:text-foreground hover:bg-white/3",
                  isLocked && "text-muted-foreground/40 cursor-default"
                )}
              >
                <StepIcon size={14} className="shrink-0" />
                <span className="flex-1 text-left">{STEP_LABELS[step]}</span>
                {isDone && <Check size={12} className="text-emerald-400 shrink-0" />}
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

// ─── Wizard ───────────────────────────────────────────────────────────────

export function GeneratorWizard() {
  const store = useGeneratorStore();
  const { currentStep, stepIndex, nextStep, prevStep, output, isGenerating, compatibilityResults } = store;

  const totalSteps = WIZARD_STEPS.length;
  const progress = ((stepIndex + 1) / totalSteps) * 100;
  const isOutputStep = currentStep === "output";

  const [activeTab, setActiveTab] = useState<"terminal" | "architecture">("terminal");

  // Auto-generate when reaching the output step.
  // Reads/writes via getState() instead of closing over the reactive `store`
  // object so this callback has a stable identity and never re-triggers the
  // effect below (the store object's reference changes on every state update).
  const generate = useCallback(async () => {
    const state = useGeneratorStore.getState();
    const partial = state.getPartialSelection();
    if (!partial.category) return;

    state.setIsGenerating(true);
    try {
      const stack = resolveStack(partial as { category: ProjectCategory } & Partial<import("@stackforge/core").StackSelection>);
      const compatibility = validateCompatibility(stack);
      state.setCompatibilityResults(compatibility);

      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ stack, projectName: state.projectName }),
      });

      if (response.ok) {
        const data = await response.json();
        state.setOutput(data);
      }
    } catch (err) {
      console.error("Generation failed:", err);
    } finally {
      state.setIsGenerating(false);
    }
  }, []);

  useEffect(() => {
    if (isOutputStep) {
      generate();
    }
  }, [isOutputStep, generate]);

  return (
    <div className="rounded-xl border border-border overflow-hidden bg-background">
      <div className="flex flex-col lg:flex-row">
        <WizardSidebar
          stepIndex={stepIndex}
          onStepClick={(step) => {
            const i = WIZARD_STEPS.indexOf(step);
            if (i <= stepIndex) store.goToStep(step);
          }}
        />

        {/* ── Main content ── */}
        <div className="flex-1 min-w-0 flex flex-col gap-8 p-6 sm:p-8">
          {/* Progress header */}
          <div className="flex flex-col gap-2.5">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>
                Step {stepIndex + 1} of {totalSteps} — <span className="text-foreground/80 font-medium">{STEP_LABELS[currentStep]}</span>
              </span>
              <span className="tabular-nums">{Math.round(progress)}%</span>
            </div>
            <Progress value={progress} className="h-1" />
          </div>

          <div className="flex flex-col lg:flex-row gap-8 w-full">
            {/* ── Step content ── */}
            <div className="flex flex-col gap-8 flex-1 min-w-0">
              <div className="flex-1">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentStep}
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -12 }}
                    transition={{ duration: 0.2 }}
                  >
                    <StepComponent step={currentStep} />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Navigation */}
              <div className="flex items-center justify-between pt-6 border-t border-border">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={prevStep}
                  disabled={stepIndex === 0}
                  className="gap-1.5"
                >
                  <ChevronLeft size={14} />
                  Back
                </Button>

                {currentStep === "extras" ? (
                  <Button size="sm" onClick={nextStep} className="gap-1.5">
                    <Zap size={14} />
                    Generate Commands
                  </Button>
                ) : currentStep !== "output" ? (
                  <Button variant="ghost" size="sm" onClick={nextStep} className="gap-1.5">
                    Skip
                    <ChevronRight size={14} />
                  </Button>
                ) : null}
              </div>
            </div>

            {/* ── Live preview panel ── */}
            <div className="w-full lg:w-[420px] xl:w-[460px] shrink-0">
              <div className="flex flex-col gap-4 sticky top-8">
                <div className="sf-terminal p-4">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-1.5">
                      <div className="h-2.5 w-2.5 rounded-full bg-red-500/60" />
                      <div className="h-2.5 w-2.5 rounded-full bg-yellow-500/60" />
                      <div className="h-2.5 w-2.5 rounded-full bg-emerald-500/60" />
                    </div>
                    <div className="flex items-center gap-1 bg-black/20 p-0.5 rounded-md border border-white/5">
                      <button
                        type="button"
                        onClick={() => setActiveTab("terminal")}
                        className={cn(
                          "px-2.5 py-1 text-[10px] font-medium rounded uppercase tracking-wider transition-colors",
                          activeTab === "terminal" ? "bg-white/10 text-foreground" : "text-muted-foreground hover:text-foreground"
                        )}
                      >
                        Terminal
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveTab("architecture")}
                        className={cn(
                          "px-2.5 py-1 text-[10px] font-medium rounded uppercase tracking-wider transition-colors",
                          activeTab === "architecture" ? "bg-white/10 text-foreground" : "text-muted-foreground hover:text-foreground"
                        )}
                      >
                        Architecture
                      </button>
                    </div>
                  </div>

                  {activeTab === "terminal" ? (
                    <CommandOutput
                      output={output}
                      isGenerating={isGenerating}
                      className="max-h-[65vh] overflow-y-auto pr-1.5 [&::-webkit-scrollbar]:w-1 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-zinc-800/80 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-zinc-700 transition-colors"
                    />
                  ) : (
                    <ArchitectureGraph stack={store.getPartialSelection()} />
                  )}
                </div>

                {compatibilityResults.length > 0 && (
                  <div className="sf-card p-4">
                    <span className="text-[10px] uppercase tracking-wide text-muted-foreground mb-3 block">
                      Compatibility
                    </span>
                    <CompatibilityList results={compatibilityResults} />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
