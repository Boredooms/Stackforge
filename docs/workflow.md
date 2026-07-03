# StackForge Workflow Document

## 1. Purpose of This Document

This document defines the full end-to-end workflow of StackForge, from first landing on the website to generating commands, validating stack compatibility, exporting setup files, and syncing the same logic with the custom CLI.

The goal is to ensure that the website, the AI recommendation layer, the command generator, the template registry, and the CLI all work as one unified system.

This workflow must be structured so that:

- the user always knows what step comes next,
- the generated setup never becomes confusing,
- the commands remain consistent across web and CLI,
- the output is deployment-ready,
- and the system does not break when new templates or tools are added.

---

## 2. Workflow Philosophy

StackForge should follow a simple rule:

> **Every user action must move the project one step closer to a fully buildable setup.**

That means the workflow should never feel like random option picking. It should feel like a guided architecture builder.

The workflow must be:

- **progressive** — each step unlocks the next,
- **predictable** — users should always understand where they are,
- **adaptive** — recommendations should change based on earlier choices,
- **safe** — invalid stack combinations must be blocked or warned,
- **portable** — web and CLI must produce the same final result,
- **version-aware** — commands and templates must reflect current supported versions.

---

## 3. End-to-End System Flow

The full StackForge flow should look like this:

### Stage 1: Entry
The user opens the website or launches the CLI.

### Stage 2: Project Intent Capture
The system asks what the user wants to build.

### Stage 3: Stack Discovery
The system suggests or allows selection of framework, language, database, auth, styling, and supporting tools.

### Stage 4: Compatibility Validation
The system checks whether all selected components are valid together.

### Stage 5: Command Construction
The system creates optimized install and initialization commands.

### Stage 6: Setup Packaging
The system generates extra assets such as README sections, env templates, config files, and folder suggestions.

### Stage 7: Export / Copy / Download
The user copies commands, downloads setup files, or sends them to the CLI.

### Stage 8: Project Creation
The CLI or shell script creates the project locally.

### Stage 9: Verification
The system checks whether the setup was completed correctly.

### Stage 10: Update and Tracking
The stack recipe is saved, tracked, and can later be updated with new versions.

---

## 4. Website Workflow

The website is the primary visual experience. It must feel premium, smooth, and highly guided.

### 4.1 Landing Page
The landing page introduces the product and immediately explains its value.

Essential elements:

- strong headline,
- short subheading,
- primary CTA,
- live command preview,
- visual stack card section,
- and subtle motion effects.

The landing page should push users into the generator quickly.

### 4.2 Start Session
When the user clicks the main CTA, a new generation session begins.

The session stores:

- project type,
- user choices,
- recommendation state,
- validation results,
- and output history.

### 4.3 Project Type Selection
The first interactive step asks:

- What are you building?

Examples:

- Web App
- SaaS
- AI App
- Dashboard
- Blog
- Portfolio
- Ecommerce
- API
- Web3 App
- Chrome Extension
- Mobile App

This step determines the default stack path.

### 4.4 Stack Recommendation Step
The system uses the selected project type to recommend a starter stack.

The user may either:

- accept the suggested stack,
- modify the stack manually,
- or switch to advanced mode.

This recommendation should be visible in a clear stack summary panel.

### 4.5 Guided Selection Steps
The user then chooses the stack layer by layer.

Typical sequence:

1. Framework
2. Language
3. Package Manager
4. Styling
5. UI Library
6. Database
7. ORM / Data Layer
8. Authentication
9. State Management
10. Forms
11. Validation
12. Backend Tools
13. AI Tools
14. Payments
15. Deployment
16. Extras

Each step should be presented as a selectable card grid with hover states, keyboard navigation, and a visible progress bar.

### 4.6 Live Stack Preview
As selections change, the right side panel should update in real time.

It should show:

- the selected tools,
- the command pipeline,
- compatibility notes,
- estimated project type fit,
- and the final output structure.

### 4.7 Validation Feedback
If the user selects a bad combination, the interface should not fail silently.

It should show one of these states:

- valid,
- recommended,
- optional,
- incompatible,
- deprecated,
- version mismatch.

### 4.8 Generate Output
When the stack is finalized, the user clicks Generate.

The website then produces:

- shell commands,
- install order,
- setup instructions,
- folder structure,
- env example,
- config checklist,
- and a deploy-ready summary.

### 4.9 Export Actions
The user can then:

- copy the entire command block,
- copy a single step,
- download a `.sh` file,
- download a `README.md`,
- export JSON config,
- or send the result to the CLI.

---

## 5. Website Interface Structure

The interface should be split into three major regions.

### 5.1 Top Navigation
Contains:

- logo,
- search,
- templates,
- docs,
- account,
- theme toggle,
- version indicator.

