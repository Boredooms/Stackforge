# StackForge CLI Design Document

## 1. Purpose

This document defines the complete design, architecture, workflow, publishing strategy, security model, testing strategy, and user experience for the StackForge CLI.

The CLI is not a side feature. It is a core product surface that must mirror the website logic exactly, so developers can generate the same stacks, commands, templates, and setup flows from the terminal.

The CLI must feel premium, reliable, fast, and extremely polished, similar in spirit to modern high-end developer CLIs such as the command-driven experiences found in Claude Code, OpenCode, and other premium terminal products.

The goal is to build a CLI that is:

- elegant,
- safe,
- version-aware,
- extensible,
- easy to publish,
- easy to install from npm,
- compatible with the web app,
- and difficult to break.

---

## 2. CLI Product Goal

The StackForge CLI should allow a developer to:

- create a new project from a template,
- answer interactive prompts,
- generate the correct setup commands,
- preview the stack before execution,
- validate compatibility,
- export scripts and configs,
- publish custom templates,
- sync with the StackForge web app,
- and keep the same logic across terminal and browser.

The CLI should feel like a thoughtful, guided command workspace rather than a plain script runner.

---

## 3. Core CLI Philosophy

### 3.1 One Source of Truth
The web app and the CLI must use the same shared command engine, compatibility logic, template registry rules, and version metadata.

### 3.2 Safe by Default
The CLI should never silently create broken setups.

### 3.3 Clear and Minimal
The interface should present only what the user needs at each moment.

### 3.4 Premium Terminal UX
The CLI should have elegant spacing, structured output, helpful colors, clean progress indicators, and thoughtful prompts.

### 3.5 Extensible
The CLI should support custom commands, community templates, local config files, and future plugins.

---

## 4. CLI Design Goals

The CLI should deliver these outcomes:

- a clean interactive setup flow,
- command previews before execution,
- a reusable config format,
- support for both novice and advanced users,
- easy installation via npm,
- and a trusted, secure execution model.

The CLI should feel professional enough for daily use, not just a demo.

---

## 5. CLI User Experience

### 5.1 First-Time Experience
The first time a user runs the CLI, it should:

- explain what it does briefly,
- show the primary available commands,
- and guide the user into an interactive create flow.

### 5.2 Returning User Experience
A returning user should be able to:

- use a preset template immediately,
- pass config flags,
- or reuse a saved project recipe.

### 5.3 Advanced User Experience
Advanced users should be able to:

- skip prompts,
- run non-interactive commands,
- specify custom template IDs,
- export JSON or YAML configs,
- and publish their own templates.

---

## 6. CLI Command Surface

The CLI should expose a small but powerful command surface.

### Recommended Primary Commands

```bash
stackforge create
stackforge init
stackforge generate
stackforge preview
stackforge verify
stackforge doctor
stackforge template add
stackforge template publish
stackforge template list
stackforge template use
stackforge config export
stackforge config import
stackforge update
stackforge help
```

### Command Principles

- keep command names short and predictable,
- avoid unnecessary duplicates,
- keep behavior consistent across commands,
- and ensure every command has a clear purpose.

---

## 7. CLI Workflow

The CLI workflow should be structured and predictable.

### 7.1 Start
User runs a command such as:

```bash
stackforge create my-app
```

### 7.2 Mode Selection
The CLI determines whether the session is:

- interactive,
- preset-based,
- config-driven,
- or non-interactive.

### 7.3 Project Type Selection
The user selects a project category:

- SaaS,
- Web App,
- Dashboard,
- AI App,
- API,
- Blog,
- Portfolio,
- Ecommerce,
- Web3,
- or Custom.

### 7.4 Stack Selection
The CLI asks for the stack layers:

- framework,
- language,
- package manager,
- styling,
- UI library,
- database,
- auth,
- ORM,
- backend,
- deployment,
- and extras.

### 7.5 Validation
Before any execution, the CLI checks compatibility.

### 7.6 Preview
The CLI prints a clear summary of the selected stack and the generated commands.

### 7.7 Confirmation
The user confirms whether to proceed.

### 7.8 Execution
The CLI creates the project and runs the selected setup steps.

### 7.9 Verification
The CLI confirms the setup outcome.

### 7.10 Finish
The CLI prints final instructions and next steps.

---

## 8. CLI Interface Style

The CLI should have a premium terminal design language.

### 8.1 Layout Style
Use structured sections with spacing between them.

### 8.2 Visual Style
- clean labels,
- subtle colors,
- soft emphasis,
- minimal clutter,
- and readable alignment.

### 8.3 Terminal Tone
The output should feel calm, confident, and technically precise.

### 8.4 Branding
The CLI should show:

- product name,
- version,
- status,
- and optional workspace context.

