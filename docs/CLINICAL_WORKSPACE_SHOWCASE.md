# Clinical Case Workspace · 0.6.1 showcase

## Current presentation · 6 December 2026

The current bilingual project analysis describes the 0.6.2 development workspace. Read, source notes, analysis candidates, reasoning, draft and library captures from 5 December replace the previous six-view tour. These are unchanged screenshots of synthetic teaching workspaces; model content in analysis, reasoning and report is explicitly simulated. Their hashes and source commit are recorded in the public capture manifest.

The full introduction explains the design decisions, source/version relationships and local learning workflow. It distinguishes the committed 5 December implementation from the 6 December local report-export increment, the older desktop installation and the incomplete Presidio runtime. No production clinical accuracy, complete privacy verification, automatic two-way sync or new installer is implied.

The homepage retains its single link to the complete localized project page. Legacy demo URLs continue to redirect there with query and fragment intact. The site's design, publishing settings and unrelated project updates remain unchanged. The material below documents the previous 0.6.1 showcase rather than current product claims.

The existing project route and homepage entry now describe the 0.6.1 local medical learning workspace. This update preserves the deployed site's design and navigation; it does not include the separate content-first redesign.

## Published surfaces

- Chinese project: `/projects/prototype/clinical-case-workspace/`
- English project: `/en/projects/prototype/clinical-case-workspace/`
- Standalone product overview: `/clinical-case-workspace/` and `/clinical-case-workspace/index.en.html`
- UI screenshot tour: `/clinical-case-workspace/demo/` and `/clinical-case-workspace/demo/index.en.html`

The integrated project article reuses repository-owned static markup at build time, scopes its CSS and attaches gallery behavior through a client component. Static pages provide the same tour without React. Screen tabs support arrows and Home/End, images open a native dialog, and Escape returns focus to the opener. No model, upload or Notion endpoints are used by the public tour.

## Screenshot provenance and product claims

Six images were captured from source 0.6.1 using a fresh temporary workspace, the repository's three synthetic cases and no account connections. The source commit, capture time, routes and dimensions are recorded in `public/clinical-case-workspace/capture-manifest.json`. Capture waits for PDF rendering to finish. WebP compression preserves the rendered interface without redrawing controls or supplying fictitious analysis.

The clinical repository stores the demo and reproducible capture/build scripts on `codex/ui-showcase-20261127`. Only HTML, six WebP images and the capture manifest are copied here. No application runtime, original learning materials, credentials, database or personal Notion content is included.

Source/local installation 0.6.1 and the historical GitHub installer 0.4.0 are distinguished. Real handwriting quality, real model output, production Notion integration and physical device migration remain unvalidated; the public copy does not claim otherwise.

## Validation · 2026-11-27

- `npm run build:site`: production static export and TypeScript passed (83 generated pages).
- `npm run test:notion`: 12 existing publication checks passed.
- With the CMS disabled, static Notion export verification passed with an empty snapshot.
- Six product/demo routes at widths 1440, 768 and 390: 108 screenshot switches passed; keyboard selection, zoom, Escape and focus restoration passed.
- No document overflow, broken image requests, page errors or API calls in those browser checks. Both language homepages include the new project entry.
- Desktop and mobile captures visually inspected, including the original PDF within the screenshots.

The full application regression suite was not rerun: application runtime code is unchanged. This change does not update the desktop installer, merge existing clinical feature PRs or change repository visibility.
