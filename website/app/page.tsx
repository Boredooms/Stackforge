"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Navigation } from "@/components/navigation";
import { Magnetic } from "@/components/ui/magnetic";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  Zap, Terminal, Shield, GitBranch, ArrowRight,
  CheckCircle2, Code2, Layers, Copy, Download
} from "lucide-react";

// ─── Hero Terminal Preview (static for landing) ───────────────────────────

function HeroTerminal() {
  const lines = [
    { prompt: "$", cmd: "stackforge create my-saas", delay: "0s" },
    { prompt: ">", cmd: "? What are you building? SaaS App", delay: "0.5s", dim: true },
    { prompt: ">", cmd: "? Framework? Next.js", delay: "0.7s", dim: true },
    { prompt: ">", cmd: "? Database? Supabase + Prisma", delay: "0.9s", dim: true },
    { prompt: ">", cmd: "? Auth? Better Auth", delay: "1.1s", dim: true },
    { prompt: "✓", cmd: "Compatibility checked — all clear", delay: "1.3s", green: true },
    { prompt: "✓", cmd: "Generated 8 command blocks", delay: "1.5s", green: true },
    { prompt: "$", cmd: "npx create-next-app@latest my-saas --typescript --tailwind", delay: "1.7s" },
  ];

  return (
    <div className="sf-terminal p-4 w-full max-w-lg font-mono text-xs leading-6 overflow-hidden">
      {/* Terminal chrome */}
      <div className="flex items-center gap-1.5 mb-4 pb-3 border-b border-white/5">
        <div className="h-2.5 w-2.5 rounded-full bg-red-500/60" />
        <div className="h-2.5 w-2.5 rounded-full bg-yellow-500/60" />
        <div className="h-2.5 w-2.5 rounded-full bg-emerald-500/60" />
        <span className="ml-2 text-white/20 text-[11px]">stackforge — terminal</span>
      </div>
      {lines.map((line, i) => (
        <div
          key={i}
          className="flex items-start gap-2"
          style={{ animationDelay: line.delay }}
        >
          <span className={
            line.green ? "text-emerald-400 w-3 flex-shrink-0" :
            line.dim ? "text-white/20 w-3 flex-shrink-0" :
            "text-white/30 w-3 flex-shrink-0"
          }>
            {line.prompt}
          </span>
          <span className={
            line.green ? "text-emerald-400/90" :
            line.dim ? "text-white/30" :
            "text-white/80"
          }>
            {line.cmd}
          </span>
        </div>
      ))}
      <div className="flex items-center gap-1 mt-1">
        <span className="text-white/20">$</span>
        <span className="h-3.5 w-1.5 bg-white/40 animate-pulse" />
      </div>
    </div>
  );
}

// ─── Feature cards ────────────────────────────────────────────────────────

const FEATURES = [
  {
    icon: CheckCircle2,
    title: "Compatibility Validated",
    description: "Every stack combination is checked against a rules engine before commands are generated. No broken setups.",
  },
  {
    icon: Code2,
    title: "Package Manager Aware",
    description: "All commands are translated for npm, pnpm, bun, or yarn. Switch anytime — commands update instantly.",
  },
  {
    icon: Terminal,
    title: "CLI Mirror",
    description: "The StackForge CLI uses the same shared engine. What works in the browser works in the terminal.",
  },
  {
    icon: GitBranch,
    title: "Version Tracked",
    description: "Commands are verified against current framework versions. No outdated flags or deprecated syntax.",
  },
  {
    icon: Shield,
    title: "Secure by Default",
    description: "The CLI previews all commands before execution and requires explicit confirmation for each step.",
  },
  {
    icon: Download,
    title: "Export Everything",
    description: "Copy, download as .sh, export as README.md or JSON config — ready to drop into any workflow.",
  },
];

// ─── Stack chips ──────────────────────────────────────────────────────────

const STACK_CHIPS = [
  "Next.js", "Astro", "SvelteKit", "Hono", "Remix",
  "Supabase", "Convex", "Neon", "PostgreSQL", "MongoDB",
  "Better Auth", "Clerk", "Auth.js", "Prisma", "Drizzle",
  "Tailwind CSS", "shadcn/ui", "Framer Motion",
  "Vercel", "Cloudflare", "Railway", "Fly.io",
  "Vitest", "Playwright", "ESLint", "Prettier",
];

