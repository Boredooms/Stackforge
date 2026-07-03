# CLAUDE.md

# StackForge Engineering Playbook

This document is the operating manual for building StackForge from scratch.
It defines how to research, what to build, how to structure the codebase, how to avoid unnecessary code, how to keep web and CLI compatible, and how to keep the entire system maintainable from day one.

This file is the source of truth for implementation decisions.

---

## 1. Project Goal

StackForge is a premium developer platform that helps users choose a tech stack, generate the correct setup commands, validate compatibility, export starter files, and optionally create the project through a CLI.

The product must behave like one unified system across:

- Web app
- Shared stack engine
- Command generator
- Compatibility validator
- Template registry
- CLI
- Docs

Do not build separate logic for each surface.

---

## 2. Core Engineering Rules

### 2.1 One Source of Truth
All stack rules, templates, command generation, validation, and version metadata must live in shared core modules.

### 2.2 No Unnecessary Code
Do not create files, components, utilities, or abstractions unless they solve a real need.

### 2.3 No Duplicate Logic
If something already exists in shared core code, do not rewrite it in UI, API, or CLI layers.

### 2.4 Compatibility First
Never generate output that is not validated.

### 2.5 Typed by Default
Use TypeScript everywhere possible.

### 2.6 Build Small, Then Expand
Start with a clean MVP. Add complexity only when the product needs it.

---

## 3. What to Research Before Coding

Before implementing any stack item, command, or integration, verify current official docs.

Always search official sources for:

- framework CLI syntax
- package manager syntax
- auth provider setup
- database and ORM setup
- deployment platform setup
- animation library setup
- CLI publishing requirements
- npm package metadata rules
- TypeScript configuration behavior
- component library installation steps

### Preferred research sources
Use official documentation first.

Examples:

- Next.js docs
- React docs
- TypeScript docs
- Tailwind docs
- shadcn/ui docs
- Convex docs
- Supabase docs
- Better Auth docs
- OpenAI or Vercel AI SDK docs
- Framer Motion docs
- Lenis docs
- npm docs
- Node.js docs
- GitHub docs

### Research rule
If a package, API, or command may have changed recently, search before writing code.
Do not trust memory for current commands.

---

## 4. Research Workflow

When implementing a feature, follow this flow:

1. Identify the exact technology.
2. Search the official docs.
3. Confirm installation command.
4. Confirm version compatibility.
5. Confirm usage pattern.
6. Confirm output shape.
7. Implement the smallest correct version.
8. Test it.
9. Integrate it into shared core logic.

If the docs are unclear, simplify the implementation rather than guessing.

---

## 5. Stack Selection Strategy

Use a stable, modern, minimal stack for the MVP.

### Recommended MVP stack
- Next.js
- React
- TypeScript
- Tailwind CSS
- shadcn/ui
- Framer Motion
- Lenis
- Zustand
- Zod
- React Hook Form
- Convex
- Better Auth
- Vercel AI SDK
- Vitest
- Playwright
- Vercel deployment
- Node.js CLI package in TypeScript

### Why this stack
- strong developer ecosystem
- clean component system
- good type safety
- good automation support
- easy shared logic across web and CLI
- compatible with premium UI and command workflows

---

## 6. Where to Search for Tech Stack Decisions

Use this order:

### 6.1 Official docs
Use the package or platform’s own documentation.

### 6.2 Official GitHub repo
Check examples, releases, and issues only if docs are unclear.

### 6.3 Changelog / release notes
Verify version changes and breaking changes.

### 6.4 Reference implementation
Use examples from the official docs or a maintained starter template.

### 6.5 Community sources only as backup
Use community sources only if the official docs are insufficient.

---

## 7. Build Order

Build StackForge in this exact order.

### Phase 1: Foundation
- repo setup
- TypeScript config
- Tailwind and styling setup
- folder structure
- shared types and schemas
- base layout
- theme system
- navigation shell

### Phase 2: Core Generator
- project type selection
- stack selection flow
- command preview panel
- compatibility validator
- template data model
- stack engine

### Phase 3: Output System
- copyable commands
- exportable README blocks
- shell script output
- config export
- file generation rules

### Phase 4: AI Layer
- project intent parsing
- smart recommendations
- safe rule-based validation

### Phase 5: CLI
- command parser
- interactive prompts
- shared engine integration
- preview mode
- execution mode
- package publishing setup

### Phase 6: Registry and Versioning
- template registry
- version tracking
- compatibility metadata
- update workflow

### Phase 7: Testing and Hardening
- unit tests
- integration tests
- CLI tests
- compatibility tests
- security review

---

## 8. Folder Structure Rules

Keep the repository clean and deliberate.

### Rules
- one feature, one place
- shared logic goes in shared modules
- UI should not contain business rules
- CLI should not duplicate web logic
- templates and version metadata should be data-driven
- avoid deep nesting without reason
- avoid placeholder folders
- avoid speculative abstractions

### Recommended structure

```text
stackforge/
├── app/
├── components/
├── lib/
│   ├── engine/
│   ├── schemas/
│   ├── validators/
│   ├── constants/
│   └── utils/
├── data/
│   ├── templates/
│   ├── rules/
│   └── versions/
├── hooks/
├── store/
├── styles/
├── public/
├── scripts/
├── convex/
├── cli/
├── tests/
├── docs/
└── package.json
```

### Folder discipline
Do not create folders like `misc`, `temp`, `new`, `helpers2`, `old`, or `final-final`.

