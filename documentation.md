# StackForge: End-to-End Implementation & Architecture Documentation

This document serves as an exhaustive, end-to-end summary of the **StackForge** product. It details the architecture, the complete feature set across the Web and CLI interfaces, and the underlying logic that powers the system.

StackForge is a unified developer platform designed to generate complete, compatibility-checked stack setup commands, starter templates, and project scaffolds.

---

## 1. Project Architecture

StackForge is structured as a tightly integrated monorepo within a Next.js application, consisting of three primary layers:

### 1.1. The Shared Core Engine (`/lib`)
This is the **single source of truth** for all business logic, preventing duplication between the web and CLI.
- **Constants (`/lib/constants/options.ts`)**: Contains all possible stack choices (frameworks, databases, ORMs, UI libraries) with their labels, descriptions, and IDs.
- **Schemas (`/lib/schemas/stack.ts`)**: Strict Zod schemas validating user input and standardizing the data models (`StackSelection`, `GeneratedOutput`).
- **Resolver (`/lib/engine/resolver.ts`)**: Accepts a partial stack selection (e.g., just selecting "Next.js") and intelligently autofills the optimal defaults (e.g., React, Vercel, Tailwind) based on best practices.
- **Compatibility Checker (`/lib/engine/compatibility.ts`)**: Evaluates the resolved stack for conflicts (e.g., warning if you try to use `Prisma` without a Database, or `Nuxt` with `React`).
- **Command Builder (`/lib/engine/command-builder.ts`)**: Generates exact shell execution blocks (`npm create`, `pnpm add`, etc.) based on the user's specific combination of tools and package manager.
- **Formatter (`/lib/engine/formatter.ts`)**: Generates supplementary files like a collapsible **ASCII File Tree**, `setup.sh`, `README.md`, and `.env.example`.

### 1.2. The Web Interface (`/app`, `/components`)
A visually premium, highly animated Next.js (App Router) interface.
- **Landing Page (`/app/page.tsx`)**: Features advanced `framer-motion` scroll-linked animations, parallax effects, stagger reveals, and custom physics-based `Magnetic` hover buttons.
- **Dynamic Wizard (`/components/wizard`)**: Replaces tedious, hard-coded step components with a single `DynamicOptionStep` that automatically renders steps based on the shared `options.ts` configuration.
- **State Management (`/store/generator.ts`)**: Powered by Zustand, it handles user selections and wizard progression efficiently without unnecessary React re-renders.
- **Productized Output (`/components/stack-preview`)**: The generated commands are displayed using **Shiki** for native dark-mode syntax highlighting, alongside a collapsible **File Tree Preview** and one-click download handlers for `.sh` and `README.md` artifacts.

### 1.3. The Premium CLI (`/cli`)
A standalone Node.js CLI that directly mirrors the web generator.
- **Modern Prompts (`@clack/prompts`)**: Uses the same underlying prompt engine as tools like *Claude Code* and *create-t3-app* for smooth transitions, connected step lines, and spinners.
- **Styled Rendering (`picocolors`)**: The output is formatted with crisp ASCII box-drawing characters, highlighting compatibility warnings and generated commands exactly like the web UI.
- **Bundling**: Built with `esbuild` to ensure strict ESM compatibility and fast execution.

---

## 2. Tech Stack

- **Core Framework:** Next.js 15 (App Router), React 19
- **Language:** TypeScript (Strict mode enabled across both Web and CLI)
- **Styling:** Tailwind CSS (v4), `shadcn/ui`
- **Animations:** `framer-motion`, `lenis` (for smooth scrolling)
- **State Management:** Zustand
- **Syntax Highlighting:** `shiki`
- **Validation:** Zod
- **CLI Ecosystem:** `commander`, `@clack/prompts`, `picocolors`, `esbuild`

---

## 3. Detailed Work Completed (Phases 1-6)

### Phase 1: Structural Refactoring & Shared Abstractions
- Consolidated all disjointed step data into `options.ts`, centralizing labels, descriptions, and IDs.
- Refactored the Web Wizard into a loop-driven `DynamicOptionStep`, drastically reducing code volume.
- Synced the CLI to map over the exact same constants, ensuring feature parity when new tools are added.

### Phase 2: Premium Motion & Aesthetics
- Implemented `Lenis` for frictionless, buttery-smooth scrolling on the web interface.
- Added `framer-motion` scroll triggers, fade-ins, and stagger effects across the landing page features grid.
- Developed a highly polished `<Magnetic>` wrapper component that uses physics-based spring animations (`useSpring`) to slightly attract buttons toward the user's cursor.

### Phase 3: The "Productized" Terminal & Export Experience
- **Shiki Integration**: Shell commands output by the generator are now syntax-highlighted accurately.
- **Simulated File Tree**: The engine logically predicts the directory structure (e.g., `app/`, `src/`, `prisma/`) based on the selected framework and database, displaying it in a sleek collapsible panel.
- **File Exporters**: Implemented web-native Blob downloads for `setup.sh`, `README.md`, and `stack-config.json`.

### Phase 6: The Premium CLI Overhaul
- **Removed Inquirer**: Replaced outdated prompt tooling with `@clack/prompts`.
- **Enhanced Output**: Redesigned the terminal output renderer using `picocolors` to wrap generated setup commands in beautiful CLI boxes, matching the quality of top-tier developer tools.

---

## 4. How to Run and Test

### 4.1. Web Application
Start the Next.js development server:
```bash
npm run dev
```
Navigate to `http://localhost:3000/generate` to interact with the web wizard.

### 4.2. Companion CLI
The CLI must be built using esbuild before it can be executed. It resides in the `/cli` folder.
```bash
cd cli
npm install
npm run build
```

To test the interactive prompt locally:
```bash
node dist/cli/src/cli.js create
```
*(Alternatively, run `npm link` inside the `/cli` directory and use `stackforge create` from anywhere).*
