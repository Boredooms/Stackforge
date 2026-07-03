# StackForge Tech Stack Document

## 1. Purpose

This document defines the complete technical foundation for StackForge. It explains what technologies should be used, why they should be used, where they should be used, how they should connect, and how the final system should be structured so that the product stays clean, maintainable, scalable, and free from unnecessary complexity.

The goal is to build StackForge in a way that is:

- modern,
- fast,
- stable,
- visually premium,
- easy to maintain,
- easy to extend,
- and safe against broken workflows.

This document should serve as the source of truth for implementation decisions.

---

## 2. Product Requirements That Shape the Stack

StackForge is not a simple static website. It needs to support:

- a highly interactive web wizard,
- AI-assisted stack recommendations,
- a command generation engine,
- compatibility validation,
- a template registry,
- user sessions,
- saved recipes,
- version tracking,
- CLI integration,
- exportable setup artifacts,
- and a clean developer-friendly structure.

Because of this, the stack must support both:

- **rich frontend interaction**
- **structured backend logic**

without creating unnecessary complexity.

---

## 3. Recommended Core Stack

## 3.1 Frontend

### Use:
- **Next.js**
- **React**
- **TypeScript**
- **Tailwind CSS**
- **shadcn/ui**
- **Framer Motion**
- **Lucide React**

### Why:

#### Next.js
- Gives a strong production-ready foundation.
- Supports routing, server actions, metadata, and deployment easily.
- Works well for a SaaS-style product and marketing pages.
- Allows both static and dynamic sections.

#### React
- Best fit for building the interactive wizard and live command preview.
- Ideal for reusable UI components, step flows, cards, and stateful panels.

#### TypeScript
- Essential for a tool that deals with many stack combinations.
- Prevents command generation bugs.
- Makes the stack registry safer.
- Helps maintain strong type safety for templates, rules, and outputs.

#### Tailwind CSS
- Fast for building premium UI.
- Best for consistent spacing, layout, and responsive design.
- Useful for dark theme styling and animated card systems.

#### shadcn/ui
- Excellent for clean, customizable developer-grade UI.
- Fits the premium black/monochrome aesthetic.
- Useful for dialogs, buttons, tabs, inputs, dropdowns, sheets, and cards.

#### Framer Motion
- Needed for hover progression, subtle transitions, animated panels, and polished interactions.
- Perfect for the “next step” feeling in the wizard.

#### Lucide React
- Gives a consistent icon set.
- Clean and lightweight.
- Works well in a modern developer interface.

---

## 4. Backend Stack

## 4.1 Server Layer

### Use:
- **Next.js Route Handlers** for the main app backend
- **Server Actions** where appropriate
- **Hono** only if a separate lightweight API service becomes necessary later

### Why:

#### Next.js Route Handlers
- Simple and directly integrated.
- Enough for most app flows.
- Great for command generation, template management, and AI proxy endpoints.

#### Server Actions
- Useful for form submissions, template saves, and session mutations.
- Reduces client-server boilerplate.

#### Hono (optional later)
- Can be used if the project needs a separate ultra-light API layer or CLI service.
- Not necessary for MVP.

### Recommendation:
For the MVP, keep the backend inside Next.js itself.
Do not split services too early.

---

## 5. Database Stack

## 5.1 Primary Recommendation

### Use:
- **Convex** for live app data, templates, user sessions, and fast reactive updates

## 5.2 Optional Secondary Recommendation

### Use:
- **PostgreSQL** if later needed for deeper relational reporting, analytics, or enterprise records

### Why Convex first:
- Excellent for real-time updates.
- Great for live template editing and session persistence.
- Fits a product with dynamic generation and collaborative data.
- Reduces complexity during initial build.

### Why PostgreSQL later:
- Strong for structured historical data.
- Better for complex analytics and relational constraints.
- Good if the platform expands into enterprise and marketplace features.

### Best practical path:
- Start with Convex for speed and simplicity.
- Add PostgreSQL only if the product needs advanced relational workflows later.

---

## 6. Authentication Stack

### Use:
- **Better Auth** or **Clerk**

### Recommendation:
- Use **Better Auth** if you want maximum control and a developer-native feeling.
- Use **Clerk** if you want faster implementation and polished auth UX.

### Why auth is needed:
- User accounts for saved templates.
- Template publishing.
- CLI syncing.
- Session persistence.
- Favorite stack recipes.
- Team workspace support later.

### Suggested choice for StackForge:
- **Better Auth** for a more flexible and builder-friendly architecture.

---

## 7. AI Stack

### Use:
- **OpenAI API** or another model provider through a clean abstraction layer
- **Vercel AI SDK** for UI integration and streaming support

