# Halima Seddik Portfolio

This is a static HTML/CSS/JavaScript portfolio. It does not use a frontend framework or require Node.js at runtime. Tailwind CSS is compiled locally before deployment.

## Run locally

From the project directory:

```bash
npm ci
npm run build:css
python3 -m http.server 4173
```

Open `http://localhost:4173/`. The page is served from `index.html`.

When editing Tailwind classes or configuration, run `npm run build:css` again. For automatic CSS rebuilding during development, run `npm run watch:css` in a separate terminal. Node.js and npm are needed only to build the stylesheet; the served website is static.

## Project structure

```text
index.html                                    Main page and SEO metadata
Halima_Seddik_Portfolio_Copilot_Starter.html  Legacy URL redirect to index.html
COPILOT_BRIEF.md                              Project specification
package.json                                  Tailwind CLI build scripts and dev dependency
package-lock.json                             Locked build dependency versions
tailwind.config.js                            Tailwind 3.4.17 theme and source scanning
styles/tailwind.css                           Tailwind input directives
assets/css/tailwind.css                       Generated, minified production stylesheet
js/content-data.js                            Structured projects, articles, activities, and timeline
js/app.js                                     Theme, language, navigation, and rendering
assets/favicon.svg                            Local portfolio favicon
assets/video/                                 Preserved optional source video (not loaded)
assets/images/                                Profile avatar source and optimized WebP; add reviewed media here
content/articles/                             Optional Markdown bodies (create when publishing)
docs/content-review.md                        Content verification notes
docs/testing-checklist.md                     QA checklist and recorded results
docs/deployment-checklist.md                  Static-host release checklist
LICENSES_AND_CREDITS.md                       Third-party asset and service credits
```

The static site keeps content records separate from rendering code. `js/content-data.js` is the single source for skills and content records. It currently contains verified projects and Learning Journey entries; the article and activity collections are empty and ready for confirmed content. `js/app.js` renders the records; there is no CMS, backend, database, or frontend framework. The Tailwind CLI is a development-only build dependency.

## Build the production CSS

The site uses Tailwind CSS CLI **3.4.17** to generate `assets/css/tailwind.css` from `styles/tailwind.css`. The configuration in `tailwind.config.js` scans `index.html` and `js/**/*.js`, including the literal utility classes in JavaScript-rendered cards, filters, and readers.

```bash
npm ci
npm run build:css
```

Commit or publish the generated stylesheet with the site. No Tailwind script or Node.js runtime is needed in production. Run `npm run watch:css` while developing if you want changes to Tailwind classes to rebuild automatically.

The profile illustration is stored in `assets/images/`. The `content/articles/` directory has no published article bodies yet; create the relevant subfolders only when articles are ready.

## Add a project

Add an object to `PORTFOLIO_CONTENT.projects` in `js/content-data.js`.

Required fields:

- `id`, `slug`, `category`
- `status`: `draft` or `published`
- `titles`, `summaries`, `contribution`
- `problem`, `solution`, `technicalApproach`, `architecture`
- `technologies`, `repository`, `demo`
- `metrics`

Keep the short translated `summaries` concise; the project dialog contains the longer case-study fields. Use only verified technologies and measured metrics. The three current project illustrations are original diagrams, not screenshots of the project interfaces.

Set `status: "published"` only after the contribution, translations, technologies, links, and any metrics have been reviewed. `draft` records are not rendered.

## Add an article

Add an object to `PORTFOLIO_CONTENT.articles`.

```js
{
  id: "unique-id",
  slug: "unique-slug",
  category: "artificial-intelligence",
  status: "draft",
  publicationDate: "YYYY-MM-DD",
  featured: false,
  readingTime: null,
  coverImage: null,
  tags: [{ en: "AI", fr: "IA", ar: "الذكاء الاصطناعي" }],
  links: [{ label: { en: "Reference", fr: "Référence", ar: "مرجع" }, url: "https://example.org/" }],
  relatedProjects: ["videomind-ai"],
  relatedArticles: [],
  translations: {
    en: { title: "", excerpt: "", coverAlt: "", markdownFile: "content/articles/unique-slug/en.md" },
    fr: { title: "", excerpt: "", coverAlt: "", markdownFile: "content/articles/unique-slug/fr.md" },
    ar: { title: "", excerpt: "", coverAlt: "", markdownFile: "content/articles/unique-slug/ar.md" }
  }
}
```