### 8.5 Loading / Progress
Use elegant loading indicators, step labels, and completion states.

---

## 9. CLI Output Design

The output should be broken into readable blocks.

### Suggested Output Blocks

- Welcome
- Project Summary
- Stack Summary
- Compatibility Checks
- Commands
- File Plan
- Environment Variables
- Execution Logs
- Verification Summary
- Final Next Steps

### Output Rules
- keep each block concise,
- separate sections with spacing,
- use consistent indentation,
- and avoid overwhelming the user.

---

## 10. Command Generation Design

The CLI must not hardcode command strings manually inside UI code.

### Required Architecture
Use a shared command generation engine that:

- resolves template metadata,
- adjusts commands for package manager,
- inserts correct init sequences,
- applies version-aware syntax,
- and outputs safe shell-ready instructions.

### Generation Stages
1. Read user input
2. Normalize selected options
3. Match against templates
4. Resolve compatibility
5. Build install sequence
6. Format output
7. Validate shell syntax
8. Return final commands

---

## 11. Interactive Prompt Design

The prompts should be clean and professional.

### Prompt Rules
- keep questions short,
- show clear options,
- support arrow-key navigation,
- support search when lists are long,
- and support skipping optional steps.

### Prompt Experience
The user should feel guided, not interrogated.

### Prompt Types
- list selection,
- checkbox selection,
- input field,
- confirm dialog,
- search picker,
- and custom text entry.

---

## 12. Preset and Template Mode

The CLI should support presets so users can avoid repeated setup.

### Example Presets
- next-saas
- ai-chat-app
- dashboard-pro
- portfolio-starter
- blog-starter
- api-starter
- web3-starter

### Template Behavior
A preset should immediately define default values for:

- framework,
- language,
- database,
- auth,
- styling,
- deployment,
- and extras.

### User Override
The user can still edit the preset before final generation.

---

## 13. Config File Support

The CLI should support project configs so users can repeat setups easily.

### Recommended Config Formats
- JSON
- YAML

### Config Usage Examples
- create from config,
- export current config,
- import a saved config,
- share a config file with teammates,
- and keep templates versioned.

### Important Rule
The config schema must be shared between the CLI and web app.

---

## 14. Custom Command Support

The CLI should support custom commands and custom stack recipes.

### What Custom Commands Mean
Users may define their own install sequence, init behavior, or stack mapping.

### Use Cases
- custom framework bootstrap,
- internal enterprise starter,
- team-specific stack,
- uncommon package setup,
- or experimental workflows.

### Custom Command Requirements
- user-defined aliases,
- user-defined install instructions,
- custom command templates,
- and custom validation rules.

### Safety Rule
Custom commands must still pass through a validation stage before execution.

---

## 15. Plugin / Extension Vision

The CLI should later support extensions or plugins.

### Plugin Capabilities
- add new templates,
- add custom validators,
- add new output formatters,
- add deployment helpers,
- add team-specific commands.

### Plugin Rule
Plugins must not be able to bypass security validation.

---

## 16. Publishing to npm

The CLI must be built as a proper npm package.

### Required Publishing Goals
- installable via npm,
- versioned releases,
- clear CLI binary entry,
- clean package metadata,
- and stable public usage.

### Recommended Package Structure
- a public package name,
- a bin entry for the CLI executable,
- a clean main/module export structure,
- and a versioned release flow.

### Publishing Steps
1. Build and test the CLI locally.
2. Verify the binary entry works.
3. Ensure the package includes only needed files.
4. Confirm the command can be run globally.
5. Publish a tagged release.
6. Verify installation from a clean environment.

### Packaging Rule
Do not include unnecessary dev files in the published package.

---

## 17. npm Package Design

### Package Must Include
- CLI executable,
- shared command engine,
- templates,
- schema definitions,
- output formatters,
- and essential docs.

### Package Must Not Include
- source-only internal experiments,
- temporary debug files,
- unused assets,
- or large unnecessary artifacts.

### Recommended npm Behavior
- semantic versioning,
- clear changelog,
- stable binary alias,
- and safe update guidance.

---

## 18. CLI Security Model

The CLI must be designed as a secure tool.

### Security Principles
- validate all user input,
- sanitize command output,
- avoid unsafe shell injection,
- confirm destructive actions,
- and never execute untrusted content blindly.

### Specific Safety Requirements
- never blindly run arbitrary code from templates,
- require explicit confirmation for destructive operations,
- isolate command generation from command execution,
- and verify path targets before file creation.

### Environment Safety
The CLI should respect the user’s local environment and never assume permissions or shell capabilities it does not have.

---

## 19. Shell Execution Rules

If the CLI is allowed to execute commands, it must do so carefully.

### Rules
- preview first,
- confirm before execution,
- run commands in the correct order,
- stop on errors when necessary,
- and print a recovery message when a step fails.

