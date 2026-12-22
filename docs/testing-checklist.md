# Testing Checklist

## Current implementation status

- [x] JavaScript files pass `node --check`.
- [x] Local static server returns the HTML, JavaScript, and WebM asset successfully.
- [x] Browser QA performed at 1440×900, 1280×800, 768×1024, 390×844, and 360×800.
- [x] Screenshots captured for desktop, tablet, mobile, project cards, About/Skills, Contact, and the project dialog.
- [x] No unintended horizontal overflow at tested viewports.
- [x] No browser JavaScript errors; the locally generated Tailwind stylesheet loads without the Play CDN.

## Content
- [x] Name, education, level, and field match the brief.
- [x] Verified projects only are published.
- [x] Verified metrics are not conflated.
- [x] No draft article, activity, or journey item is rendered.
- [x] Repository and contact links are correct.

## Languages
- [x] EN, FR, and AR controls update document `lang` and `dir`.
- [x] Language selection persists after reload.
- [x] Missing content translations do not expose raw keys.
- [x] Arabic uses RTL and Latin text uses LTR.

## Theme
- [x] Dark theme is the default with no saved preference.
- [x] Light/dark toggle updates icon and accessible label.
- [x] Theme preference persists after reload.
- [x] Hero, cards, dialog, and navigation remain readable in both themes.

## Projects
- [x] All filter shows the published projects.
- [x] AI and Data filters show matching cards.
- [x] Project details buttons open the correct dialog.
- [x] Dialog closes with the close button and Escape; focus returns to its opener.
- [x] Repository links have `rel="noopener noreferrer"`.

## Navigation and accessibility
- [x] Desktop navigation remains visible.
- [x] Mobile menu opens and closes with keyboard and Escape.
- [x] Menu closes after selecting a section.
- [x] Visible focus states appear on controls.
- [x] Reduced-motion preference disables animation; no video autoplay is present.

## Media
- [x] Gradient fallback renders without requiring media.
- [x] Unoptimized original WebM is not loaded by the page.
- [ ] Optimized optional MP4 and poster require owner-provided assets before playback testing.
- [x] Portrait placeholder is neutral.
- [x] Credit document is present.

## Quality
- [x] JavaScript passes syntax validation.
- [x] HTTP server returns the page and assets successfully.
- [x] Browser console has no JavaScript errors.
- [x] No unintended horizontal scrolling.
- [x] Secret-pattern scan found no API keys, tokens, passwords, or private project data in site files.

## Visual refinement QA — 2026-12-21
- [x] Updated screenshots captured at 1440×900, 1280×800, 768×1024, 390×844, and 360×800, plus the revised project cards.
- [x] Checked all five viewport sizes in EN, FR, and AR; document direction and layout remained correct with no horizontal overflow.
- [x] Checked all six Dark/Light × EN/FR/AR combinations; theme and language state persisted after reload.
- [x] Verified the portrait remains a neutral illustration with localized placeholder text and no external photo.
- [x] Verified all three project cards use distinct conceptual SVG diagrams, clearly labeled as illustrations and not product screenshots.
- [x] Verified card summaries are concise and no longer repeat the contribution text.
- [x] Verified the four capability groups render from structured content data without proficiency claims.
- [x] Verified translated skill concepts render in EN/FR/AR while technology names remain unchanged.
- [x] Retested project filters, project dialog, Escape close, and focus restoration.
- [x] Retested mobile navigation open/close, Escape behavior, focus return, and navigation links.
- [x] Tested local Markdown-file loading with an intercepted browser response; draft content stayed hidden and unsafe HTML/links rendered inert.
- [x] Verified entrance animation under normal motion preference and that reduced-motion disables transitions and smooth scrolling.
- [x] At this QA pass, the not-yet-implemented Activities and Learning Journey sections were hidden; the Journal showed its localized empty state without invented articles.
- [x] Final browser run had no JavaScript errors or failed requests.

The browser still reports the existing Tailwind CDN production warning. Automated axe/WCAG and algorithmic contrast checks were not available. The optional source WebM remains unloaded pending an approved compressed video and poster.

The original WebM is approximately 49 MiB. Browser QA received HTTP 200 but could not confirm playback (`readyState=0`, request aborted), so the page does not load it and keeps the gradient fallback. Its duration/codec could not be inspected because `ffprobe` is unavailable.

