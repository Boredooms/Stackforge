# AGENTS.md

# StackForge Agent Rules

This document defines how agents must behave while building StackForge, especially when work is split across multiple tasks, files, or parallel execution paths.

The goal is to prevent broken logic, duplicated code, race conditions, inconsistent outputs, and accidental divergence between web, CLI, and shared core systems.

This file is mandatory guidance for any automated or semi-automated work on the codebase.

---

## 1. Core Mission

Agents working on StackForge must:

- keep the codebase clean,
- preserve a single source of truth,
- avoid duplicate implementation,
- avoid unnecessary files,
- keep web and CLI logic synchronized,
- and ensure all generated output remains compatible and validated.

The system is a shared product, not a set of disconnected scripts.

---

## 2. Non-Negotiable Rules

### 2.1 Do Not Duplicate Logic
If shared core logic already exists, reuse it.
Do not recreate command generation, compatibility checking, schema validation, or template resolution in multiple places.

### 2.2 Do Not Guess
Never invent API behavior, command syntax, package flags, or integration details.
Verify them before implementation.

### 2.3 Do Not Create Unnecessary Files
Only create files that serve a direct purpose.
Avoid speculative folders, placeholder utilities, or premature abstractions.

### 2.4 Do Not Break Shared Contracts
Any change to schemas, stack rules, or command format must remain compatible with web, CLI, and template registry layers.

### 2.5 Do Not Run Parallel Work Without Coordination
Parallel execution is allowed only when tasks are isolated and do not touch the same shared files, shared types, or shared engine logic.

---

## 3. What Agents Should Always Do

### 3.1 Read the Source of Truth First
Before making changes, inspect:

- CLAUDE.md
- idea.md
- workflow.md
- techstack.md
- design.md
- cli.md
- existing code in shared modules

### 3.2 Check Ownership Before Editing
Determine whether a file belongs to:

- web UI,
- shared engine,
- CLI,
- data registry,
- docs,
- or tests.

Only modify the layer required for the task.

### 3.3 Keep Changes Small
Prefer a narrow, complete fix over a large partial refactor.

### 3.4 Preserve Existing Conventions
Follow the established naming, formatting, folder layout, and data schema conventions.

### 3.5 Verify Before Finalizing
Test the output, confirm compatibility, and confirm there is no broken dependency between modules.

---

## 4. Parallel Execution Rules

Parallel work is useful only when it is safe.

### 4.1 Safe Parallelization
Parallel tasks are safe when they operate on separate concerns, such as:

- one task updating UI components,
- another task adding tests,
- another task updating docs,
- another task creating new isolated data files.

### 4.2 Unsafe Parallelization
Do not run parallel work on:

- shared TypeScript types,
- shared engine code,
- compatibility rules,
- command builder logic,
- template registry schema,
- or build/config files.

### 4.3 Locking Principle
If multiple agents need the same core file, the file must be treated as locked.
Only one agent should edit it at a time.

### 4.4 Merge Discipline
When parallel work finishes, all changes must be reviewed together to confirm:

- no duplicate imports,
- no conflicting exports,
- no schema drift,
- no UI mismatch,
- and no CLI/web divergence.

---

## 5. Shared Engine Safety

The shared engine is the most important part of StackForge.

It must remain consistent across:

- web app,
- CLI,
- template registry,
- and export formats.

### Agents must not:

- copy engine logic into a feature component,
- create a second command builder,
- write separate compatibility rules for CLI and web,
- or store template rules in multiple locations.

### Agents must:

- reuse shared schemas,
- reuse shared constants,
- reuse shared engine functions,
- and update tests whenever engine behavior changes.

---

## 6. Data and Schema Rules

### 6.1 Schema Changes Require Review
Any change to a schema must be checked against all consumers.

### 6.2 No Silent Shape Drift
If an object shape changes, update all types, validators, callers, and tests.

### 6.3 Versioned Metadata Must Stay Stable
Template versions, compatibility records, and command metadata must be updated in a controlled way.

