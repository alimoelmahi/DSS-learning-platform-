# Deployment

## Target

Repository:

```text
https://github.com/alimoelmahi/DSS-learning-platform-.git
```

Expected Pages URL:

```text
https://alimoelmahi.github.io/DSS-learning-platform-/
```

## Automated Workflow

`.github/workflows/deploy.yml` runs on pushes to `main` and on manual dispatch.

It performs:

1. Checkout
2. Node.js 22 setup
3. `npm ci`
4. `npm test`
5. `npm run build`
6. Upload `dist/` as the Pages artifact
7. Deploy with `actions/deploy-pages`

## Initial GitHub Pages Setup

1. Open the repository on GitHub.
2. Go to **Settings → Pages**.
3. Set **Source** to **GitHub Actions**.
4. Push to `main` or run the **Deploy training platform to GitHub Pages** workflow manually.
5. Confirm the `build` and `deploy` jobs are green.
6. Open the Pages URL shown in the workflow environment.

## Repository Subpaths

`vite.config.ts` sets `base: './'`. Public image paths used from React should also use `import.meta.env.BASE_URL` where applicable.

Application navigation uses hash routes, for example:

```text
#/module/foundations/foundations-gis
#/glossary
```

This avoids GitHub Pages 404 handling requirements for nested application routes.

## Release Procedure

```bash
npm ci
npm test
npm run build
```

Review the Pages-specific output in `dist/`, then commit source changes and push `main`.

Do not commit:

- `node_modules/`
- `dist/`
- `*.tsbuildinfo`
- Raw workshop documents
- Government tracker workbooks
- Raw Geo Assets
- Credentials or tokens

## Smoke Test After Deployment

Check:

- Homepage loads at the repository URL.
- EN and العربية switch language and direction.
- Start learning opens `Foundations`.
- A module route survives refresh.
- Glossary loads directly at `#/glossary`.
- Quiz and mission feedback works.
- Live DSS links open in a new tab.
- Iframe fallback instructions remain visible.
- Trainer mode responds to left/right arrows and full screen.
- Mobile layout has no horizontal overflow.
- Public visual assets load without mixed-content errors.

## Troubleshooting

### Pages returns 404

- Confirm Pages source is GitHub Actions.
- Confirm the deploy workflow completed successfully.
- Use the repository-scoped URL with the trailing repository name.

### Assets are missing

- Run `npm run build` and inspect `dist/`.
- Keep `base: './'` in `vite.config.ts`.
- Keep deployable images in `public/` or imported source assets.

### A direct module URL fails

Use a hash route rather than a physical nested path, for example `#/module/risk/risk-read-map`.

### DSS iframe is blank

This is expected when the DSS server blocks framing. Use the new-tab action; the site preserves the current learning route.
