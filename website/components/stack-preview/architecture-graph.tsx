"use client";

import { useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Database, Layout, Shield, Server, DatabaseZap, Box, Cloud } from "lucide-react";
import { cn } from "@/lib/utils";
import type { StackSelection } from "@stackforge/core";

interface ArchitectureGraphProps {
  stack: Partial<StackSelection>;
  className?: string;
}

interface NodeDef {
  id: string;
  label: string;
  value?: string;
  icon: React.ElementType;
  x: number;
  y: number;
  delay: number;
}

export function ArchitectureGraph({ stack, className }: ArchitectureGraphProps) {
  // Define layout for the graph nodes
  const nodes = useMemo<NodeDef[]>(() => {
    const list: NodeDef[] = [];
    
    // Deployment (Top Layer)
    if (stack.deployment && stack.deployment !== "none") {
      list.push({ id: "deployment", label: "Deployment", value: stack.deployment, icon: Cloud, x: 50, y: 10, delay: 0 });
    }

    // Frontend / Framework Layer
    if (stack.framework) {
      list.push({ id: "framework", label: "Framework", value: stack.framework, icon: Layout, x: 50, y: 35, delay: 0.1 });
    }
    
    // UI Library (Attached to Framework)
    if (stack.uiLibrary && stack.uiLibrary !== "none") {
      list.push({ id: "ui", label: "UI Layer", value: stack.uiLibrary, icon: Box, x: 20, y: 35, delay: 0.15 });
    }

    // Auth (Middle Layer)
    if (stack.auth && stack.auth !== "none") {
      list.push({ id: "auth", label: "Authentication", value: stack.auth, icon: Shield, x: 20, y: 60, delay: 0.2 });
    }

    // ORM (Middle Layer)
    if (stack.orm && stack.orm !== "none") {
      list.push({ id: "orm", label: "ORM / Data", value: stack.orm, icon: DatabaseZap, x: 80, y: 60, delay: 0.25 });
    }

    // Database (Bottom Layer)
    if (stack.database && stack.database !== "none") {
      list.push({ id: "database", label: "Database", value: stack.database, icon: Database, x: 50, y: 85, delay: 0.3 });
    }

    return list;
  }, [stack]);

  // Edges definition (connecting node IDs)
  const edges = useMemo(() => {
    const lines: { from: string; to: string }[] = [];
    
    if (stack.deployment && stack.deployment !== "none" && stack.framework) {
      lines.push({ from: "deployment", to: "framework" });
    }
    if (stack.framework && stack.uiLibrary && stack.uiLibrary !== "none") {
      lines.push({ from: "ui", to: "framework" });
    }
    if (stack.framework && stack.auth && stack.auth !== "none") {
      lines.push({ from: "framework", to: "auth" });
    }
    if (stack.framework && stack.orm && stack.orm !== "none") {
      lines.push({ from: "framework", to: "orm" });
    } else if (stack.framework && stack.database && stack.database !== "none") {
      lines.push({ from: "framework", to: "database" });
    }
    
    if (stack.orm && stack.orm !== "none" && stack.database && stack.database !== "none") {
      lines.push({ from: "orm", to: "database" });
    }
    if (stack.auth && stack.auth !== "none" && stack.database && stack.database !== "none") {
      lines.push({ from: "auth", to: "database" });
    }

    return lines;
  }, [stack]);

  return (
    <div className={cn("relative w-full h-[400px] bg-black/40 rounded-lg border border-border/50 overflow-hidden", className)}>
      
      {/* SVG Canvas for Edges */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
        <AnimatePresence>
          {edges.map((edge) => {
            const fromNode = nodes.find(n => n.id === edge.from);
            const toNode = nodes.find(n => n.id === edge.to);
            if (!fromNode || !toNode) return null;

            // Simple bezier curve logic
            const x1 = `${fromNode.x}%`;
            const y1 = `${fromNode.y}%`;
            const x2 = `${toNode.x}%`;
            const y2 = `${toNode.y}%`;
            return (
              <motion.g key={`${edge.from}-${edge.to}`}>
                <motion.line
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 0.3 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  x1={x1} y1={y1} x2={x2} y2={y2}
                  stroke="currentColor"
                  strokeWidth="2"
                  className="text-emerald-500/50"
                  strokeDasharray="4 4"
                />
              </motion.g>
            );
          })}
        </AnimatePresence>
      </svg>

      {/* Nodes */}
      <AnimatePresence>
        {nodes.map((node) => {
          const Icon = node.icon;
          return (
            <motion.div
              key={node.id}
              layoutId={`node-${node.id}`}
              initial={{ opacity: 0, scale: 0.8, x: "-50%", y: "-50%" }}
              animate={{ opacity: 1, scale: 1, x: "-50%", y: "-50%" }}
              exit={{ opacity: 0, scale: 0.8, x: "-50%", y: "-50%" }}
              transition={{ 
                type: "spring", 
                stiffness: 260, 
                damping: 20,
                delay: node.delay 
              }}
              style={{
                position: "absolute",
                left: `${node.x}%`,
                top: `${node.y}%`,
              }}
              className="z-10 flex flex-col items-center gap-2"
            >
              <motion.div 
                className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 backdrop-blur-md flex items-center justify-center shadow-2xl relative"
                whileHover={{ scale: 1.1, borderColor: "rgba(255,255,255,0.2)" }}
              >
                {/* Glow effect behind icon */}
                <div className="absolute inset-0 bg-emerald-500/20 blur-xl rounded-full opacity-0 hover:opacity-100 transition-opacity" />
                <Icon size={20} className="text-foreground/80 relative z-10" />
              </motion.div>
              
              <div className="text-center">
                <p className="text-[10px] font-medium text-muted-foreground uppercase tracking-widest mb-0.5">{node.label}</p>
                <p className="text-xs font-semibold text-foreground capitalize">{node.value}</p>
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>

      {nodes.length === 0 && (
        <div className="absolute inset-0 flex items-center justify-center">
          <p className="text-sm text-muted-foreground flex items-center gap-2">
            <Server size={14} />
            Start selecting your stack to visualize architecture
          </p>
        </div>
      )}
    </div>
  );
}