## AI Journal QA — 2026-12-21
- [x] Journal navigation and localized empty state work in EN, FR, and AR.
- [x] Published article fixtures render localized metadata, reading time, tags, and related project/article links.
- [x] Category filters and text search return matching published articles.
- [x] Draft article fixtures never appear in the Journal list or article route.
- [x] Article hash routes support open, back/forward navigation, and unavailable/draft handling.
- [x] Markdown headings, lists, quotations, fenced code, inline code, local images, and safe external links render correctly.
- [x] Raw HTML, script tags, event-handler attributes, `javascript:` links, and remote images remain inert or escaped.
- [x] Dark/light themes, RTL/LTR direction, and mobile reading width remain usable.
- [x] JavaScript syntax validation passes; browser console has no application errors.

Article fixtures were injected only in the browser for QA; no fixture content was saved to the project. The Journal currently has no published articles.

## Activities & Experiences QA — 2026-12-21
- [x] The Activities section and localized empty state render in EN, FR, and AR; no example experiences are published.
- [x] All five category filters render with translated labels and return only matching activities.
- [x] Published activities are ordered newest first; single dates and date ranges are formatted for the selected locale.
- [x] Draft entries remain absent from the archive and direct draft routes show only the localized unavailable message.
- [x] Activity detail routes render role, contribution, lessons, verified links, and available related work; absent optional fields are omitted.
- [x] Hash navigation supports opening, browser back/forward, the return link, and focus restoration.
- [x] Missing local images and unsafe image/link URLs are omitted; external links use `noopener noreferrer`.
- [x] Incomplete translations fall back to available content without blank detail fields or raw UI keys; Arabic remains RTL.
- [x] Dark/light themes, keyboard filters/details, mobile navigation, and reduced-motion behavior work with the archive.
- [x] No horizontal overflow at 1440×900, 1280×800, 768×1024, 390×844, or 360×800; desktop and mobile empty-state screenshots were captured.
- [x] JavaScript syntax and whitespace checks pass; the clean browser run had no application errors or failed requests.

Activity and related-article fixtures were injected only into the browser for QA and were not saved. A deliberately missing fixture photo returned 404 during the missing-image check and was removed from the rendered view. The existing Tailwind CDN production warning remains.

## Learning Journey QA — 2026-12-21
- [x] The Academic Journey, Technical Milestones, Currently Exploring, and Future Direction groups render from structured content data.
- [x] Published learning entries use the verified ESTIN profile and existing project details; no academic awards, unsupported skill mastery, or dates were invented.
- [x] Draft entries are omitted; incomplete translations fall back to a complete available translation without exposing keys or blank text.
- [x] Date-free records render without placeholder dates; a temporary dated fixture was formatted in the selected locale.
- [x] Related project controls open the corresponding project dialog; related article links open the article reader and support browser back/forward with focus restoration.
- [x] Checked EN, FR, and AR in both themes; Arabic uses RTL, all four groups remain readable, and no raw translation keys appear.
- [x] Checked desktop, laptop, tablet, and mobile layouts at 1440×900, 1280×800, 768×1024, 390×844, and 360×800; no horizontal overflow.
- [x] Keyboard activation opens project details, Escape closes the dialog and restores focus, and keyboard focus remains visible.
- [x] Reduced-motion preference removes section animation and reduces entry transitions.
- [x] Draft, dated-entry, translated-article, and related-link fixtures existed only in browser memory and were removed by reloading the page.
- [x] JavaScript syntax and diff whitespace checks pass; the final clean browser run had no application errors.

The existing Tailwind CDN production warning remains. No automated axe/WCAG scan was available.

## Final readiness review — 2026-12-21
- [x] Created `index.html` as the static-host entry point; the previous HTML URL redirects to it and retains query/hash fragments.
- [x] Added a keyboard-visible, translated skip-to-main-content link.
- [x] Verified five required viewport sizes across EN/FR/AR and light/dark (30 combinations); no horizontal overflow or language/direction/theme mismatches.
- [x] Verified localized page title, description, Open Graph/Twitter text, Open Graph locale, and theme-color metadata.
- [x] Added a local SVG favicon; no canonical URL or social image was invented.
- [x] Consolidated the three text-font requests into one stylesheet request, added font-service preconnects, and removed unused Tailwind forms/container-queries plugins.
- [x] Confirmed the source WebM remains unloaded; the Hero avatar is a local optimized image, and non-critical content images use lazy loading.
- [x] Confirmed Markdown rendering escapes raw HTML, rejects unsafe link protocols, restricts local images, and sets safe `rel` values on external links.
- [x] Retested project filters (2 AI, 1 data, 3 all), detail dialog, Escape close, and focus restoration.
- [x] Retested temporary browser-only article fixtures for search, category filtering, published/draft visibility, details, and back/forward navigation.
- [x] Retested temporary activity fixtures in all five categories, optional fields, draft visibility, localized details, related links, and back/forward navigation.
- [x] Verified related Learning Journey project links open the correct project dialog; temporary journey drafts remain hidden.
- [x] Verified mobile navigation closes on Escape and after selecting a section; the translated skip link receives first keyboard focus.
- [x] Verified language/theme preferences persist after reload, contact and social links remain correct, and external new-tab links use `noopener noreferrer`.
- [x] Verified reduced-motion disables decorative animation and smooth scrolling; no browser application errors or failed requests.
- [x] Captured final desktop (1440×900) and mobile (390×844, Arabic RTL) screenshots in the review conversation; screenshots are not committed.
- [x] Updated README, content review, credits, and deployment documentation.
- [ ] A final deploy cannot be approved until the domain, public content, and any social-sharing image are reviewed and the owner explicitly approves publishing.