Create the referenced Markdown files in `content/articles/<slug>/`, one per language. Use a unique lowercase kebab-case slug, a valid ISO publication date, and one of these category IDs: `artificial-intelligence`, `machine-learning`, `data-science`, `ai-agents`, `software-engineering`, `project-experiences`, or `learning-notes`. Tags and link labels may be translated objects. For short content, a `markdown` string can be stored directly in each translation instead of a `markdownFile`.

The renderer supports headings, paragraphs, ordered and unordered lists, quotations, fenced code blocks, inline emphasis/code, local images, and HTTP(S) links. Raw HTML is escaped; unsafe link protocols are rendered as text, and images are restricted to same-origin paths under `assets/images/` or `content/articles/`. Code is escaped and displayed as text (no syntax-highlighting dependency). Add a cover image under `assets/images/` when one is available; do not imply generated artwork is an article screenshot.

Set `featured: true` for at most one article at a time. Omit `readingTime` or set it to `null` to calculate an estimate from the body; a positive number overrides the estimate. Article routes use `#journal/<slug>` and support browser back/forward navigation. Related projects use published project slugs; related articles use published article slugs.

The Journal remains visible with a localized empty state when no article is published. Search and category filters appear when there is renderable published content. Records are shown only when `status` is `published` and a translation has a title, excerpt, and non-empty body. If the selected language is incomplete, the renderer uses the next complete translation; it never exposes translation keys or blank article pages.

Keep unfinished article files and private drafts outside the deployable site directory. The status filter prevents drafts from appearing in the Journal UI, but static JavaScript and Markdown files in a deployed directory can still be downloaded directly. Move an approved article into `content/articles/<slug>/` and add its metadata to `js/content-data.js` only when it is ready to publish. Do not put secrets or private information in client-side content.

## Add an activity

Add an object to `PORTFOLIO_CONTENT.activities` in `js/content-data.js`. The archive sorts published activities newest first and provides filters for these category IDs:

- `competitions-hackathons`
- `workshops-events`
- `student-initiatives`
- `volunteering`
- `collaborative-experiences`

Use this draft-only template, replacing its fields with confirmed information:

```js
{
  id: "replace-with-unique-id",
  slug: "replace-with-unique-slug",
  category: "workshops-events",
  status: "draft",
  date: { start: "YYYY-MM-DD", end: "YYYY-MM-DD" },
  organization: { en: "", fr: "", ar: "" },
  location: null,
  photos: [],
  links: [],
  relatedProjects: [],
  relatedArticles: [],
  translations: {
    en: { title: "", description: "", role: "", contribution: "", lessonsLearned: "" },
    fr: { title: "", description: "", role: "", contribution: "", lessonsLearned: "" },
    ar: { title: "", description: "", role: "", contribution: "", lessonsLearned: "" }
  }
}
```

`date` accepts one ISO date (`"YYYY-MM-DD"`) or a range with `start` and `end`. The range end is optional but cannot precede the start. `organization`, `location`, `role`, `contribution`, and `lessonsLearned` are optional; omit unavailable details rather than adding empty claims. Keep the general activity description separate from your own role and contribution. Add translated `title` and `description` in all three languages before publishing. The renderer falls back to another available translation if one is temporarily missing, but never shows translation keys or blank detail fields.

Approved photos belong under `assets/images/activities/`. Add them as `{ src: "assets/images/activities/photo.jpg", alt: { en: "...", fr: "...", ar: "..." }, caption: { en: "...", fr: "...", ar: "..." } }`. Only local images in that folder are displayed; missing or invalid images are omitted. Links use `{ label: { en: "...", fr: "...", ar: "..." }, url: "https://..." }`; use only verified destinations. External links open with safe `rel` attributes. Related work uses published project or article slugs.

Keep `status: "draft"` while confirming participation, dates, organization, translations, and the distinction between team outcomes and your own contribution. Change it to `"published"` only after review. Draft records are omitted from the page, but this is a static site: data stored in a deployed JavaScript file can still be downloaded. Keep sensitive or private draft details outside the deployable project until publication. The collection is currently empty; no activities have been invented or published.

## Update the learning journey

Add entries to `PORTFOLIO_CONTENT.learningJourney` in `js/content-data.js`. The page groups them into Academic Journey, Technical Milestones, Currently Exploring, and Future Direction. Each entry is rendered from data; no page markup changes are needed when you add one.