### 5.2 Main Generator Area
Contains:

- the step-by-step wizard,
- cards,
- filters,
- search,
- AI recommendations,
- and command preview.

### 5.3 Side Output Panel
Contains:

- current stack summary,
- generated commands,
- warnings,
- compatibility status,
- and download/copy controls.

This panel should remain visible while the user progresses.

---

## 6. AI Recommendation Workflow

The AI layer must not be the source of truth. It should be a helper on top of the rules engine.

### 6.1 User Intent Input
The user can describe the project in plain language.

Example:

> I want to build a SaaS dashboard with login, payments, and a database.

### 6.2 Intent Parsing
The system extracts:

- project category,
- probable framework,
- likely database,
- authentication need,
- deployment need,
- and optional tools.

### 6.3 Stack Suggestion
The AI suggests a stack recipe.

### 6.4 Rules Check
The rules engine verifies the AI suggestion.

### 6.5 Safe Finalization
Only validated recommendations are shown as final output.

If the AI suggests something invalid, the rules engine corrects it before generation.

---

## 7. Compatibility Workflow

Compatibility is one of the most important layers.

The system should validate the stack in this order:

### 7.1 Framework Compatibility
Check whether the selected framework supports the chosen UI library, auth, and server tools.

### 7.2 Language Compatibility
Check whether all selected tools support TypeScript or JavaScript as selected.

### 7.3 Package Manager Compatibility
Convert commands based on npm, pnpm, bun, or yarn.

### 7.4 Database Compatibility
Check whether the database works with the ORM and backend flow.

### 7.5 Auth Compatibility
Check whether auth provider matches the backend architecture.

### 7.6 Deployment Compatibility
Make sure deployment target supports the selected stack.

### 7.7 Version Compatibility
Check whether selected libraries support the specified versions.

### 7.8 Deprecation Check
Flag tools or commands that are outdated.

If something is wrong, the system must show a correction suggestion rather than breaking the flow.

---

## 8. Command Generation Workflow

Command generation should be deterministic and structured.

### 8.1 Input Normalization
All selected values are converted into normalized internal records.

### 8.2 Template Matching
The engine checks whether a known template already matches the stack.

### 8.3 Command Assembly
The command builder creates ordered install and init commands.

### 8.4 Package Manager Translation
The builder rewrites commands for the chosen package manager.

### 8.5 Output Formatting
The output is formatted into readable blocks.

### 8.6 Safety Review
The final command output is checked for syntax errors and missing dependencies.

### 8.7 Final Publish
The generated result becomes available for copy, export, or CLI sync.

---

## 9. Web to CLI Sync Workflow

The website and CLI must share the same stack engine.

This is critical.

The web flow should never generate something the CLI cannot reproduce.

### 9.1 Shared Core Engine
Both interfaces must call the same core logic for:

- stack resolution,
- command generation,
- compatibility checks,
- version handling,
- template selection.

### 9.2 Session Export
The website should generate a session payload that the CLI can read.

### 9.3 CLI Import
The CLI should accept a saved stack config and reproduce the same project setup.

### 9.4 Bidirectional Tracking
A project created on the CLI should be optionally linked back to the same template and recipe on the website.

---

## 10. CLI Workflow

The CLI should feel polished, simple, and reliable.

### 10.1 CLI Start
User runs a command such as:

```bash
stackforge create my-app
```

### 10.2 Interactive Mode
If no config is provided, the CLI asks step-by-step questions.

Example prompts:

- What are you building?
- Which framework do you want?
- TypeScript or JavaScript?
- Which package manager?
- Which database?
- Which auth provider?
- Do you want deployment config?
- Do you want extras like linting and tests?

### 10.3 Preset Mode
The user can skip interaction by selecting a template directly.

Example:

```bash
stackforge create my-saas --template saas-next-supabase
```

### 10.4 Non-Interactive Mode
The CLI should also support direct flags and configuration files.

Example:

```bash
stackforge create my-app --framework nextjs --db supabase --auth better-auth --ts
```

### 10.5 Preview Mode
Before creating anything, the CLI should show:

- selected stack,
- command plan,
- files to create,
- and warnings if any.

### 10.6 Execute Mode
After confirmation, the CLI runs the setup.

### 10.7 Verify Mode
The CLI checks whether the commands executed correctly.

### 10.8 Finish Summary
The CLI prints a final success summary and next steps.

---

## 11. CLI Interface Design

The CLI should be human-readable and visually clean.

### 11.1 Input Prompts
Use simple, well-spaced questions with clear choices.

### 11.2 Progress Indicator
Show which step the user is on.

### 11.3 Colorful Status Labels
Use labels such as:

- selected,
- recommended,
- optional,
- warning,
- incompatible,
- complete.