### Recovery Behavior
If a command fails, the CLI should show:

- what failed,
- why it may have failed,
- how to fix it,
- and whether the process can continue.

---

## 20. Testing Strategy

The CLI must be heavily tested.

### 20.1 Unit Tests
Test:

- command generation,
- compatibility rules,
- schema validation,
- package manager translation,
- and formatting logic.

### 20.2 Integration Tests
Test:

- interactive flows,
- template loading,
- config import/export,
- and command assembly.

### 20.3 CLI End-to-End Tests
Test:

- project creation,
- preview mode,
- verification mode,
- error handling,
- and npm install behavior.

### 20.4 Safety Tests
Test:

- invalid input rejection,
- unsafe command blocking,
- and file path constraints.

---

## 21. Documentation Strategy

The CLI should ship with strong documentation.

### Required Docs
- installation guide,
- quick start,
- command reference,
- config schema reference,
- template publishing guide,
- troubleshooting guide,
- and security notes.

### Documentation Rule
Docs should be concise, practical, and example-driven.

---

## 22. Suggested CLI Architecture

### Layer 1: Command Entry Layer
Handles command parsing and routing.

### Layer 2: Prompt Layer
Handles interactive questions and selections.

### Layer 3: Stack Engine
Shared core logic for templates, compatibility, and commands.

### Layer 4: Validation Layer
Ensures safety and correctness.

### Layer 5: Output Layer
Formats terminal output and logs.

### Layer 6: Execution Layer
Runs approved commands if permitted.

### Layer 7: Persistence Layer
Stores configs, templates, and local metadata if needed.

---

## 23. Recommended Internal File Structure for CLI

```text
cli/
├── src/
│   ├── commands/
│   │   ├── create.ts
│   │   ├── init.ts
│   │   ├── generate.ts
│   │   ├── preview.ts
│   │   ├── verify.ts
│   │   ├── doctor.ts
│   │   ├── template.ts
│   │   └── config.ts
│   ├── prompts/
│   ├── output/
│   ├── core/
│   │   ├── engine.ts
│   │   ├── resolver.ts
│   │   ├── compatibility.ts
│   │   ├── builder.ts
│   │   └── formatter.ts
│   ├── schemas/
│   ├── utils/
│   ├── security/
│   ├── templates/
│   ├── constants/
│   ├── index.ts
│   └── cli.ts
├── tests/
├── docs/
├── package.json
├── tsconfig.json
└── README.md
```

### File Structure Rule
Keep the structure modular but not fragmented. Do not create unnecessary nested folders unless they serve a clear purpose.

---

## 24. Shared Logic Rule

The CLI must share logic with the website.

That means:

- one template schema,
- one rule engine,
- one command builder,
- one compatibility source,
- one version registry,
- one output formatter.

This is the only way to keep the product consistent.

---

## 25. Release Workflow

### Development Release
Used for testing and internal QA.

### Beta Release
Used for limited user testing.

### Stable Release
Published to npm.

### Release Requirements
- changelog entry,
- version bump,
- test run,
- build verification,
- and install test from a clean environment.

---

## 26. Error Handling Design

### Good Error Style
Errors should be useful, calm, and actionable.

### Error Message Should Include
- what went wrong,
- where it went wrong,
- why it may have happened,
- and how to fix it.

### Error Behavior
Do not crash without explanation.

---

## 27. Logging and Diagnostics

The CLI should support structured logs.

### Log Types
- info,
- success,
- warning,
- error,
- debug.

### Diagnostic Mode
A special verbose mode can help advanced users debug template issues and command failures.

---

## 28. UX Tone Guidelines

The CLI should feel:

- calm,
- premium,
- precise,
- and developer-first.

It should avoid being noisy, playful, or cluttered.

---

## 29. Commands and Flags Design

### Recommended Flags
- `--template`
- `--config`
- `--yes`
- `--dry-run`
- `--interactive`
- `--package-manager`
- `--framework`
- `--db`
- `--auth`
- `--no-install`
- `--verbose`

### Flag Rule
Flags should map cleanly to the configuration schema.

---

## 30. Final Build Standards

Before public release, the CLI must pass these standards:

- correct command generation,
- correct config handling,
- safe execution,
- strong test coverage,
- good docs,
- npm publish readiness,
- and parity with the web product.

---

## 31. Final Product Definition

The StackForge CLI is a secure, premium, version-aware project bootstrap tool that generates compatible commands, validates stack selections, supports custom templates, and shares the same core logic as the website.

---

## 32. One-Line CLI Definition

**StackForge CLI is a premium, secure, npm-publishable terminal experience that guides developers through stack creation, command generation, template publishing, and verified setup using the same shared logic as the web app.**
