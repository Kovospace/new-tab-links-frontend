# Code map

Where things are, so that nobody lists the source tree to find out. Paths are relative to
`src/app/`; a spec mirrors the path of the file it covers under `tests/` —
`src/app/core/auth/x.ts` is tested by `tests/app/core/auth/x.spec.ts`. Every page is
`features/<page>/<page>-page.{ts,html,scss,view-model.ts}`.
Keep it current: a new folder under `core/` or `shared/`, or a new concern, adds a row here.

## Where to look for…

| Concern | File |
|---|---|
| Every backend path this site calls | `core/api/api-endpoint-paths.ts` |
| The HTTP client — every backend call | `core/api/backend-api.client.ts` |
| Mirrors of the backend's DTOs | `core/api/models/*.model.ts` |
| Backend error → user-facing wording | `core/api/backend-failure.translator.ts` |
| Attaching the token, refresh-on-401 | `core/auth/authentication.interceptor.ts` |
| The signed-in session and where it is stored | `core/auth/authentication-session.store.ts`, `core/auth/session-storage.service.ts` |
| Sign-in, sign-out, Google handoff redemption | `core/auth/authentication.service.ts` |
| Route guards | `core/auth/authentication.guards.ts`, `core/admin/admin.guard.ts` |
| Visitor token, username lookup | `core/auth/visitor-token.service.ts`, `core/auth/username-existence.service.ts` |
| Operator (admin) session and calls | `core/admin/*` |
| Admin statistics page: new tabs and website visitors per month, inline SVG bars (`GET /api/v1/admin/metrics`) | `features/admin/admin-metrics-page*`, `core/admin/admin-usage-metrics.service.ts`, `core/api/models/usage-metric.model.ts` |
| Plan limits the site prints - the Fair Use numbers read at runtime from `GET /api/v1/plan-limits` after the first render (pre-rendered pages and failures keep the compiled defaults); `{fairUse<Limit>}` placeholders in the legal markdown and the tips, the premium columns of the offers; free-plan numbers stay literal | `core/plan-limits/` (`published-plan-limits.store.ts`, `plan-limit-placeholders.ts`, `compiled-plan-limits.json` - also read by `scripts/build-tips-index.mjs`); `core/api/models/plan-limits.model.ts` |
| Admin Fair Use limits: the global eight (`/admin/fair-use-limits`) and one account's raise-only overrides with a note (`/admin/users/<id>`, linked from the account list); a decrease is confirmed first, naming what it does | `features/admin/admin-fair-use-limits-page*`, `features/admin/admin-user-detail-page*`, `features/admin/fair-use-limit-decreases.ts`, `core/admin/admin-fair-use-limits.service.ts` |
| Website visit counting — once per UTC day per browser (date in `localStorage`), only after 3 s visible + an interaction, never automated browsers or `/admin` | `core/statistics/website-visit-reporter.service.ts`, started in `app.config.ts` |
| Account and devices | `core/user/user-account.service.ts`, `core/user/user-device.service.ts` |
| Password set, change, reset | `core/password/password.service.ts` |
| Billing — checkout (`POST /api/v1/payments/checkouts`) and the subscription | `core/billing/premium-checkout.service.ts`, `core/billing/subscription.service.ts`, `core/api/models/subscription.model.ts` |
| Prices and currency — offers per currency read from Creem by the backend (`GET /api/v1/payments/offers`, suggested currency from Cloudflare's country), the site-wide chosen currency (`localStorage`), the `<select>` in the premium form (the header no longer shows it); no currency is listed in frontend code | `core/billing/premium-pricing.store.ts`, `core/api/models/premium-offer.model.ts`, `shared/billing/currency-switcher/`, `shared/formatting/price-formatter.ts` |
| Account page panels (profile, password, premium, cancel, refund, delete) | `features/account/*-panel/` |
| Tips: markdown per language, rendered in the browser | `public/content/tips/<lang>/<slug>.md`; `core/tips/` (fetch with English fallback, `marked` renderer resolving relative image and tip links); `features/tips/` (list + one tip) |
| Home page highlights - philosophy and principles, never one feature (`home-highlights` skill first): one numbered markdown file per point and language, written like a tip, `#` rendered as `<h3>` (under the page's `<h1>` and the section's `<h2>`); images in `public/images/<lang>/home-features/<slug>/` | `public/content/home-features/<lang>/<n>-<slug>.md`; `core/home-features/`; index built by `scripts/build-home-features-index.mjs` (`prestart`/`prebuild`, output gitignored) |
| Legal documents (privacy, terms, refunds, cookies): markdown per language with `{placeholders}`; operator details and the support email written once | `public/content/legal/<lang>/<name>.md`; `core/legal/legal-operator.ts`, `core/legal/legal-documents.service.ts`; `features/legal/legal-text-page*`; the "by submitting you agree" line is `shared/legal/legal-consent-notice/` |
| Shared markdown plumbing for tips and home points: fetch with English fallback, `marked` renderer | `core/content/localized-markdown.service.ts`, `core/content/site-markdown-renderer.ts` |
| How rendered markdown looks, on every page: one unencapsulated stylesheet under `.rendered-markdown`; a page adjusts it only by setting `--markdown-*` custom properties on its own element (list in the `.scss` header) | `shared/content/rendered-markdown/` (`<app-rendered-markdown [html]>`) |
| Image cache-busting: every image address the site builds (localized-image pipes, markdown, flags) carries `?v=<content hash>` from a manifest generated at build and loaded before first render; nginx keeps `?v=` images a year, bare ones a week | `core/images/image-version.store.ts`; `scripts/build-image-versions.mjs` (`prestart`/`prebuild`, output `public/content/image-versions.json`, gitignored); `docker/nginx/default.conf` (`map $arg_v`) |
| Which tips the Chrome extension's tips bar already has, and syncing new ones to it (a committed tip missing from the list triggers an `extension-developer` PR) | `.claude/extension-tips.json` (the list); `.claude/tools/extension-tips.mjs` (check, brief, record, hook); `.githooks/pre-commit`; hooks in `.claude/settings.json` |
| Changelog (`/changelog` after Install in the header, `/changelog/<version>`): one markdown file per version and language with a mandatory beginning (`# <version>`, `*Released: YYYY-MM-DD*`, a `##` heading, bullets) the build refuses to do without; list merged per version with English fallback; admin management not built yet | `public/content/changelog/<lang>/<version>.md`; `scripts/build-changelog-index.mjs` (format rules in its header; output gitignored); `core/changelog/`; `features/changelog/` |
| Tips index (a static site cannot list a folder) | `scripts/build-tips-index.mjs`, run by `prestart`/`prebuild`; output gitignored |
| Home page light-and-dark comparison: a light and a dark 16:10 screenshot per screen and language in `public/images/<lang>/theme-showcase/` (`<n>-light`/`<n>-dark`, `_1x/_2x/_3x.webp`), the dark one clipped at a divider an invisible range input drags; one button per screen under it, the screens listed in the view-model's `THEME_SHOWCASE_SCREENS`; the `_3x.png` exports are rendered by the extension's `screenshot-maker` agent (`screenshots/versions/<version>/theme-showcase/`) and converted with `.claude/tools/image-maintenance.mjs convert` | `features/home/theme-showcase/` |
| Tour page (`/tour`, linked from the header and "Take the tour"): heading in the template (`tour.heading`), one markdown file per language with no `#` title, each `##` a stop ending with links to its tips; pictures in `public/images/<lang>/tour/`, rendered by the extension's `screenshots/tour.shots.ts` and, for the browser's right-click menus, `screenshots/browser-menus/`. `public/images/<lang>/demo/` is the removed slideshow's, referenced by nothing | `public/content/tour/<lang>/tour.md`; `core/tour/`; `features/tour/` |
| FAQ (`/faq`, after Tips in the header): heading in the template (`faq.heading`), one markdown file per language with no `#` title, each `##` a question; read back into question/answer pairs and written into the head as schema.org `FAQPage` JSON-LD (pre-rendered, removed when the page is left) | `public/content/faq/<lang>/faq.md`; `core/faq/`; `core/seo/structured-data.writer.ts`; `features/faq/` |
| Comparison with other new tab extensions (`/compare`): the findings, language-neutral and facts only, with the date they were checked; words, footnotes and prices in the view-model | `core/comparison/compared-extensions.ts`; `features/comparison/`; strings under `comparison.*` |
| Return from the payment provider; waits for the webhook to make the account premium | `features/purchase-thank-you/` (path pinned by the backend's `checkout.success-path`) |
| Extension pairing code | `features/devices/extension-connect-panel/` |
| What each installation holds and how much of it synchronises (the extension reports it; the website only reads): the sync column on `/devices` and the detail page `/devices/<id>` | `features/devices/device-detail-page/`, `core/api/models/device-inventory.model.ts`, `UserDeviceService.loadDeviceInventory`; the design is `.claude/assignments/account-limits-handling.md` |
| Route paths (three pinned by the backend) | `core/routing/application-route-paths.ts`, wired in `app.routes.ts` |
| Environment-dependent values | `core/config/runtime-configuration.ts` (+ `docker/entrypoint/40-write-runtime-config.sh`, `Dockerfile`) |
| Translation | `core/i18n/translation.service.ts`, pipes beside it; strings in `public/i18n/{en,sk}.json` |
| Form view-model base, validation wording | `shared/forms/` |
| Header, footer, language switcher, back button | `shared/layout/*` |
| Providers, translations loaded before first render | `app.config.ts` |
| nginx, caching, security headers | `docker/nginx/` |
| Search engines and link previews: the public origin and indexable route paths (JSON so the build script reads it too), `robots.txt` and `sitemap.xml` generated at build (output gitignored), the site-wide OG tags and share image | `core/seo/public-site.{json,ts}`; `scripts/build-crawler-files.mjs`; `src/index.html`; `public/images/share/` |
| Per-page title, description, canonical link, `noindex`, `<html lang>`: declared on each route with `pageMetadataFor` (indexability looked up from `public-site.json`), strings under `seo.*`; a tip titles itself from its heading | `core/seo/page-metadata*.ts`, `core/seo/document-head.writer.ts`; `core/tips/tip-page-description.ts` |
| Language in the address: public pages (the indexable ones) exist once per language — English bare (`/tips`), others prefixed (`/sk/tips`); the address decides the language, a stored/browser preference only redirects from an English address; other pages have one address. Links to public pages go through `LocalizedRouteLinks`, never `APPLICATION_ROUTE_LINKS` directly; the switcher goes through `LanguageSwitchService` | `app.routes.ts` (`localizedPagesFor`); `core/i18n/localized-address.ts`, `core/i18n/address-language.guard.ts`, `core/i18n/language-switch.service.ts`; `core/routing/localized-route-links.ts` |
| Rendering at build time: which routes are pre-rendered (every public page × language, every tip) and which are browser-only; the server bootstrap; backend calls refused while rendering; nginx serving `<path>/index.html`, `index.csr.html` for browser-only routes and real 404s | `app.routes.server.ts`, `app.config.server.ts`, `src/main.server.ts`; `core/rendering/backend-free-prerendering.interceptor.ts`; `docker/nginx/default.conf` (`location /` and the browser-only regex) |
| Premium slot the extension frames (static, not a route; reads `?lang=`, `?theme=`, `?accent=`; posts `tabilinks-ad-slot-ready`) | `public/slot/workspace-footer.html`; its frameable headers in `docker/nginx/default.conf` (`location ^~ /slot/`) |

## Files big enough to read by range

`grep -n` for the method first, then `sed -n 'a,bp'` around it:
`features/admin/admin-users-page.view-model.ts` (396), `features/register/register-page.view-model.ts`
(351), `features/devices/devices-page.view-model.ts` (283), `public/i18n/*.json` (search the key,
never read the whole file).

## CLAUDE.md, by section

In this repo `CLAUDE.md` is already loaded. An agent reaching it from elsewhere reads only the
section it needs — `grep -n '^##' CLAUDE.md` gives the line numbers:

| Section | Needed for |
|---|---|
| What this project is | styling rules — what may and may not be styled |
| Sibling repositories, Developing against real backend data | cross-repo questions, mirrord |
| Configuration is resolved at container start | a new environment-dependent value |
| Code standards | before writing code (then the skill) |
| Authentication | anything signed-in, the admin identity |
| Git rules | before any branch, commit or push |

## Skills — read the file, only when the topic matches

| Skill | When |
|---|---|
| `.claude/skills/angular-code-standards/SKILL.md` | before writing or reviewing TypeScript, templates or SCSS |
| `.claude/skills/authentication-flows/SKILL.md` | `core/auth/`, a sign-in page, the devices page |
| `.claude/skills/deployment-pipeline/SKILL.md` | `Dockerfile`, `docker/`, `.github/workflows/`, `core/config/` |
| `.claude/skills/cross-project-contracts/SKILL.md` | a question that crosses into the backend or the extension |
| `.claude/skills/home-highlights/SKILL.md` | adding, rewriting or proposing anything in `public/content/home-features/` |
