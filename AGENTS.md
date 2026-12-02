# AGENTS.md

Guidelines for AI coding agents working in this repository.

## Project Overview

This is a **static personal portfolio website** for Vuong Hoang Thu Truc,
deployed on **Vercel** at `trucvuong.site`.

The site was originally built in **Framer**. On 2026-12-01 every page was
snapshotted from the live site into plain static HTML, and the Framer runtime
was removed. **Framer is no longer the source of truth** — edit the HTML files
in this repo directly. Re-exporting from Framer would overwrite all edits made
here.

### Repository Structure

```
/
├── AGENTS.md                          # This file
├── vercel.json                        # cleanUrls: /about -> about.html
├── index.html                         # Home
├── about.html                         # About
├── projects.html                      # Projects list
├── project-sendo.html                 # Sendo Farm Redesign
├── sendo-farm-usability-testing.html  # Sendo Farm Usability Testing
├── project-hrm.html                   # Humble (HRM)
├── project-driven.html                # Fleet Management
├── project-notary.html                # Notary website (custom-built page, see below)
├── project-sapo.html                  # Sapo order-flow audit (custom-built page)
└── assets/
    ├── img/                           # Images (all srcset sizes)
    ├── fonts/                         # Self-hosted Framer fonts
    └── CV-Vuong-Hoang-Thu-Truc.pdf    # Resume (opened by "View Resume")
```

### How each page is built

- Each page contains **three copies of its content**, one per breakpoint:
  `<div class="snap snap-desktop">` (>= 1200px), `snap-tablet`
  (810–1199px) and `snap-mobile` (< 810px). CSS in the
  "Custom: Breakpoint Switch" block shows only one at a time.
- **A text change must be made in all three copies** (usually 3
  occurrences per page; search the file and confirm the count).
- Framer layer names are kept in `data-framer-name` attributes. They are not
  visible, but keep them in sync when you rewrite copy so the source stays
  clean.
- Google Fonts are still loaded from `fonts.gstatic.com`; everything else is
  local.
- **Heading font is "General Sans Variable"** (self-hosted:
  `assets/fonts/GeneralSans-Variable.woff2` + `-VariableItalic.woff2`,
  weight axis 200–700). Its `@font-face` sits right before the existing
  "General Sans" rules in each page. Headings reference it where they were
  declared (Framer text-style presets, inline `--framer-font-family`, custom
  CSS) — it replaced Fraunces and DM Serif Display. The old Fraunces /
  DM Serif `@font-face` rules are unused and never downloaded.

### Custom scripts

- `index.html` — "Custom: Resume Button": makes "View Resume" open the PDF.
- `index.html` — "Custom: Experience Dates": widens the desktop date column
  (176px) so each date range stays on two lines.
- `index.html` — "Custom: Skills" + "Custom: Skills Section": the Skills &
  Tools section (same HTML in all three breakpoints): four groups in a 2 x 2
  grid, each with its own accent color (`.home-skills-group--*`).
- `index.html` — "Custom: Home Cards" + "Custom: Home Cards Grid": four
  featured cases on Home (Fleet, HRM, Sapo, Notary), cloned from the original
  card and laid out 2 x 2 on desktop and tablet.
- `index.html` — "Custom: Home Order": CSS `order` puts the Home sections
  in this order: Hero, Projects, Experience, Skills, Education, Contact.
  Education was moved out of the hero block into its own
  `<section class="home-edu">` ("Custom: Education Section"). The footer's
  wrapper is `display: contents`, so its child needs the `order` too.
- `index.html` — "Custom: Compact Experience": tighter Experience rows and
  smaller dates (a short timeline).
- `about.html` — "Custom: About Fit": removes the fixed height of the
  "What shaped me" block so its text is never clipped.
- Every page — "Custom: Mobile Menu": a `<template>` holding the open
  mobile menu, swapped in when the hamburger is tapped.
- Case pages (`project-hrm`, `project-driven`, `project-sendo`) —
  "Custom: Case Outcome": styles for the "My role" line (`.case-role`) and the
  "Outcome & Reflection" section (`.case-outcome`). On `project-sendo` the
  desktop section has `style="order: 2"` because Framer orders that column
  with CSS `order`.
- `project-notary.html` — not a Framer snapshot. It reuses the
  project-driven shell (sidebar, menu, footer) and replaces the "About"
  content block in all three breakpoints with one hand-written
  `<article class="nc">`, styled by "Custom: Notary Case" (responsive CSS).
  Images live in `assets/img/notary/`. Its card on `projects.html` is marked
  `<!-- Custom: Notary Card -->`.