### Why:
- AI suggestions are a core part of the product.
- The app needs natural language interpretation of project goals.
- AI should recommend stack combinations, but the rules engine should still verify them.

### Important rule:
AI must not be the source of truth.
AI can suggest.
Rules must validate.

### Good architecture:
- AI layer for recommendation
- Rules layer for safety
- Template engine for final output

---

## 8. Command Generation Stack

### Use:
- **Custom command builder written in TypeScript**
- **Template registry data model**
- **Rule-based compatibility engine**

### Why:
This is the heart of StackForge.
The command generator should not depend on ad hoc prompt output.
It should be deterministic, structured, and testable.

### The command engine should handle:
- package manager translation,
- install order,
- framework CLI initialization,
- optional dependencies,
- config generation,
- and export formatting.

### Recommendation:
Build the command engine as a separate internal module.

---

## 9. Styling and UI Infrastructure

### Use:
- **Tailwind CSS**
- **shadcn/ui**
- **Framer Motion**
- **CSS variables for theme tokens**

### Why:
- The product needs a premium dark interface.
- Tailwind keeps layout consistent.
- shadcn components prevent UI clutter.
- Motion gives the premium interaction feel.
- CSS variables help maintain a reusable design system.

### Theme approach:
- dark base theme,
- neutral monochrome palette,
- single accent glow,
- subtle borders,
- soft shadows,
- glassy panels,
- minimal color distractions.

---

## 10. State Management

### Use:
- **Zustand** for client-side UI state
- **React Query / TanStack Query** only if API data fetching becomes complex

### Why Zustand:
- Simple and clean.
- Perfect for wizard progress, selected stack items, preview state, and side panel data.
- Less noisy than overusing global context.

### Use cases:
- current step,
- selected project type,
- selected tools,
- generated output,
- validation state,
- UI panel toggles.

### Recommendation:
Keep global state minimal.
Use local component state where possible.
Use Zustand only for shared workflow state.

---

## 11. Validation and Form Stack

### Use:
- **React Hook Form**
- **Zod**

### Why:
- Needed for structured multi-step inputs.
- Great for validating user selections and custom template forms.
- Zod schemas can also be reused in backend validation.

### Use pattern:
- React Hook Form handles form interaction.
- Zod handles schema validation.
- Shared schemas are used on both client and server.

---

## 12. Search and Filtering Stack

### Use:
- **Fuse.js** for lightweight local search

### Why:
- Good for template search.
- Good for filtering frameworks and stack components.
- Simple and fast for MVP.

### Later option:
- Algolia or another hosted search service if the registry becomes large.

---

## 13. CLI Stack

### Use:
- **Node.js**
- **TypeScript**
- **Commander** or **Ink**
- **Prompts** or **Inquirer**
- shared internal generation package

### Why:
The CLI must reuse the same logic as the website.
It should not be a separate reimplementation.

### CLI responsibilities:
- interactive prompts,
- preset selection,
- config import,
- project creation,
- command execution preview,
- verification,
- and export generation.

### Recommended CLI architecture:
- command parser,
- prompt layer,
- shared stack engine,
- output renderer,
- setup executor.

---

## 14. Package Manager Support

### Must support:
- npm
- pnpm
- bun
- yarn

### Why:
Users should be able to generate commands in their preferred ecosystem.

### Rule:
The command engine must translate output based on the selected package manager.

### Example responsibility:
The engine should know how to rewrite:
- create commands,
- install commands,
- add commands,
- dlx/npx commands,
- and script formats.

---

## 15. Version Tracking Stack

### Use:
- internal version registry table
- automated verification jobs later

### Why:
The product promises current commands.
That means versions and command formats must be tracked.

### Data to track:
- framework version,
- CLI version,
- package manager syntax,
- template version,
- last verified date,
- compatibility status.

### Recommendation:
Store version metadata directly in the template registry.

---

## 16. Deployment Stack

### Use:
- **Vercel** for frontend and app deployment
- **Convex deployment** for its data layer if used
- **GitHub Actions** for checks and automation

### Why Vercel:
- Perfect fit for Next.js.
- Fast deployment.
- Easy preview environments.
- Clean integration for demos and hackathons.

### Why GitHub Actions:
- Good for template verification.
- Good for lint checks.
- Good for testing command generation logic.

---

## 17. Testing Stack

### Use:
- **Vitest** for unit tests
- **Playwright** for UI and workflow tests

### Why:

#### Vitest
- Fast unit testing for rules, command logic, and validators.

#### Playwright
- Essential for testing the actual wizard flow.
- Can verify that user selections produce correct outputs.

