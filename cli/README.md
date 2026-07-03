# @boredooms/stackforge-cli

Generate complete, compatibility-checked dev stack setup commands — right from your terminal.

StackForge CLI shares the exact same stack-resolution engine, compatibility rules, and command
generator as the [StackForge web app](https://github.com/Boredooms/Stackforge). Whatever works
in the browser works here, with zero drift between the two.

## Install

```bash
npm install -g @boredooms/stackforge-cli
```

Or run it without installing:

```bash
npx @boredooms/stackforge-cli create my-app
```

## Quick start

```bash
stackforge create my-app
```

This launches an interactive wizard that walks you through:

1. Project category (SaaS, AI app, dashboard, blog, API, etc.)
2. Core framework (Next.js, Astro, SvelteKit, Hono, and more)
3. Language, package manager, styling system
4. UI library, database, ORM, authentication provider
5. Deployment target
6. Optional dev tools (ESLint, Prettier, Vitest, Playwright, Husky, etc.)

Every selection is checked against a compatibility matrix before commands are generated, so you
never get a setup that's broken out of the box (e.g. shadcn/ui + SvelteKit, or an ORM with no
database selected).

## Commands

### `stackforge create [project-name]`

Runs the interactive stack wizard and prints the generated setup commands.

```bash
stackforge create my-app
stackforge create my-app --pm pnpm
stackforge create my-app --template saas-next-supabase
```

| Option | Description | Default |
|---|---|---|
| `[project-name]` | Project directory name | `my-app` |
| `-t, --template <id>` | Start from a built-in template (e.g. `saas-next-supabase`) | — |
| `--pm <manager>` | Package manager: `npm` \| `pnpm` \| `bun` \| `yarn` | `npm` |
| `--no-confirm` | Skip the confirmation prompt before showing commands | — |
| `--dry-run` | Preview commands only, marks output as a preview | — |

> **Note:** StackForge never executes commands on your machine. It only generates and prints
> them — you review and run them yourself. This is intentional: no surprise installs, no
> silent file writes.

### `stackforge preview <config-file>`

Loads a previously exported `stack-config.json` (from the web app or a saved CLI session) and
prints the commands it resolves to, without running the interactive wizard.

```bash
stackforge preview ./stack-config.json
```

Useful for:
- Re-generating setup commands for a saved team stack
- Reviewing a config before sharing it with teammates
- CI checks that verify a config still resolves cleanly

### `stackforge doctor`

Checks your local environment for the tooling StackForge-generated commands expect.

```bash
stackforge doctor
```

```
StackForge Doctor

  ✓  Node.js      v20.11.0
  ✓  npm          10.2.4
  ✓  git          git version 2.43.0
  ✓  pnpm         8.15.1
  –  bun          not installed
  ✓  yarn         1.22.21

  All required tools found. You are ready to use StackForge.
```

Required tools (`node`, `npm`, `git`) will exit with a non-zero code if missing. Optional
package managers (`pnpm`, `bun`, `yarn`) are reported but won't block you.

### Global options

| Option | Description |
|---|---|
| `-V, --version` | Print the installed CLI version |
| `-h, --help` | Show help for the CLI or a specific command |

## Example session

```
$ stackforge create my-saas

┌  STACKFORGE
│  Generate your perfect dev stack
│
◆  What are you building?
│  ● SaaS App
│  ○ AI App
│  ○ Dashboard
│  ...
│
◆  Choose a framework:
│  ● Next.js
│  ...
│
◇  Stack resolved successfully

  ▶ Create Project
  ┌───────────────────────────────────────────────────────────
  │ $ npm create next-app@latest my-saas --typescript --tailwind --eslint --app
  │ $ cd my-saas
  └───────────────────────────────────────────────────────────

  ▶ Install Database
  ┌───────────────────────────────────────────────────────────
  │ $ npm install @supabase/supabase-js
  └───────────────────────────────────────────────────────────

  ✓  All compatibility checks passed
```

## Why generate instead of execute?

StackForge deliberately separates **generation** from **execution**. The CLI resolves your
stack, validates compatibility, and prints exact commands — but it's you who runs them. This
keeps the tool auditable and safe to use in any environment, including CI, shared machines, or
codebases you don't fully control yet.

## Compatible stacks

StackForge supports and validates combinations across:

- **Frameworks:** Next.js, Astro, SvelteKit, Remix, Nuxt, Hono, Express, NestJS, Fastify, React + Vite
- **Databases:** Supabase, Convex, PostgreSQL, Neon, Turso, MongoDB, Firebase, MySQL
- **ORMs:** Prisma, Drizzle, Mongoose, Kysely
- **Auth:** Better Auth, Clerk, Auth.js, Supabase Auth, Firebase Auth, Auth0
- **UI libraries:** shadcn/ui, Radix UI, NextUI, Mantine, Chakra UI, Ant Design
- **Deployment:** Vercel, Netlify, Cloudflare, Railway, Fly.io, Render
- **Package managers:** npm, pnpm, bun, yarn

Incompatible combinations (e.g. shadcn/ui with a non-React framework, or an ORM with no
database) are flagged before any commands are generated.

## Related

- [StackForge web app](https://github.com/Boredooms/Stackforge/tree/main/website) — the same
  engine, in your browser, with a live architecture preview and template gallery.
- [`@stackforge/core`](https://github.com/Boredooms/Stackforge/tree/main/packages/core) — the
  shared schemas, compatibility rules, and command engine both surfaces run on.

## License

MIT