- `project-sapo.html` — built the same way, from the same shared case styles
  ("Custom: Case Page Styles") plus a blue theme ("Custom: Sapo Case",
  `.nc--sapo`). Images in `assets/img/sapo/`; Sapo admin screenshots have
  customer details blurred, concept mockups are rendered from HTML. Card on
  `projects.html` is marked `<!-- Custom: Sapo Card -->`.
- `drafts/` holds unpublished writing; `.vercelignore` keeps it (and
  `.claude/`, `AGENTS.md`) out of deployments.
- Every page — "Custom: Language Switch": loads `assets/i18n.js`, which adds
  the EN | VI switch (bottom of the menu bar, below the divider, in the
  "Social Media" slot: sticky sidebar on desktop/tablet, hamburger menu on
  mobile; stacked EN-over-VI in the narrow tablet sidebar) and swaps English
  text for Vietnamese. Translations live in the `TEXT` / `BLOCK` objects at
  the top of that file, keyed by the exact English text (extra spaces
  ignored); untranslated text stays English. Scope: Home, About, Projects in
  full; each case's opening and Outcome. Choice is saved in localStorage;
  `?lang=vi` forces Vietnamese (useful for sharing). General Sans has no
  Vietnamese glyphs, so in VI those elements switch to Be Vietnam Pro
  (Google Fonts, loaded only when VI is chosen). **When you change English
  copy, update the matching key in `i18n.js` or that string stops
  translating.**
- LinkedIn is the 4th item of every menu ("Custom: LinkedIn in menu", moved
  from the bottom "Social Media" slot in all breakpoints and the mobile-menu
  template).
- Sticky sidebar: `html, body` use `overflow-x: clip` (not `hidden`).
  `hidden` turns body into a scroll container and the sidebar's
  `position: sticky` stops working.
- Case heroes all follow the HRM pattern: a square, full-width color band
  behind the title, with the white content card inset below it.
  - `project-sendo`: the band (`.framer-2zjxt4`) is a solid
    `rgb(93, 6, 6)` instead of the original SVG, which kept its aspect ratio
    and did not fill. The title container (`.framer-11xznl-container`) is
    `height: auto` so long titles are not clipped at 1200–1439px.
  - `project-hrm`: its Framer `@media (min-width: 1440px)` rules start at
    1200px, because the 1200–1439 layout was broken.
  - `project-notary` / `project-sapo`: `.nc-hero` uses negative margins
    to reach both edges of the content column.
  - The page-wide `max-width: 100%` rule on `Main`'s children skips
    `[aria-hidden="true"]`, so decorative bands may extend past the column.
- Framer's hover animations were not carried over.

## Build / Lint / Test Commands

**There are none.** This project has:

- No package manager (no `package.json`, no `node_modules/`)
- No build tool (no Vite, Webpack, Rollup, etc.)
- No linter (no ESLint, Stylelint, etc.)
- No formatter (no Prettier, etc.)
- No test framework (no Jest, Vitest, Playwright, etc.)
- No CI/CD workflow files

### Deployment

Deployed on **Vercel** (`vercel.json`, `.vercel/` is git-ignored). The
resume PDF was previously only on Vercel, not in git; it now lives in
`assets/`.

### Local Preview

Use a server that supports clean URLs (links are `./about`, not
`./about.html`):

```sh
npx serve .
```

Then visit `http://localhost:8000`.

## Editing Rules

- Use targeted search-and-replace; pages are large single-line HTML.
- Mark custom additions with `<!-- Custom: Name Start/End -->` comments and
  use kebab-case class names (not `framer-*`).
- Custom JS goes at the end of `<body>`, wrapped in `try/catch`.
- Do not commit files over a few MB; images live in `assets/img/`.

## No External Configuration

There are no:

- Cursor rules (`.cursor/rules/` or `.cursorrules`)
- Copilot rules (`.github/copilot-instructions.md`)
- Editor configs (`.editorconfig`)
- TypeScript configs
- Any tooling configuration files

## Quick Reference

| Item              | Value / Status                          |
|-------------------|-----------------------------------------|
| Language          | Static HTML / CSS (Framer snapshot)     |
| Framework         | None                                    |
| Build command     | None                                    |
| Test command      | None                                    |
| Lint command      | None                                    |
| Package manager   | None                                    |
| Deployment        | Vercel                                  |
| Custom domain     | `trucvuong.site`                        |
| Pages             | 7 HTML files at repo root               |