Limitations: the Tailwind Play CDN production warning and network dependency remain because replacing the CDN would require introducing a build step. No automated axe/WCAG scanner was available; this review is not a WCAG conformance claim. Sampled opaque palette pairs meet 4.5:1 for normal text (white on red 4.79:1, white on green 5.45:1, muted text on ivory 5.60:1, and dark muted text on the dark card 7.69:1); this is not a page-wide contrast audit, especially for gradients and translucent surfaces. No production-domain or share-image values were invented. The supplied illustration is used only as the profile avatar, not as a photograph or social-sharing asset.

## Illustrated avatar integration — 2026-12-21
- [x] Preserved the supplied 1280×1024 JPEG without modification at `assets/images/illustrated-avatar-original.jpg`.
- [x] Created a 960×768, quality-92 WebP rendering at `assets/images/illustrated-avatar.webp` (125,254 bytes versus 177,251 bytes for the source, about 29% smaller).
- [x] Replaced only the Hero placeholder with the local WebP, retaining the existing rounded frame, border, shadow, and responsive `object-fit: cover`.
- [x] Added localized alt text in EN/FR/AR that describes an illustrated hijabi student working on a laptop; removed the outdated placeholder caption.
- [x] Verified the image request succeeds, natural dimensions are correct, language updates the alt text, and the frame renders in both themes at desktop and mobile sizes.
- [x] Confirmed no broken image request, JavaScript error, or horizontal overflow; original and derived assets remain local, with no new dependencies.

## Tailwind CLI migration QA — 2026-12-22
- [x] Installed Tailwind CSS CLI 3.4.17 as an exact development dependency and confirmed the matching version with `npm ls`.
- [x] Built minified `assets/css/tailwind.css` from `styles/tailwind.css`; configured content scanning for `index.html` and `js/**/*.js`.
- [x] Confirmed custom theme values and representative dark, responsive, arbitrary-value, and JavaScript-template utilities are present in the compiled stylesheet.
- [x] Compared the 1440×900 desktop dark/English Hero before and after migration; the layout and visual styling matched. Reviewed the 390×844 mobile Arabic/RTL/light Hero after migration.
- [x] Checked 1440×900, 1280×800, 768×1024, 390×844, and 360×800 across EN/FR/AR and both themes (30 combinations); no horizontal overflow, missing Hero content, or broken avatar.
- [x] Verified theme and language persistence after reload, project filters (2 AI, 1 data, 3 all), project dialog, Learning Journey project dialog, mobile navigation, and keyboard Escape/Enter behavior.
- [x] Injected temporary browser-only article/activity fixtures: Journal search, category filter, no-results state, Markdown reader, all five activity filters, detail readers, and browser back/forward all worked. Fixtures were removed by reloading and were not saved.
- [x] Verified the skip link receives first keyboard focus, the mobile menu restores focus after Escape, the project dialog opens/closes by keyboard, and reduced-motion CSS disables animation and smooth scrolling.
- [x] Confirmed the page loads local `assets/css/tailwind.css` with HTTP 200 and makes no request to `cdn.tailwindcss.com`; the production stylesheet is 24,401 bytes (5,168 bytes gzip).
- [x] Browser run had no application console errors or failed requests. `npm audit` reported zero vulnerabilities.

The CLI reports that its Browserslist `caniuse-lite` data is outdated; CSS generation succeeds. The existing `sm:text-display-md` token in the article/activity reader headings is not defined in the legacy theme, so it was already inert with the Play CDN; it remains unchanged to avoid altering existing appearance. No automated cross-browser or axe/WCAG scan was performed.
