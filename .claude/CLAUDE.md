# CLAUDE.md

## Project Overview

This is **orbitant-os**, Orbitant's Claude Code plugin marketplace. It contains skills, agents, and commands organized by business vertical. The repo functions as a plugin marketplace that anyone on the team can install with:

```bash
/plugin marketplace add weorbitant/orbitant-os
/plugin install orbitant-marketing
```

**Website:** <https://weorbitant.github.io/orbitant-os>

## Repo Structure

```
orbitant-os/
├── .claude/
│   ├── CLAUDE.md                   <- this file (project instructions for Claude)
│   └── skills/                     <- internal skills (repo maintenance, not user-facing)
│       ├── release-notes/          <- drafts release notes from git history
│       └── skill-reviewer/         <- reviews SKILL.md files for quality
├── .claude-plugin/
│   └── marketplace.json            <- THE marketplace manifest (lists all plugins)
├── plugins/
│   ├── orbitant-marketing/         <- v1.14.0 — blog-post-review, blog-post-create, blog-post-translate, tone, yt-description, linkedin-post, image-creation, newsletter, x-thread, x-post
│   │   ├── .claude-plugin/
│   │   │   └── plugin.json
│   │   └── skills/
│   ├── orbitant-operations/        <- v1.0.0 — combined chief-of-staff + business: graceful-degradation, goal-alignment, voice-drafting, plus /challenge, /highlight, /opportunity, /todo, /query, /preflight, /report, /status, /today, /triage, /week, /prep, /crm
│   │   ├── .claude-plugin/
│   │   │   └── plugin.json
│   │   ├── skills/
│   │   ├── commands/
│   │   ├── agents/
│   │   │   ├── airtable-fetcher.md
│   │   │   ├── enrichment-agent.md
│   │   │   ├── factorial-fetcher.md
│   │   │   ├── hubspot-fetcher.md
│   │   │   ├── sherpa-fetcher.md
│   │   │   └── triage-agent.md
│   │   ├── crm/
│   │   ├── reports/
│   │   └── references/
│   ├── orbitant-engineering/       <- v0.3.0 — ai-readiness, git-hygiene, owasp-scan, 12-factor, debrief (+ /ground-control)
│   │   ├── .claude-plugin/
│   │   │   └── plugin.json
│   │   ├── commands/
│   │   └── skills/
│   └── orbitant-product/           <- v0.3.0 — problem-interrogator, discovery-retro, sync-deliverable (+ /discover, /score); store-agnostic core
│       ├── .claude-plugin/
│       │   └── plugin.json
│       ├── agents/                 <- brief-stress-test, brief-scorecard, deliverable-sync
│       ├── commands/
│       ├── hooks/                  <- the only plugin with hooks; tests live in test/orbitant-product/
│       ├── lib/                    <- deliverable-checks.cjs, the core checks (pure, runtime-neutral)
│       ├── references/             <- methodology
│       └── skills/                 <- sync-deliverable/references/ holds deliverables.md (the core contract) and stores/, one file per store
├── website/                        <- Astro + Starlight documentation site
│   ├── astro.config.mjs
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── content/
│   │   │   ├── docs/               <- Documentation pages (MDX)
│   │   │   ├── blog/               <- Manual blog posts (MDX)
│   │   │   └── generated/          <- Auto-generated JSON (plugins, skills, blog)
│   │   ├── pages/                  <- Dynamic pages (plugins, skills, blog)
│   │   ├── scripts/
│   │   │   ├── parse-plugins.ts    <- Build-time plugin parser
│   │   │   └── parse-blog.ts       <- Build-time blog parser (local + GitHub releases)
│   │   └── styles/
│   └── tsconfig.json
├── .github/
│   ├── assets/
│   ├── schemas/
│   └── workflows/
│       ├── validate.yml            <- CI pipeline
│       └── deploy-website.yml      <- Website deployment to GitHub Pages
├── scripts/
├── package.json
└── README.md
```

## Website

The documentation website is built with Astro + Starlight and deployed to GitHub Pages.

### Development

```bash
npm install                # Install all dependencies
npm run website:dev        # Start dev server at localhost:4321
npm run website:build      # Build static site
npm run website:preview    # Preview built site
```

### How It Works

1. **Plugin Parser** (`website/src/scripts/parse-plugins.ts`) reads `plugins/` at build time
2. **Blog Parser** (`website/src/scripts/parse-blog.ts`) reads local MDX posts + fetches GitHub releases
3. Generates JSON files in `website/src/content/generated/`
4. Dynamic pages (`src/pages/plugins/`, `src/pages/skills/`, `src/pages/blog/`) render from generated data
5. Static docs live in `src/content/docs/`

### Adding Pages

- **Docs**: Add `.mdx` files to `website/src/content/docs/` and update sidebar in `astro.config.mjs`
- **Blog posts**: Add `.mdx` files to `website/src/content/blog/` with frontmatter (see Blog System below)

### Blog System

Blog posts come from **two sources**:

1. **Manual posts** — MDX files in `website/src/content/blog/`
2. **Release posts** — Auto-generated from GitHub releases at build time

#### Manual Blog Posts

