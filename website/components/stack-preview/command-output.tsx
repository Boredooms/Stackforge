"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Copy, Check, FileText, Terminal, Code2, FolderTree, ChevronDown, ChevronRight } from "lucide-react";
import { CodeBlock } from "@/components/ui/code-block";
import { cn } from "@/lib/utils";
import type { CommandBlock, GeneratedOutput } from "@stackforge/core";


// ─── Copy Button ──────────────────────────────────────────────────────────

interface CopyButtonProps {
  text: string;
  label?: string;
  className?: string;
}

function CopyButton({ text, label = "Copy", className }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }, [text]);

  return (
    <button
      onClick={handleCopy}
      className={cn(
        "flex items-center gap-1.5 rounded px-2 py-0.5 text-[10px] font-semibold transition-colors",
        "text-zinc-400 hover:text-zinc-200 hover:bg-white/5",
        className
      )}
      title={label}
    >
      <AnimatePresence mode="wait" initial={false}>
        {copied ? (
          <motion.span
            key="check"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="flex items-center gap-1 text-emerald-400 font-sans"
          >
            <Check size={11} />
            Copied
          </motion.span>
        ) : (
          <motion.span
            key="copy"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="flex items-center gap-1 font-sans"
          >
            <Copy size={11} />
            {label}
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}

// ─── Command Block Display ────────────────────────────────────────────────

interface CommandBlockDisplayProps {
  block: CommandBlock;
  index: number;
}

function CommandBlockDisplay({ block, index }: CommandBlockDisplayProps) {
  const allCommands = block.commands.join("\n");
  const formattedCode = block.note 
    ? `# ${block.note}\n${allCommands}`
    : allCommands;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, type: "spring", stiffness: 120 }}
      className="space-y-1.5"
    >
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-zinc-800" />
          <span className="text-[10px] font-bold text-zinc-500 tracking-wider uppercase font-mono">
            {block.label}
          </span>
        </div>
      </div>
      <div className="group relative rounded-lg border border-white/5 bg-zinc-950/60 overflow-hidden transition-all hover:border-white/10 hover:shadow-lg">
        {/* Terminal Tab Header */}
        <div className="flex items-center justify-between px-3 py-1.5 bg-zinc-900/40 border-b border-white/5 text-[9px] text-zinc-500 font-mono">
          <span>terminal</span>
          <CopyButton text={allCommands} className="h-auto p-0" />
        </div>
        
        {/* Code Content */}
        <div className="p-3.5 text-xs overflow-x-auto select-all [&::-webkit-scrollbar]:h-1 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-zinc-800/80 [&::-webkit-scrollbar-thumb]:rounded-full">
          <CodeBlock 
            code={formattedCode}
            lang="bash"
            className="text-[11px] [&>pre]:!bg-transparent [&>pre]:!m-0 [&>pre]:!p-0 font-mono leading-relaxed"
          />
        </div>
      </div>
    </motion.div>
  );
}

// ─── File Tree Display ──────────────────────────────────────────────────────

interface FileTreeDisplayProps {
  tree: string;
}