### 11.4 Output Sections
The CLI should separate output into blocks:

- Project Summary
- Stack Summary
- Commands
- Config Files
- Environment Variables
- Post-Setup Notes

### 11.5 Command Preview Style
The generated commands should be displayed in a terminal-like, neatly grouped format.

---

## 12. Custom Command Workflow

Users should be able to define their own stack commands.

This is important for advanced developers and community templates.

### 12.1 Custom Stack Input
The user can define a custom template name.

### 12.2 Custom Tool Mapping
Each tool can be mapped to a custom install/init command.

### 12.3 Custom Validation Rules
Users can attach their own compatibility notes and constraints.

### 12.4 Custom Export Logic
The system can output the custom template as:

- CLI recipe,
- JSON config,
- markdown doc,
- or shareable template link.

### 12.5 Custom Registry Publishing
Advanced users can publish the command pattern into a shared registry.

---

## 13. Template Workflow

Templates are reusable stack blueprints.

### 13.1 Template Creation
A user creates a stack recipe with chosen tools and rules.

### 13.2 Template Testing
The template should be tested by the validation engine.

### 13.3 Template Save
The recipe is stored in the database.

### 13.4 Template Use
The recipe can be loaded on the web or CLI.

### 13.5 Template Versioning
Every template should have a version.

### 13.6 Template Update
When tool versions change, templates can be updated and reverified.

---

## 14. Tracking Workflow

The platform should track changes to keep the ecosystem clean.

### 14.1 Command Tracking
Track which command was generated for which version and package manager.

### 14.2 Template Tracking
Track template usage, popularity, and verification status.

### 14.3 Compatibility Tracking
Track which combinations are currently supported.

### 14.4 Update Tracking
Track when a framework or CLI has changed.

### 14.5 User Session Tracking
Track saved sessions so users can return later.

---

## 15. Web and CLI Safety Rules

The workflow must prevent broken outputs.

### Rule 1: No Invalid Final Output
A broken stack should never be emitted as final output.

### Rule 2: Warnings Before Execution
Warnings should appear before project creation begins.

### Rule 3: Compatibility First
Validation should happen before command execution.

### Rule 4: Shared Engine
Web and CLI must use identical rules.

### Rule 5: Version Awareness
Commands must always be tied to a tracked version.

### Rule 6: Recovery Paths
If one tool is unsupported, the system should suggest a replacement.

### Rule 7: User Confirmation
High-impact actions should require explicit confirmation.

---

## 16. Recommended System Architecture for Workflow Stability

### 16.1 Frontend Layer
Handles:

- wizard flow,
- motion UI,
- command preview,
- template browsing,
- and export actions.

### 16.2 Core Stack Engine
Handles:

- stack normalization,
- recommendation,
- compatibility,
- command generation,
- template resolution.

### 16.3 Rules Layer
Handles:

- validation,
- version checks,
- dependency order,
- safety checks.

### 16.4 Storage Layer
Handles:

- saved templates,
- user sessions,
- command history,
- and update records.

### 16.5 CLI Layer
Handles:

- terminal interaction,
- prompt flow,
- project creation,
- and verification.

All layers should use the same source of truth.

---

## 17. Workflow for First-Time Users

A first-time user should experience the product in this order:

1. Open website.
2. Read headline.
3. Click Generate.
4. Choose project type.
5. Accept or modify recommendation.
6. Review stack summary.
7. Generate command.
8. Copy or download setup.
9. Optionally open CLI.
10. Create the project.
11. Finish with a verified setup.

This path should be smooth and nearly frictionless.

---

## 18. Workflow for Power Users

A power user should be able to skip most of the visuals and go directly to the important parts.

They may:

- search templates,
- load a preset,
- edit command flags,
- export a config,
- use the CLI directly,
- and create the project instantly.

The system should support both beginner-friendly and advanced workflows.

---

## 19. Error Handling Workflow

If something goes wrong, the product should recover gracefully.

### 19.1 Missing Selection
Prompt the user to complete the required step.

### 19.2 Incompatible Selection
Show the issue and recommend alternatives.

### 19.3 Deprecated Command
Replace it with the current valid command.

### 19.4 CLI Failure
Provide the failed step and recovery suggestion.

### 19.5 Template Not Found
Offer similar templates or build from scratch.

---

## 20. Final Workflow Goal

The final workflow goal is to make StackForge feel like a single, reliable system that can:

- understand the project,
- recommend the right stack,
- generate current commands,
- validate the setup,
- export helpful files,
- and create the project from the web or CLI without confusion.

The workflow should be so clear that the user never feels lost.

---

## 21. One-Line Workflow Definition

**StackForge converts a project idea into a validated stack, generates the correct setup commands, exports the full setup bundle, and keeps the same logic perfectly synchronized across web and CLI.**

