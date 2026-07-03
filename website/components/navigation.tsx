"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Zap, GitFork, Terminal, BookOpen } from "lucide-react";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

export function Navigation() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-md"
    >
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="flex h-7 w-7 items-center justify-center rounded-md bg-foreground text-background">
            <Zap size={14} />
          </div>
          <span className="font-semibold text-sm tracking-tight text-foreground">
            StackForge
          </span>
        </Link>

        {/* Nav links */}
        <nav className="hidden sm:flex items-center gap-1">
          <Link
            href="/generate"
            className="flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs text-muted-foreground hover:text-foreground hover:bg-white/5 transition-colors"
          >
            <Terminal size={12} />
            Generator
          </Link>
          <Link
            href="/templates"
            className="flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs text-muted-foreground hover:text-foreground hover:bg-white/5 transition-colors"
          >
            <BookOpen size={12} />
            Templates
          </Link>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground hover:text-foreground hover:bg-white/5 transition-colors"
            aria-label="GitHub"
          >
            <GitFork size={14} />
          </a>
          <Link
            href="/generate"
            className={cn(buttonVariants({ size: "sm" }), "h-7 gap-1.5 text-xs")}
          >
            <Zap size={12} />
            Generate
          </Link>
        </div>
      </div>
    </motion.header>
  );
}