// ─── Page ─────────────────────────────────────────────────────────────────

export default function HomePage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <div ref={containerRef} className="relative">
      <Navigation />
      <main>
        {/* ── Hero ── */}
        <section className="relative overflow-hidden border-b border-border bg-background">
          {/* Grid background */}
          <div className="absolute inset-0 bg-sf-grid" aria-hidden="true" />
          {/* Radial glow */}
          <div className="absolute inset-0 sf-glow-radial pointer-events-none" aria-hidden="true" />

          <motion.div
            style={{ opacity: heroOpacity, y: heroY }}
            className="relative mx-auto max-w-6xl px-4 sm:px-6 py-20 lg:py-28"
          >
            <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
              {/* Left */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="flex-1 flex flex-col gap-6 text-center lg:text-left"
              >
                <div className="inline-flex items-center gap-2 self-center lg:self-start rounded-full border border-border bg-white/[0.03] px-3 py-1 text-xs text-muted-foreground">
                  <Zap size={10} className="text-foreground" />
                  Stack generation, reimagined
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground leading-[1.1]">
                  Generate your
                  <br />
                  <span className="text-muted-foreground">perfect dev stack</span>
                </h1>

                <p className="max-w-md mx-auto lg:mx-0 text-muted-foreground text-base leading-relaxed">
                  Choose a project type, pick your tools, and get compatible,
                  version-aware setup commands instantly — for npm, pnpm, bun, or yarn.
                </p>

                <div className="flex flex-col sm:flex-row items-center gap-3 self-center lg:self-start">
                  <Magnetic>
                    <Link href="/generate" className={cn(buttonVariants({ size: "lg" }), "gap-2 px-6 h-11")}>
                      <Zap size={15} />
                      Generate My Stack
                    </Link>
                  </Magnetic>
                  <Magnetic>
                    <Link href="/templates" className={cn(buttonVariants({ variant: "outline", size: "lg" }), "gap-2 px-6 h-11 border-border")}>
                      <Layers size={15} />
                      Browse Templates
                    </Link>
                  </Magnetic>
                </div>

                <div className="flex items-center gap-3 self-center lg:self-start text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <CheckCircle2 size={11} className="text-emerald-400" />
                    Free forever
                  </span>
                  <span className="flex items-center gap-1">
                    <CheckCircle2 size={11} className="text-emerald-400" />
                    No signup required
                  </span>
                  <span className="flex items-center gap-1">
                    <CheckCircle2 size={11} className="text-emerald-400" />
                    CLI included
                  </span>
                </div>
              </motion.div>

              {/* Right — terminal preview */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.95, rotate: -2 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ duration: 1, delay: 0.2, type: "spring", bounce: 0.4 }}
                className="flex-shrink-0"
              >
                <HeroTerminal />
              </motion.div>
            </div>
          </motion.div>
        </section>

        {/* ── Features ── */}
        <section className="mx-auto max-w-6xl px-4 sm:px-6 py-20">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
            }}
            className="text-center mb-12"
          >
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              Built for developer trust
            </h2>
            <p className="mt-3 text-muted-foreground max-w-lg mx-auto">
              Every generated setup is validated, version-checked, and safe to run.
            </p>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { staggerChildren: 0.1 }
              }
            }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {FEATURES.map((f, i) => (
              <motion.div 
                key={i} 
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 }
                }}
                className="sf-card p-5 flex flex-col gap-3 group transition-colors hover:border-foreground/30 hover:bg-white/[0.03]"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-md bg-white/5 text-foreground group-hover:scale-110 transition-transform">
                  <f.icon size={16} />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-foreground">{f.title}</h3>
                  <p className="mt-1 text-xs text-muted-foreground leading-relaxed">{f.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* ── Supported Stack ── */}
        <section className="border-t border-border bg-sf-surface-1 dark:bg-card">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="mx-auto max-w-6xl px-4 sm:px-6 py-20"
          >
            <div className="text-center mb-10">
              <h2 className="text-2xl font-bold tracking-tight text-foreground">
                25+ frameworks, databases & tools
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                All commands verified against official documentation.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 justify-center">
              {STACK_CHIPS.map((chip, i) => (
                <motion.span
                  key={chip}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.02, duration: 0.3 }}
                  className="rounded-full border border-border bg-background px-3 py-1 text-xs text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-colors"
                >
                  {chip}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </section>

        {/* ── CLI Section ── */}
        <section className="border-t border-border">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 py-20">
            <div className="flex flex-col lg:flex-row items-center gap-12">
              {/* Terminal mockup */}
              <motion.div 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, type: "spring" }}
                className="sf-terminal p-4 w-full max-w-md font-mono text-xs leading-6 flex-shrink-0"
              >
                <div className="text-muted-foreground mb-3 pb-2 border-b border-white/5 text-[11px]">
                  $ npm install -g @boredooms/stackforge-cli
                </div>
                <div className="space-y-1">
                  <div><span className="text-white/30">$</span> <span className="text-white/80">stackforge create my-app --execute</span></div>
                  <div><span className="text-white/20">?</span> <span className="text-white/40">Category: SaaS App</span></div>
                  <div><span className="text-white/20">?</span> <span className="text-white/40">Framework: Next.js</span></div>
                  <div><span className="text-white/20">?</span> <span className="text-white/40">Package manager: pnpm</span></div>
                  <div><span className="text-white/20">?</span> <span className="text-white/40">Database: Supabase</span></div>
                  <div className="mt-2"><span className="text-emerald-400">✓</span> <span className="text-emerald-400/80">Stack validated</span></div>
                  <div><span className="text-emerald-400">✓</span> <span className="text-emerald-400/80">Run these commands now? (y/N)</span></div>
                </div>
              </motion.div>

              {/* Copy */}
              <motion.div 
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, type: "spring", delay: 0.2 }}
                className="flex flex-col gap-4 text-center lg:text-left"
              >
                <div className="inline-flex items-center gap-2 self-center lg:self-start rounded-full border border-border bg-white/[0.02] px-3 py-1 text-xs text-muted-foreground">
                  <Terminal size={10} />
                  Terminal-first workflow
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                  Same engine,
                  <br />
                  in your terminal
                </h2>
                <p className="text-muted-foreground text-sm leading-relaxed max-w-sm mx-auto lg:mx-0">
                  The StackForge CLI uses the exact same compatibility engine
                  and command generator as the website. Preview commands by
                  default, or add <code className="text-foreground/80">--execute</code> to
                  confirm once and let it run the setup for you — stops
                  immediately on the first failure, never guesses past an error.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 self-center lg:self-start">
                  <div className="sf-terminal px-4 py-2 text-xs font-mono text-foreground/70 flex items-center gap-2">
                    <Copy size={11} className="text-muted-foreground" />
                    npm install -g @boredooms/stackforge-cli
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="border-t border-border bg-sf-surface-1 dark:bg-card">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-6xl px-4 sm:px-6 py-20 text-center"
          >
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              Ready to build something?
            </h2>
            <p className="mt-3 text-muted-foreground max-w-md mx-auto text-sm">
              Generate a complete, validated setup in under 60 seconds.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center gap-3 justify-center">
              <Magnetic>
                <Link href="/generate" className={cn(buttonVariants({ size: "lg" }), "gap-2 px-8 h-11")}>
                  <Zap size={15} />
                  Start Generating
                  <ArrowRight size={14} />
                </Link>
              </Magnetic>
            </div>
            </motion.div>
        </section>

        {/* ── Footer ── */}
        <footer className="border-t border-border">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="flex h-6 w-6 items-center justify-center rounded bg-foreground text-background">
                <Zap size={12} />
              </div>
              <span className="text-sm font-medium text-foreground">StackForge</span>
            </div>
            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <Link href="/generate" className="hover:text-foreground transition-colors">Generator</Link>
              <Link href="/templates" className="hover:text-foreground transition-colors">Templates</Link>
              <span>© {new Date().getFullYear()} StackForge</span>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