function FileTreeDisplay({ tree }: FileTreeDisplayProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="group mt-4"
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 mb-2 w-full text-left"
      >
        {isOpen ? <ChevronDown size={14} className="text-muted-foreground" /> : <ChevronRight size={14} className="text-muted-foreground" />}
        <span className="text-xs font-semibold text-muted-foreground tracking-wide uppercase flex items-center gap-2 font-mono">
          <FolderTree size={14} />
          Expected File Structure
        </span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="rounded-lg border border-white/5 bg-zinc-950/60 overflow-hidden">
              <div className="flex items-center justify-between px-3 py-1.5 bg-zinc-900/40 border-b border-white/5 text-[9px] text-zinc-500 font-mono">
                <span>structure</span>
                <CopyButton text={tree} className="h-auto p-0" />
              </div>
              <div className="p-4 overflow-x-auto [&::-webkit-scrollbar]:h-1 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-zinc-800/80 [&::-webkit-scrollbar-thumb]:rounded-full">
                <pre className="text-[11px] text-zinc-300 font-mono leading-relaxed m-0">
                  {tree}
                </pre>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ─── Export Actions ───────────────────────────────────────────────────────

interface ExportActionsProps {
  output: GeneratedOutput;
  className?: string;
}

export function ExportActions({ output, className }: ExportActionsProps) {
  const allCommands = output.commands
    .flatMap((b) => [`# ${b.label}`, ...b.commands, ""])
    .join("\n");

  const downloadFile = (content: string, filename: string, type = "text/plain") => {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className={cn("flex items-center gap-1 bg-zinc-950/50 p-0.5 rounded-md border border-white/5 shrink-0", className)}>
      <CopyButton 
        text={allCommands} 
        label="Copy All" 
        className="px-2 py-0.5 text-[9px] text-zinc-300 hover:text-white transition-colors"
      />
      
      <div className="h-2.5 w-[1px] bg-white/10 mx-0.5" />

      <button
        onClick={() => downloadFile(output.shellScript, "setup.sh")}
        className="flex items-center gap-1 px-1.5 py-0.5 text-[9px] text-zinc-400 hover:text-zinc-200 hover:bg-white/5 rounded transition-colors"
        title="Download shell script"
      >
        <Terminal size={11} />
        <span className="hidden sm:inline">.sh</span>
      </button>
      
      <button
        onClick={() => downloadFile(output.readme, "README.md")}
        className="flex items-center gap-1 px-1.5 py-0.5 text-[9px] text-zinc-400 hover:text-zinc-200 hover:bg-white/5 rounded transition-colors"
        title="Download README"
      >
        <FileText size={11} />
        <span className="hidden sm:inline">README</span>
      </button>
      
      <button
        onClick={() =>
          downloadFile(
            JSON.stringify(output.stack, null, 2),
            "stack-config.json",
            "application/json"
          )
        }
        className="flex items-center gap-1 px-1.5 py-0.5 text-[9px] text-zinc-400 hover:text-zinc-200 hover:bg-white/5 rounded transition-colors"
        title="Export JSON config"
      >
        <Code2 size={11} />
        <span className="hidden sm:inline">JSON</span>
      </button>
    </div>
  );
}

import { useGeneratorStore } from "@/store/generator";

// ─── Main Command Output Panel ────────────────────────────────────────────

interface CommandOutputProps {
  output: GeneratedOutput | null;
  isGenerating?: boolean;
  className?: string;
}

export function CommandOutput({ output, isGenerating, className }: CommandOutputProps) {
  const store = useGeneratorStore();

  if (isGenerating) {
    return (
      <div className={cn("flex flex-col gap-3", className)}>
        {[1, 2, 3].map((i) => (
          <div key={i} className="animate-pulse space-y-2">
            <div className="h-3 w-24 rounded bg-white/5" />
            <div className="h-20 rounded-md bg-white/5" />
          </div>
        ))}
      </div>
    );
  }

  if (!output) {
    const stepsData = [
      { id: "category", name: "Project category", val: store.category },
      { id: "framework", name: "Core framework", val: store.framework },
      { id: "language", name: "Programming language", val: store.language },
      { id: "package-manager", name: "Package manager", val: store.packageManager },
      { id: "styling", name: "Styling system", val: store.styling },
      { id: "database", name: "Database target", val: store.database },
      { id: "orm", name: "Database ORM", val: store.orm },
      { id: "auth", name: "Authentication", val: store.auth },
    ];

    const currentStepIndex = store.stepIndex;

    return (
      <div className={cn("font-mono text-left text-xs text-foreground/90 space-y-4 p-4 rounded-lg bg-black/40 border border-white/5 relative overflow-hidden", className)}>
        {/* CLI Header */}
        <div className="flex items-center justify-between border-b border-white/5 pb-2 text-[10px] text-muted-foreground/50">
          <div className="flex items-center gap-1.5 uppercase tracking-wider font-semibold">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Interactive Session
          </div>
          <div>zsh</div>
        </div>

        {/* Intro prompt */}
        <div className="space-y-1">
          <p className="text-zinc-500">
            $ npx stackforge@latest init
          </p>
          <p className="text-zinc-400 font-semibold">
            ⚡ StackForge CLI v0.1.2 — Interactive generator
          </p>
        </div>

        {/* Clack Prompts Simulation */}
        <div className="space-y-1 text-[11px] leading-relaxed">
          {stepsData.map((step, idx) => {
            const isCompleted = idx < currentStepIndex && step.val;
            const isActive = idx === currentStepIndex;

            if (isCompleted) {
              return (
                <div key={step.id} className="flex flex-col">
                  <div className="flex items-center gap-2">
                    <span className="text-emerald-500 font-bold">✔</span>
                    <span className="text-zinc-300 font-medium">{step.name}</span>
                    <span className="text-zinc-500">›</span>
                    <span className="text-cyan-400 uppercase font-bold text-[10px] tracking-wide bg-cyan-950/30 px-1.5 py-0.5 rounded border border-cyan-800/30">
                      {step.val}
                    </span>
                  </div>
                  <div className="h-2 border-l border-zinc-700 ml-1.5" />
                </div>
              );
            }

            if (isActive) {
              return (
                <div key={step.id} className="flex flex-col">
                  <div className="flex items-center gap-2">
                    <span className="text-cyan-500 font-bold animate-pulse">◇</span>
                    <span className="text-zinc-200 font-semibold">{step.name}</span>
                    <span className="text-zinc-500 animate-pulse">_</span>
                  </div>
                  <div className="h-2 border-l border-zinc-700 ml-1.5 border-dashed" />
                </div>
              );
            }

            // upcoming step
            return (
              <div key={step.id} className="flex flex-col opacity-25">
                <div className="flex items-center gap-2 text-zinc-500">
                  <span className="font-bold">│</span>
                  <span>{step.name}</span>
                </div>
                {idx < stepsData.length - 1 && (
                  <div className="h-2 border-l border-zinc-800 ml-1.5" />
                )}
              </div>
            );
          })}
        </div>

        {/* Footer info */}
        <div className="flex items-center gap-2 pt-4 border-t border-white/5 text-[10px] text-zinc-500">
          <span className="relative flex h-1.5 w-1.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400/60 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-cyan-500/70"></span>
          </span>
          <span className="animate-pulse">Awaiting selections in generator wizard...</span>
        </div>
      </div>
    );
  }

  return (
    <div className={cn("flex flex-col gap-6", className)}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div
            className={cn(
              "h-2 w-2 rounded-full",
              output.isValid ? "bg-emerald-400" : "bg-red-400"
            )}
          />
          <span className="text-xs text-muted-foreground">
            {output.isValid ? "All checks passed" : "Compatibility issues found"}
          </span>
        </div>
        <ExportActions output={output} />
      </div>

      <div className="flex flex-col gap-4">
        {output.commands.map((block, i) => (
          <CommandBlockDisplay key={`${block.label}-${i}`} block={block} index={i} />
        ))}

        {output.fileTree && (
          <FileTreeDisplay tree={output.fileTree} />
        )}
      </div>
    </div>
  );
}
