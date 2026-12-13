# Architecture

## Overview

The platform is a static Vite application built with React and TypeScript. It has no backend. Training progress, language choice and mission answers are stored in browser `localStorage`.

```text
Browser URL hash
      |
      v
React application shell
      |
      +-- Modules and sections from src/content.ts
      +-- Missions from src/scenarios.ts
      +-- Technical glossary from src/glossary.ts
      +-- Live DSS links and iframe workspace
      +-- Local progress and preferences
```

## Main Modules

### `src/App.tsx`

Owns application-level behavior:

- Page and hash routing
- English/Arabic switching
- Course progress and position restoration
- Participant and trainer modes
- Trainer keyboard and full-screen behavior
- Search, quizzes, missions and DSS workspace
- Glossary filtering, related-term navigation and search

### `src/content.ts`

Defines the typed course content model and all module content. Every learner-visible field uses a `Record<Language, string>` shape so English and Arabic remain explicit.

A section may contain:

- Introduction text and key points
- A source-linked slide visual
- A practical step list
- A knowledge-check quiz
- A trainer note
- A live DSS destination

### `src/scenarios.ts`

Defines bilingual realistic planning missions. These scenarios are explanatory role-play activities. They do not contain invented community observations. Names and figures must be retrieved by the participant from the live DSS.

### `src/glossary.ts`

Defines bilingual technical terms, definitions, Kassala examples, related-term relationships and external reference links.

### `src/styles.css`

Implements the responsive UNDP-oriented visual system, logical CSS properties, Arabic RTL layout, trainer presentation styles, mission UI and glossary cards.

## Routing

Routes use URL hashes so GitHub Pages does not need server rewrite rules:

- `#/home`
- `#/modules`
- `#/glossary`
- `#/module/<module-id>/<section-id>`

`vite.config.ts` uses `base: './'`, making built assets relative to the repository subpath.

## State and Persistence

Local storage keys:

- `lrip-dss-language`: selected `en` or `ar` language
- `lrip-dss-position`: active module and section position
- `lrip-dss-progress-v1`: completed section IDs
- `lrip-scenario-<section-id>`: mission answer choices

No personal or authentication data is stored.

## Bilingual Rules

- `document.documentElement.lang` is set to the current language.
- `document.documentElement.dir` switches between `ltr` and `rtl`.
- Layout uses logical CSS properties where possible.
- Arabic quiz choices use `أ`, `ب`, `ج` rather than Latin letters.
- URLs, acronyms and numbers that must remain LTR use isolated directionality where needed.
- Language switching preserves the active module and section.

## DSS Integration

Open applications:

- Risk Hotspot
- MCDA

Credentialed workshop applications:

- Community Baseline Information System
- Spatial Area Targeting

The iframe is a convenience layer only. If the remote server blocks framing, the new-tab action remains available. The site cannot override a remote `X-Frame-Options` or `Content-Security-Policy` restriction.

## Test Strategy

`src/content.test.ts` checks:

- Expected module sequence
- English/Arabic completeness
- Unique route IDs
- Quiz answer bounds
- Mission completeness and parity
- Glossary completeness and secure links
- Source terminology and bilingual visual metadata

Run:

```bash
npm test
npm run build
```