```js
{
  id: "unique-entry-id",
  slug: "unique-entry-slug",
  category: "milestone", // academic, milestone, exploring, future-direction
  status: "draft",       // draft or published
  progress: "practicing", // learning, practicing, applied, exploring, future
  date: null,             // optional verified YYYY-MM-DD
  period: null,           // optional translated period when exact dates are unavailable
  relatedProjects: [],    // published project slugs
  relatedArticles: [],    // published article slugs
  translations: {
    en: { title: "", description: "" },
    fr: { title: "", description: "" },
    ar: { title: "", description: "" }
  }
}
```

Use a unique lowercase kebab-case `id` and `slug`. Add a verified ISO date only when you know it; otherwise leave `date` as `null` and use a translated `period` only when a reliable period is known. Dated entries are ordered chronologically within their group; undated entries keep their order in the data file. Missing optional dates and links are omitted. If a translation is incomplete, a complete available translation is used instead; records without any complete title and description are skipped.

`relatedProjects` and `relatedArticles` reference published slugs and render as working project-dialog or article-reader links. Do not copy full project write-ups into milestones; use a short description of the learning and link to the project. Keep `status: "draft"` until the entry and its translations are reviewed. Publish only verified academic details and project-based learning; do not add assumed dates, awards, mastery claims, or future goals as completed achievements. The current academic and technical entries are based on the verified ESTIN profile and existing projects. Exploration and future-direction entries are explicitly labeled as interests, not achievements.

Draft records are omitted from the page, but the site is static: content in a deployed JavaScript file can still be downloaded. Keep private details out of the deployable project.

## Manage translations

UI translations are in `uiTranslations` inside `js/app.js`. Content translations are stored separately in `js/content-data.js`.

Keep UI labels and content translations separate. Use the same `en`, `fr`, and `ar` keys for each published record. Missing content uses a verified available translation; records without a usable title/body are not displayed. Never expose translation keys or publish empty placeholder copy.

## Update skills or the profile illustration

Edit the `skills` groups in `js/content-data.js` to update the four capability categories. Add only verified tools and technologies; do not add proficiency scores.
Use plain strings for technology names and `{ en, fr, ar }` objects for concepts that should be translated. The renderer selects the current language and falls back to another available translation if needed.

The Hero currently uses the owner-provided illustrated avatar. The original is preserved at `assets/images/illustrated-avatar-original.jpg`; the page loads the optimized `assets/images/illustrated-avatar.webp`. If an approved photograph is supplied later, add an optimized image under `assets/images/`, replace the `<img>` source in `#hero`, update its translated alt text in `uiTranslations` inside `js/app.js`, and retain the `.portrait-stage` wrapper and `object-fit: cover` styling. Keep the illustration available unless you explicitly choose to remove it; do not describe it as a photograph.

## Theme and media

Theme preference is stored in `localStorage` as `hs_modern_theme`. Language preference is stored as `hs_modern_language`.

The page uses the owner-provided illustrated avatar; no photographic portrait is implied.

The supplied source video is approximately 49 MiB and was not playable in the browser QA run. It remains preserved in `assets/video/` and is not loaded by the page. The hero uses its Palestinian-inspired gradient fallback.

After supplying an approved, web-optimized clip, place it at `assets/video/jerusalem-documentary.mp4` and integrate it with a poster. Keep it optional, muted, responsive, and disabled for reduced-motion preferences.

## Deployment

The site remains static at runtime; build `assets/css/tailwind.css` before deployment with `npm ci && npm run build:css`. Keep `index.html`, `js/`, `assets/`, and the generated stylesheet together. This portfolio currently lives in the repository subdirectory `skills2025/AIEngeenerring/portfolio`. For GitHub Pages, use a Pages Actions workflow that installs dependencies and builds CSS in that directory before publishing it, or intentionally move/copy the complete site to the repository root or `/docs`. In Vercel, set the Root Directory to this portfolio directory, use `npm ci && npm run build:css` as the build command, and use `.` as the output directory.

Before publishing, follow [docs/deployment-checklist.md](./docs/deployment-checklist.md), review all public content and third-party credits, and test the deployed HTTPS URL. No canonical domain is configured because a final domain has not been supplied. Do not deploy or publish without explicit approval.