Create `website/src/content/blog/{date}-{slug}.mdx`:

```yaml
---
title: "Post Title"
description: "Short description"
date: "2026-03-03"
author: "Orbitant Team"
tags: announcement, guide
---

Content here...
```

#### Release Posts (Auto-generated)

When you create a GitHub release with tag `orbitant-{plugin}-v{X.Y.Z}`:
1. The blog parser fetches it at build time
2. Creates a blog post with tags: `release`, `{plugin-name}`
3. Appears on `/blog/` with the "release" tag filter

#### Creating Releases

1. Use the `release-notes` internal skill to draft notes
2. Create git tag: `git tag orbitant-{plugin}-v{X.Y.Z} {commit}`
3. Push tag: `git push origin orbitant-{plugin}-v{X.Y.Z}`
4. Create GitHub release: `gh release create orbitant-{plugin}-v{X.Y.Z} --title "..." --notes "..."`
5. On next website build, release appears as blog post
6. **Manual step (org admin only)**: upload the plugin zip to <https://claude.ai/admin-settings/plugins> to propagate the new version internally.

#### Publishing the npm packages

Each vertical is also published as a public npm package under `@orbitant` on npmjs.com (see `.github/workflows/publish-packages.yml`).

- **Naming:** git tags and plugin folders keep the `orbitant-` prefix; the published package drops it and becomes a brain — `orbitant-marketing` -> `@orbitant/brain-marketing`, and the meta `orbitant-os` -> `@orbitant/brain`. The rule lives in `npmName()` in `scripts/lib/npm-packages.config.ts`.
- Pushing a release tag `orbitant-{vertical}-v{X.Y.Z}` also triggers the npm publish for that vertical.
- The meta-package `@orbitant/brain` carries its own version in `scripts/lib/meta-package.json` — bump it there and tag `orbitant-os-v{X.Y.Z}`.
- **Publish order:** publish every vertical package before the meta. The meta pins them at exact versions, and its publish step refuses to run until they exist in the registry.
- To publish an already-tagged version (e.g. a backfill, since the tag exists from a prior marketplace release), run the workflow manually — no new tag needed: `gh workflow run publish-packages.yml -f tag=orbitant-{vertical}-v{X.Y.Z}` (builds from `main`).
- **Auth is trusted publishing (OIDC), not a token.** There is no npm credential in the repo: the workflow exchanges its GitHub OIDC token, which is why it declares `id-token: write`.
- **Bootstrapping a package that has never been published:** npmjs only lets you configure a trusted publisher for a package that already exists, so version one goes out by hand. Log in with `npm login` (2FA prompts as usual) and run the same script CI runs, which builds, checks the tag against the built version and applies the meta preflight:

  ```bash
  node --import tsx scripts/publish-package.ts orbitant-{vertical}-v{X.Y.Z}
  ```

  Then, on npmjs, register `weorbitant/orbitant-os` and the `publish-packages.yml` workflow as the package's trusted publisher. From that point on the tag push publishes it. A package without that configuration fails in CI, so do this once per package.

#### Tag Filtering

Blog supports filtering by tags via URL: `/blog/?tag=release`

### Deployment

Automatic via `.github/workflows/deploy-website.yml`:
- Triggers on push to `main` when `website/**`, `plugins/**`, or `marketplace.json` changes
- Builds and deploys to GitHub Pages at `weorbitant.github.io/orbitant-os`

## Plugin Structure

Each plugin follows this structure:

```
plugins/orbitant-{vertical}/
├── .claude-plugin/
│   └── plugin.json                 <- plugin metadata + version
├── skills/
│   └── {skill-name}/
│       ├── SKILL.md                <- required (frontmatter + instructions)
│       ├── README.md               <- optional (human docs)
│       ├── scripts/                <- optional (executable code)
│       ├── references/             <- optional (docs loaded on demand)
│       └── assets/                 <- optional (templates, fonts, images)
├── agents/
│   └── {agent-name}.md             <- specialized sub-agents
└── commands/
    └── {command-name}.md           <- slash commands (/orbitant-{vertical}:{name})
```

## Conventions — Follow These Strictly

### Naming
- **Skill names** in SKILL.md frontmatter MUST be prefixed: `orbitant-{short-name}` (e.g., `orbitant-blog-post-review`). This avoids collisions with community skills.
- **Skill folders**: kebab-case (e.g., `blog-post-review/`)
- **Agent files**: kebab-case `.md` (e.g., `content-strategist.md`)
- **Command files**: kebab-case `.md` (e.g., `generate-copy.md`)
- **Plugin folders**: `orbitant-{vertical}` (e.g., `orbitant-marketing`)

### SKILL.md Frontmatter (required fields)
```yaml
---
name: orbitant-{short-name}          # ALWAYS prefix with orbitant-
description: |                        # Be specific AND pushy — Claude undertriggers otherwise
  What the skill does. When to activate it.
  Include trigger phrases, edge cases, and "even if they don't
  explicitly mention X" clauses.
version: "1.0.0"
license: MIT
metadata:
  author: orbitant
  tags: comma, separated, tags
---
```