### Test focus:
- command generation correctness,
- compatibility rules,
- version translation,
- CLI parity,
- wizard flow,
- export correctness.

---

## 18. File Structure Strategy

The file structure must stay clean and intentional.

### Core rule:
Do not create files just because they might be useful.
Create only what the project actually needs.

### Recommended principles:
- keep business logic separated from UI,
- keep shared logic in reusable modules,
- keep templates and rules in structured directories,
- avoid duplicate implementation,
- avoid unnecessary nested layers,
- avoid generating too many tiny files too early.

---

## 19. Recommended Clean File Structure

```text
stackforge/
├── app/
│   ├── (marketing)/
│   │   ├── page.tsx
│   │   └── layout.tsx
│   ├── (builder)/
│   │   ├── generate/
│   │   │   └── page.tsx
│   │   ├── templates/
│   │   │   └── page.tsx
│   │   ├── cli/
│   │   │   └── page.tsx
│   │   └── layout.tsx
│   ├── api/
│   │   ├── generate/route.ts
│   │   ├── templates/route.ts
│   │   ├── verify/route.ts
│   │   └── recommend/route.ts
│   ├── globals.css
│   └── layout.tsx
│
├── components/
│   ├── ui/
│   ├── wizard/
│   ├── stack-preview/
│   ├── template-card/
│   └── command-output/
│
├── lib/
│   ├── engine/
│   │   ├── command-builder.ts
│   │   ├── compatibility.ts
│   │   ├── recommender.ts
│   │   ├── resolver.ts
│   │   └── formatter.ts
│   ├── schemas/
│   │   ├── stack.ts
│   │   ├── template.ts
│   │   └── session.ts
│   ├── constants/
│   │   ├── categories.ts
│   │   ├── package-managers.ts
│   │   └── defaults.ts
│   ├── utils/
│   └── validators/
│
├── data/
│   ├── templates/
│   ├── rules/
│   └── versions/
│
├── hooks/
├── store/
├── styles/
├── public/
├── scripts/
├── convex/
├── cli/
│   ├── src/
│   ├── package.json
│   └── tsconfig.json
├── tests/
├── docs/
└── package.json
```

---

## 20. Why This Structure Works

### app/
Handles route-level page organization.

### components/
Keeps reusable UI pieces separated from route files.

### lib/
Contains shared core logic used by web and CLI.

### data/
Stores templates, rules, and version metadata in an organized way.

### store/
Keeps global workflow state isolated.

### cli/
Contains the terminal product without mixing it into the website codebase.

### tests/
Keeps testing explicit and easy to maintain.

### docs/
Stores product documentation and technical references.

---

## 21. What Not to Do

Do not:

- spread command logic across UI files,
- duplicate stack rules in multiple places,
- hardcode all templates inside components,
- create too many micro-files with no purpose,
- let the CLI and website drift apart,
- use different generation logic for web and CLI,
- add heavy backend complexity too early,
- or store version data only in the UI.

---

## 22. Shared Logic Rule

The most important architectural rule is this:

> **The web app and CLI must use the same shared stack engine.**

That means:

- one command builder,
- one compatibility engine,
- one template resolver,
- one version registry,
- one validation source,
- one output formatter.

This prevents divergence and keeps the product trustworthy.

---

## 23. MVP Tech Stack Summary

### Final recommended MVP stack:
- Next.js
- React
- TypeScript
- Tailwind CSS
- shadcn/ui
- Framer Motion
- Lucide React
- Zustand
- React Hook Form
- Zod
- Convex
- Better Auth
- Vercel AI SDK
- Vitest
- Playwright
- Vercel deployment

### CLI stack:
- Node.js
- TypeScript
- Commander or Ink
- Prompts/Inquirer
- shared core engine package

---

## 24. Practical Build Order

### Phase 1
- Next.js app setup
- UI system
- wizard flow
- command preview
- stack state

### Phase 2
- template engine
- compatibility rules
- version registry
- export system

### Phase 3
- AI recommendation layer
- CLI integration
- saved templates
- authentication

### Phase 4
- community publishing
- verification automation
- advanced exports
- marketplace and analytics

---

## 25. Final Recommendation

Build the product as a **single coherent system** with a small but powerful MVP foundation.

Use the simplest stack that can support:

- beautiful UI,
- strong typing,
- shared logic,
- version tracking,
- and CLI parity.

That is what will keep StackForge stable and extensible from day one.

---

## 26. One-Line Stack Definition

**StackForge should be built with Next.js, TypeScript, Tailwind CSS, shadcn/ui, Convex, a shared command engine, and a separate TypeScript CLI so the web app and terminal workflow always stay in sync.**
