# Content Authoring

## Evidence First

Do not add unverified DSS functionality, layer behavior, observations, community names, coordinates or indicator values.

When live-tool evidence is unavailable:

- Describe the data as a gap.
- Add a trainer-confirmation note.
- Never convert a missing value into zero.
- Do not invent community results or model outputs.

## Adding or Editing a Module

Modules live in `src/content.ts`.

A module requires:

- Stable `id` and display `number`
- English and Arabic titles
- English and Arabic description and outcomes
- Estimated minutes
- Required knowledge
- Source statement
- One or more sections

A section requires:

- Unique `id`
- Bilingual eyebrow, title and body
- Optional key points, step list, quiz, trainer note, visual and DSS link

Example shape:

```ts
{
  id: 'example-section',
  eyebrow: { en: 'Section label', ar: 'عنوان القسم' },
  title: { en: 'English title', ar: 'العنوان العربي' },
  body: {
    en: ['English paragraph.'],
    ar: ['فقرة عربية.'],
  },
}
```

## IDs and Routes

Do not rename published IDs without adding a migration strategy. IDs are used in:

- Hash routes
- Progress records
- Search results
- Mission storage keys

A changed ID can make existing local progress appear lost.

## Arabic Content

Use terminology from the supplied Arabic training manual. Important preferred terms include:

- `نظام التخطيط المحلي المستنير بالمخاطر ودعم القرار` for LRIP-DSS
- `نظام معلومات خط الأساس المجتمعي` for the Community Baseline
- `أداة الاستهداف المكاني للمناطق`
- `الهشاشة` for vulnerability in the risk module
- `تحليل القرار متعدد المعايير`

Review complete sentences, not isolated word replacements. Keep acronyms such as LRIP-DSS, GIS and MCDA recognizable. Keep Arabic answer labels as `أ`, `ب`, `ج`.

## Slide Visuals

Add visual files to `public/`. Then add a `visual` object to the section:

```ts
visual: {
  file: 'slide-example.png',
  alt: {
    en: 'Description of the visual',
    ar: 'وصف الصورة',
  },
  caption: {
    en: 'Teaching purpose and source.',
    ar: 'الغرض التعليمي والمصدر.',
  },
}
```

Do not use decorative screenshots that duplicate the same information already in text. Record provenance in `docs/MEDIA_CREDITS.md`.

## Quizzes

A quiz requires parallel option arrays in both languages. The `correct` index is zero-based and shared between languages.

Before publishing:

1. Verify both arrays have the same length.
2. Verify the correct answer is within range.
3. Ensure feedback explains the concept rather than only saying “correct”.

## Missions

Missions live in `src/scenarios.ts` and use the same interaction component for every module.

A mission should include:

- A Sudan/Kassala planning role
- A realistic briefing
- A clear objective
- Three live-DSS evidence retrieval tasks
- Three decisions with immediate feedback
- A group or facilitator debrief

Do not state a community name or numeric result in the mission unless it is a verified source fact required for the learning point.

## Glossary

Glossary records live in `src/glossary.ts`. A term requires:

- Stable ID
- Bilingual category and term
- Bilingual definition and Kassala example
- Related concept labels
- HTTPS reference links, when useful

## Release Check

```bash
npm test
npm run build
```

Also manually review:

- Home and Modules
- Foundations in English and Arabic
- One practical mission
- One quiz
- Glossary search and category filters
- Trainer keyboard navigation and full screen
- Mobile RTL layout at 390px
- A direct route after refresh