---

## 7. UI Agent Rules

Agents working on UI must:

- keep UI logic separate from business logic,
- use reusable components,
- respect the design system,
- and avoid hardcoding stack rules inside visual components.

### UI agents must not:

- generate commands inside component JSX,
- duplicate validation logic in forms,
- or invent separate data models for convenience.

---

## 8. CLI Agent Rules

Agents working on the CLI must:

- share the same command engine as the web app,
- keep prompts clean and minimal,
- support preview before execution,
- validate before running commands,
- and avoid unsafe shell behavior.

### CLI agents must not:

- reimplement web stack logic,
- hardcode one-off templates in command handlers,
- or bypass validation for faster execution.

---

## 9. Documentation Agent Rules

Agents working on docs must:

- document actual behavior,
- keep docs aligned with code,
- avoid speculative feature claims,
- and update the relevant doc whenever a workflow changes.

Docs should not drift from implementation.

---

## 10. Testing Agent Rules

Agents writing tests must cover:

- command generation,
- compatibility rules,
- schema validation,
- CLI prompt flow,
- export format correctness,
- and web/CLI parity.

### Tests must not:

- rely on hidden assumptions,
- use stale snapshots without review,
- or ignore edge cases in shared logic.

---

## 11. File Creation Rules

Before creating a file, ask:

- Does this file have a single clear purpose?
- Is the logic reusable?
- Is there already an appropriate location?
- Will this file be consumed by more than one part of the system?

If the answer is unclear, do not create the file yet.

### Good file creation examples
- shared engine module,
- reusable UI component,
- schema file,
- test file,
- registry data file.

### Bad file creation examples
- misc helper files,
- duplicate engine copies,
- temporary scratch files in the main repo,
- one-off transform files with no future value.

---

## 12. Dependency Rules

### 12.1 Add Only Needed Dependencies
Do not add packages unless the project truly needs them.

### 12.2 Check Ecosystem Fit
Before adding a dependency, confirm:

- it is maintained,
- it fits the stack,
- it works with the current framework,
- and it does not overlap with existing tooling.

### 12.3 Keep the Stack Lean
Prefer fewer dependencies with strong reuse.

---

## 13. Research Rules for Agents

Whenever a task involves an external tech stack, agent must verify current docs before coding.

### Research targets
- installation syntax
- runtime APIs
- CLI flags
- package publish rules
- auth setup
- deployment syntax
- version-specific behavior
- config file format

### Preferred source order
1. official docs
2. official GitHub repository
3. release notes or changelog
4. example apps from the maintainer

---

## 14. Conflict Resolution Rules

If two agents produce overlapping work:

1. compare the intended contract,
2. keep the shared engine authoritative,
3. merge only one canonical implementation,
4. remove duplicates,
5. update tests,
6. update docs if needed.

Never keep two competing versions of the same logic.

---

## 15. Change Safety Checklist

Before merging any work, confirm:

- no duplicate logic exists,
- no schema consumer is broken,
- no CLI/web mismatch exists,
- no unnecessary file was created,
- no unverified command syntax was added,
- and no test coverage gap was introduced.

---

## 16. Build Priority Order

Agents should prioritize work in this order:

1. shared engine
2. schemas and constants
3. compatibility rules
4. command generation
5. web UI
6. CLI UI
7. exports and scripts
8. registry and versioning
9. tests
10. docs

---

## 17. What Not to Do

Agents must not:

- patch problems in multiple places,
- introduce hidden logic in UI code,
- bypass shared validation,
- add unnecessary files,
- leave temporary debug code behind,
- create parallel branches of logic,
- or assume something works without testing.

---

## 18. Final Agent Principle

Every agent must behave as if the entire product will fail if the shared contract is broken.

That means:

- be careful,
- be minimal,
- be typed,
- be validated,
- be consistent,
- and keep the system synchronized.

---

## 19. One-Line Rule

Build only what is needed, share everything that can be shared, verify every external dependency, and never let parallel execution create divergent logic.