### Writing Good Skills
- Keep SKILL.md under 500 lines. If longer, move details to `references/` files.
- Write for another Claude instance — include non-obvious procedural knowledge.
- The `description` field is the PRIMARY triggering mechanism. Make it comprehensive.
- Use `disable-model-invocation: true` in frontmatter for dangerous/manual-only skills.
- The reference implementation is `plugins/orbitant-marketing/skills/blog-post-review/SKILL.md` — use it as a template for quality and structure.

### When Adding a New Skill
1. Create folder: `plugins/orbitant-{vertical}/skills/{skill-name}/`
2. Write `SKILL.md` with proper frontmatter (see above)
3. Optionally add `README.md`, `scripts/`, `references/`, `assets/`
4. Bump the **MINOR** version in `plugins/orbitant-{vertical}/.claude-plugin/plugin.json` — this file is the single source of truth for the version, and `semver-check.yml` requires a MINOR bump for a new skill
5. Set the **same** version on that plugin's entry in `.claude-plugin/marketplace.json`. That file lists plugins only — it has no `skills` array, so there is no skill path to add — and `scripts/validate-versions.cjs` fails CI if the two versions differ
6. Bump the version in `scripts/lib/meta-package.json` so `@orbitant/brain` ships the new skill. The meta's exact pin on the vertical is recalculated from `plugin.json` at build time, but the meta's own version is manual. Bump it in the same PR even when you are not releasing the meta yet
7. Add the skill to the plugin's row in the `README.md` table and in the Current State table below
8. Open a PR

Nothing to do for the npm package version: `build-npm-packages.ts` derives `@orbitant/brain-{vertical}` from `plugin.json`.

### When Adding a New Vertical
1. Create `plugins/orbitant-{vertical}/` with full structure (`.claude-plugin/plugin.json`, `skills/`, `agents/`, `commands/`)
2. Add the plugin entry to `.claude-plugin/marketplace.json`
3. Update `README.md` table
4. Add the vertical to the literal lists in `test/build-npm-packages.test.ts` (`VERTICALS`, `PACKAGES`) and `test/parse-plugin.test.ts`; they are literals on purpose, so `npm test` fails until you do
5. Create a GitHub release when publishing

### Writing Agents
```yaml
---
name: agent-name
description: What this agent specializes in
tools: Bash, Read, Write    # restrict tools for safety
---
```

`tools` is the key Claude Code honours for sub-agents. Older agents use `allowed-tools`; the plugin parser reads either, so both reach the website and the npm manifest.

### Writing Commands
```yaml
---
name: command-name
description: What this command does when invoked via /orbitant-{vertical}:command-name
---
```

### Versioning
- Semantic versioning (MAJOR.MINOR.PATCH)
- Bump version in `plugins/orbitant-{vertical}/.claude-plugin/plugin.json`
- Update `marketplace.json` version for the corresponding plugin entry
- Create a GitHub release with release notes
- Git tags follow format: `orbitant-{vertical}-v{X.Y.Z}`

## Current State

| Plugin | Version | Status | Skills | Commands |
|--------|---------|--------|--------|----------|
| orbitant-marketing | 1.14.0 | Active | `orbitant-blog-post-review`, `orbitant-blog-post-create`, `orbitant-blog-post-translate`, `orbitant-tone`, `orbitant-yt-description`, `orbitant-linkedin-post`, `orbitant-image-creation`, `orbitant-newsletter`, `orbitant-x-thread`, `orbitant-x-post` | — |
| orbitant-operations | 1.0.0 | Active | `orbitant-graceful-degradation`, `orbitant-goal-alignment`, `orbitant-voice-drafting` | `/preflight`, `/status`, `/today`, `/triage`, `/week`, `/prep`, `/crm`, `/challenge`, `/highlight`, `/opportunity`, `/todo`, `/query`, `/report` |
| orbitant-engineering | 0.3.0 | Active | `orbitant-ai-readiness`, `orbitant-git-hygiene`, `orbitant-owasp-scan`, `orbitant-12-factor`, `orbitant-debrief` | `/ground-control` |
| orbitant-product | 0.3.0 | Active | `orbitant-problem-interrogator`, `orbitant-discovery-retro`, `orbitant-sync-deliverable` | `/discover`, `/score` |

## Scripts

```bash
# Validation
npm run check              # Run lint + validate (same as CI)
npm run lint               # Markdown linting
npm run validate           # Schema validations
npm run check:upstream     # Check forked skills for upstream changes

# Website
npm run website:dev        # Dev server
npm run website:build      # Build static site
npm run website:preview    # Preview build
```

## Language

The team works in Spanish and English. Code comments, commit messages, and technical docs are in English. Skills that interact with users should respect the language of the input.

## Do NOT

- Do NOT create skills without the `orbitant-` prefix in the name.
- Do NOT put skills directly in the repo root — they MUST live inside a plugin under `plugins/`.
- Do NOT exceed 500 lines in a single SKILL.md without using progressive disclosure (`references/`).
- Do NOT forget to update `marketplace.json` when adding or modifying skills.
- Do NOT manually edit files in `website/src/content/generated/` — they are auto-generated.