Every folder must have a clear job.

---

## 9. Shared Logic Architecture

The following logic must be shared across web and CLI:

- template resolution
- command generation
- compatibility checks
- version lookup
- stack recommendation
- output formatting
- schema validation

### Source of truth modules
- `lib/engine/command-builder.ts`
- `lib/engine/compatibility.ts`
- `lib/engine/recommender.ts`
- `lib/engine/resolver.ts`
- `lib/engine/formatter.ts`
- `lib/schemas/*`
- `lib/constants/*`

Do not hardcode stack logic inside React components or CLI command files.

---

## 10. Data Model Rules

Keep all stack data structured and typed.

### Required entities
- project category
- framework
- language
- package manager
- styling system
- UI library
- database
- ORM
- auth provider
- backend layer
- deployment target
- optional tools
- command sequence
- compatibility notes
- version metadata
- template metadata

### Rule
All generated output must be derived from these data structures.

---

## 11. Command Generation Rules

Command generation must be deterministic.

### Must do
- respect install order
- translate commands by package manager
- use official CLI syntax
- include only necessary commands
- avoid redundant installs
- output readable blocks

### Must not do
- guess unsupported commands
- merge unrelated tools into one command
- include outdated flags
- invent package names
- emit broken shell syntax

### Output types
- terminal commands
- setup steps
- README snippet
- shell script
- config export

---

## 12. Compatibility Rules

Before generating final output, validate:

- framework + language compatibility
- framework + UI library compatibility
- database + ORM compatibility
- auth + backend compatibility
- deployment + runtime compatibility
- package manager syntax compatibility
- version compatibility

### Validation states
- valid
- recommended
- optional
- deprecated
- incompatible
- needs review

If incompatible, return a fix suggestion.
Do not return a broken final setup.

---

## 13. UI Development Rules

### 13.1 UI should be premium
Use clean panels, strong spacing, subtle motion, and dark monochrome surfaces.

### 13.2 UI should be functional
Every visual component must support a real workflow.

### 13.3 UI should stay simple
Avoid decorative noise and unnecessary animation.

### 13.4 UI should use shared components
Prefer reusable components from `components/` and base primitives from shadcn/ui.

---

## 14. CLI Development Rules

The CLI must feel polished and safe.

### CLI requirements
- structured prompts
- progress indicators
- preview mode
- confirmation before execution
- version-aware output
- human-readable errors
- secure defaults

### CLI must share engine code
The CLI must import the same generation and validation modules used by the web app.

### CLI must be npm-publishable
The CLI package must be built and tested as a real distributable tool.

---

## 15. CLI Publishing Rules

Before publishing to npm:

- verify `bin` entry
- verify package name
- verify public entrypoints
- verify build output
- verify global install works
- verify clean install from scratch
- verify version tags
- verify README instructions

### Packaging rule
Only publish what is needed for usage.
Do not include unnecessary source files, junk files, or large assets.

---

## 16. Security Rules

### Input security
- validate all user input
- sanitize strings before shell output
- reject unsafe paths
- reject invalid template IDs

### Execution security
- preview before execution
- require confirmation for destructive actions
- never run untrusted shell content blindly

### Data security
- do not store secrets in plain text
- keep env samples separate from real secrets
- keep auth and API keys out of logs

---

## 17. Testing Rules

Test everything that can break.

### Must test
- command generation
- compatibility validator
- version translation
- package manager mapping
- template resolution
- CLI prompts
- config import/export
- web flow
- API routes
- output formatting
- security filters

### Testing layers
- unit tests
- integration tests
- end-to-end tests
- CLI smoke tests
- template verification tests

---

## 18. Implementation Discipline

### Before coding
- check the docs
- confirm the data model
- confirm the output shape
- confirm folder location

### During coding
- build one feature at a time
- keep commits small
- use typed interfaces
- keep logic in shared modules

### After coding
- test immediately
- check for duplicate logic
- remove dead code
- update docs if behavior changed

---

## 19. What Not to Build

Do not build these too early:

- marketplace before core generator
- plugin system before stable engine
- complex analytics before usage exists
- multiple CLI modes before basic create flow works
- extra frameworks before core compatibility is stable
- unnecessary abstractions that only add layers

---

## 20. Error Handling Rules

Every failure should be clear and actionable.

### Error messages should include
- what failed
- where it failed
- why it may have failed
- how to fix it

### Never do
- silent failure
- vague crash messages
- hidden broken state

---

## 21. Versioning Rules

Every template and command set must carry version metadata.

Track:
- framework version
- package version
- template version
- verification date
- compatibility status

If something changes upstream, update the registry and revalidate.

---

## 22. Documentation Rules

Maintain concise docs for:
- setup
- architecture
- CLI usage
- templates
- version rules
- security rules
- contribution rules

Docs should reflect the actual system, not imagined features.

---

## 23. Practical Execution Checklist

For every new feature:

1. search official docs
2. define the data model
3. choose the shared module location
4. implement the smallest working version
5. test it
6. wire it into web and CLI if needed
7. remove extra code
8. update docs

---

## 24. Final Engineering Rule

If a code path can be shared, share it.
If a file is not needed, do not create it.
If a feature is not validated, do not ship it.
If a dependency is not understood, research it first.

---

## 25. One-Line Operating Rule

Build StackForge as one shared, typed, validated system with minimal files, official-doc-backed decisions, strong compatibility checks, secure CLI execution, and no duplicated logic.
