# LRIP-DSS Bilingual Training Platform

A static React and TypeScript Training of Trainers platform for the UNDP–UNITAR/UNOSAT LRIP-DSS Kassala pilot. It serves as a facilitator presentation environment and a self-paced resource for beginners in English and Arabic.

**GitHub Pages:** https://alimoelmahi.github.io/DSS-learning-platform-/

## Platform Features

- Bilingual English and Arabic interface with persisted language choice and full RTL support.
- Complete bilingual LRIP-DSS course content from `ToT_Course_Module_09122026.docx` and its Arabic source, including all paragraphs, lists, tables, figures, exercises and takeaways in original order.
- A coherent beginner GIS pathway at the start of Section 00, using the verified Kassala platform case and followed by source ABD/GIS reference material from `UNDP-UNOSAT_LRIP-DSS.pptx`.
- Two workshop tracks: LRIP-DSS spatial planning and EQUANOMICS/Gender-Responsive Budgeting.
- Four complete source-derived practical modules: Community Baseline, Spatial Area Targeting, Hazard and Risk, and MCDA.
- 51-section EQUANOMICS/GRB source track with aligned English and Arabic summaries, plus five bilingual sections for the attached applied GRB training case.
- Interactive Sudan-focused missions with scoring, immediate feedback and locally saved progress.
- Searchable technical glossary with 36 bilingual terms, Kassala examples and learning links.
- Participant mode, trainer mode, keyboard navigation, full-screen presentation and trainer notes.
- Live DSS launch links and an embedded workspace with a reliable new-tab fallback.
- Direct hash routes that work under GitHub Pages repository subpaths and page refreshes.
- No backend or account system required; user progress stays in browser local storage.

## Source Basis and Evidence Rules

The course structure is derived from:

- `LRIP-DSS ToT on GR-DSS and GRB_ConceptNote.docx`
- `ToT_Course_Module_09122026.docx`
- `ToT_Course_Module_09122026_AR.docx`
- `UNDP-UNOSAT_LRIP-DSS.pptx`
- `UNDP EQUANOMICS Pitch Sudan October 2026.pptx`
- The live Kassala pilot at https://unosat-rm.cern.ch/apps/SDN/Kassala/
- The UNDP Design System at https://design.undp.org/

The original workshop files are intentionally kept outside the public repository. Their complete LRIP-DSS bilingual course content is generated into the application, with 36 embedded manual figures stored in `public/tot-course-media/`; the original DOCX files are not republished. Before publication or delivery, confirm live tool labels, layer definitions, configured thresholds, source periods and legends against the DSS.

The project never converts missing evidence into zero, invented values or fictional DSS observations. Mission briefings explicitly require participants to retrieve names and figures from the live application.

See [CONTENT_MAP.md](CONTENT_MAP.md) for verified module coverage, content safeguards and unresolved editorial gaps.

## Quick Start

Requires Node.js 20 or newer.

```bash
npm install
npm run dev
```

Vite prints the local URL. For production validation:

```bash
npm test
npm run build
npm run preview
```

## GitHub Pages

Deployment is automated through `.github/workflows/deploy.yml` on pushes to `main` and through manual workflow dispatch.

Expected deployment URL:

```text
https://alimoelmahi.github.io/DSS-learning-platform-/
```

Repository settings must use **Settings → Pages → Source: GitHub Actions**. The workflow runs the tests, creates `dist/`, uploads the Pages artifact and deploys it. Vite uses `base: './'`, and application routes use URL hashes, so the site works from a repository subpath without backend rewrite rules.

See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) for setup and troubleshooting.

## Project Structure

```text
src/
  App.tsx           Application shell, navigation, learning modes, glossary and missions
  content.ts        Bilingual LRIP-DSS modules, sections, quizzes and UI copy
  grbSlidesModule.ts 56-section EQUANOMICS, Gender-Responsive Budgeting, and applied case track
  glossary.ts       Bilingual technical glossary and reference links
  scenarios.ts      Source-grounded interactive planning missions
  content.test.ts   Content, parity, route-ID and glossary integrity tests
  styles.css        UNDP-oriented responsive LTR/RTL design system
public/              Locally served Kassala and slide-derived visuals
.github/workflows/   GitHub Pages deployment automation
docs/                Architecture, authoring, deployment and media-credit guides
```

## Documentation

- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md): application structure, state and routes.
- [docs/CONTENT_AUTHORING.md](docs/CONTENT_AUTHORING.md): updating modules, Arabic copy, quizzes, missions and glossary terms.
- [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md): Pages configuration, release checks and troubleshooting.
- [docs/MEDIA_CREDITS.md](docs/MEDIA_CREDITS.md): visual provenance and attribution.
- [CONTENT_MAP.md](CONTENT_MAP.md): source-to-course content map and safeguards.

## Updating Content

1. Add or update a `CourseModule` in `src/content.ts`.
2. Provide both `en` and `ar` values for every learner-visible field.
3. Keep module and section IDs unique; section IDs control progress and shareable routes.
4. Add `visual` metadata for extracted slide figures, including translated alt text and caption.
5. Add mission scenarios in `src/scenarios.ts` without embedding fictional DSS observations.
6. Add or revise glossary definitions in `src/glossary.ts` and include authoritative links where available.
7. Run `npm test` and `npm run build` before publishing.

## DSS Access and Credentials

The live DSS is opened in a new tab and, where server framing policy permits, in an embedded workspace. The website cannot override the DSS server's iframe restrictions.

Training-demo credentials from the manuals are not included in the public UI or repository documentation. Workshop organizers should share current access instructions directly with registered participants.

## Known Content Limits

- The applied GRB session uses the attached hypothetical Sudan training case; its figures are not official budget observations and require adaptation to verified workshop data.
- The final group exercise has no supplied grading rubric; the platform uses an evidence checklist rather than invented scores.
- Live layer definitions, thresholds, class breaks, sources, periods, exclusions and legends require trainer confirmation before delivery.
