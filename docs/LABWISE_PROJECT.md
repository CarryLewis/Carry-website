# Labwise workflow showcase

Labwise is presented as a local teacher pilot, not an online grading service.

- Chinese project: `/projects/prototype/lab-report-assistant/`
- English project: `/en/projects/prototype/lab-report-assistant/`
- Standalone overviews: `/labwise/` and `/labwise/index.en.html`
- Screenshot tours: `/labwise/demo/` and `/labwise/demo/index.en.html`
- Source: https://github.com/CarryLewis/lab-report-assistant
- Complete download: https://github.com/CarryLewis/lab-report-assistant/archive/refs/heads/main.zip
- Canonical records: `content/projects/lab-report-assistant.json`,
  `content/focus/lab-report-assistant.json` and `content/timeline/labwise-listed.json`.
- The current `src/data` project/focus adapters import these JSON records directly.
  The content database also registers them. Product presentation copy lives in
  `public/labwise/index.html` and `index.en.html`; the integrated project reads
  this repository-owned markup at build time and scopes its CSS. Do not maintain
  another copy of the presentation prose in TypeScript or JSX.
- Relations are declared in `content/relations/edges.json`; the active relation
  adapter selects the Labwise edges from that same collection.
- The existing AI practice field links to the project and its focus record.

The shared project schema, TypeScript contracts and project template support
optional downloads, setup notes, resource links, workflow steps and screenshots.
Existing demo embeds remain independent of source downloads. Changes to these
optional fields must stay compatible with older project records.

## Screenshot provenance

The four-screen tour explains source-linked review, assignment/rubric setup,
the report queue and feedback export. Three WebP files are compressed from
existing fictional software-test screenshots; the source-review image reuses
the existing public JPEG below. Source filenames, historical versions,
dimensions and source hashes are recorded in `public/labwise/capture-manifest.json`.
These are historical captures, not new screenshots of the current release.
Captions explicitly disclose changes to pane order and toolbar details.

The product narrative covers three teaching situations and five review steps.
A separate fictional passage/rubric example explains why an instructor may
accept, edit or reject a suggestion. It is labeled as an explanation, not live
model output. The tour accepts no reports, credentials or private data.

`public/images/projects/labwise/review-workspace.jpg` comes from
`dist/ai-analysis-verified.png` in the Labwise repository (JPEG bytes despite its
original extension), depicting the fictional growth-curve report.
`visual-review.jpg` comes from `dist/visual-discovery-verified.png`, depicting a
fictional software-test PDF. Both were inspected before publication. Captions date
the historical workflows; they do not assert current feature acceptance.

Never add student reports, teacher credentials, databases or original-file
renderings to this website. Screenshots should use fictional material.

## Update and deployment

Edit the product HTML and JSON metadata, check both language homepage entries
and project routes, and validate source/download links and local image paths.
Run `npx tsc --noEmit` and `npm run build` before pushing.
The existing Deploy to GitHub Pages workflow publishes `out/` on changes to main.
The website does not run the Labwise Python backend or automatically mirror its
README. Update the dated project record when the public implementation changes.

## Validation · 2026-11-29

- Production static export with TypeScript: passed, 83 generated pages.
  Local verification used `npm run build:site -- --webpack` because Turbopack
  rejects the reused dependency symlink outside this isolated checkout.
- Existing Notion publication tests: 12 passed. Disabled-CMS export verification
  and the existing clinical showcase checks, including exports, passed.
- Four standalone pages: one H1 each, four tabs, accessible panel references,
  existing local images, script syntax and no network API calls verified.
- Both exported homepages link to their language's complete Labwise overview;
  each project page has five workflow steps, four screen tabs and a language
  switch to its complete counterpart.
- Browser QA and local serving were unavailable in the execution environment.
  Browser interaction and viewport screenshots were not verified in this pass.
