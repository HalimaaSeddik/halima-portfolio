# Static Deployment Checklist

The site is plain HTML, CSS, and JavaScript. It has no frontend framework, backend, database, or Node.js runtime requirement. Tailwind CSS is compiled locally before deployment; the generated CSS is served as a static asset.

## Before publishing

- [ ] Obtain explicit owner approval to publish.
- [ ] Review all visible project details, contact links, and claims for accuracy.
- [ ] Keep unconfirmed articles, activities, and private drafts outside the deployed directory. Draft records shipped in JavaScript or Markdown are still downloadable.
- [ ] Confirm translations in English, French, and Arabic; check `lang`, `dir`, and RTL layout.
- [ ] Confirm there is an approved portrait before replacing the neutral placeholder.
- [ ] Review [LICENSES_AND_CREDITS.md](../LICENSES_AND_CREDITS.md) and preserve the video attribution if the source video is ever used.
- [ ] Run `npm ci` and `npm run build:css`; confirm `assets/css/tailwind.css` is present and included in the published files.
- [ ] Confirm the page references the local stylesheet and does not request `cdn.tailwindcss.com`.
- [ ] Confirm the final domain before adding canonical URL or `og:url` metadata. Do not use a placeholder domain.
- [ ] Add an approved absolute social-sharing image URL only after a domain and rights-cleared image are available.

## GitHub Pages

1. Keep `index.html`, `js/`, and `assets/` together in the published directory.
2. This portfolio is nested at `skills2025/AIEngeenerring/portfolio` in its repository. GitHub Pages branch settings do not publish an arbitrary subdirectory directly; use a Pages Actions workflow that runs `npm ci` and `npm run build:css` in this directory before uploading it, or intentionally move/copy the complete site to the repository root or `/docs`.
3. Ensure the workflow publishes the generated `assets/css/tailwind.css` alongside `index.html`, `js/`, and the other assets.
4. Use HTTPS once the host provides it.
5. Open the deployed root URL and check navigation, theme, languages, projects, links, favicon, stylesheet loading, and browser console.

## Vercel

1. Import the repository.
2. Set the project root to this portfolio directory.
3. Use `npm ci && npm run build:css` as the build command and set the output directory to `.`.
4. Deploy only after explicit approval, then test the generated HTTPS URL.

## After publishing

- [ ] Test the root URL and the legacy HTML URL.
- [ ] Check the five viewport sizes listed in `docs/testing-checklist.md`.
- [ ] Recheck all three languages, both themes, keyboard focus, reduced motion, and browser back/forward.
- [ ] Check for failed requests and horizontal overflow.
- [ ] Confirm the generated stylesheet returns successfully and no Tailwind CDN request occurs.
- [ ] Confirm no drafts, secrets, or private information were included.
