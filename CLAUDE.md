# om-media-site

Marketing site + client tools for OM Media (video production / digital strategy agency).

**`main` auto-deploys to production.** Commit locally, but don't push until changes have been reviewed on localhost.

## Stack

- Next.js 16.2.9 (App Router) — **breaking changes vs. training data, read `node_modules/next/dist/docs/` before writing Next-specific code**
- React 19.2.4 / react-dom 19.2.4
- TypeScript 5, Tailwind CSS 4 (via `@tailwindcss/postcss`)
- framer-motion 12.40.0 — scroll/viewport animation throughout. **Known bug: a `useTransform` value derived directly from `useScroll`'s `scrollYProgress`, when fed straight into a `style` prop (e.g. `style={{ opacity, filter }}`), silently never updates the DOM** — it renders fine as `motion.span`/`motion.div` children (text content), and reproduces even with zero per-element logic (just `scrollYProgress` itself as `style={{ opacity: scrollYProgress }}`). No error, no warning — the value just stays frozen at its initial state forever, while the underlying `scrollYProgress` keeps updating fine. Root cause not fully identified (possibly a framer-motion / React 19 / Turbopack interaction). **Fix: wrap the value in `useSpring(...)` before using it in `style`** — a stiff spring (e.g. `{ stiffness: 400, damping: 45, mass: 0.3 }`) fixes it reliably with negligible added lag. See `HeroHeadlineReveal.tsx` for a working example.
- gsap 3.15.0 — installed, not used in any component
- lenis 1.3.26 (`lenis/react`'s `ReactLenis`) — smooth scroll wrapper (`SmoothScroll.tsx`). Disabled on `pointer: coarse` (touch) devices. **`content` is explicitly set to `document.body`, not the default `document.documentElement`** — the root `<html>` has `h-full`, which pins its box to the viewport, so Lenis's `ResizeObserver` never fires when the page grows after mount. Symptom if this regresses: scroll hard-stops short of the true bottom after anything changes page height post-mount.
- ESLint 9 / eslint-config-next

No test runner, no CI config, no `vercel.json`/`vercel.ts`. Checks: `npx tsc --noEmit`, `npm run lint`.

**Before publishing any project page, run `npm run check:media`.** A project
page is data: it compiles, builds and typechecks perfectly while naming
photographs nobody ever uploaded. This happened — eighteen back-catalogue
projects were generated, committed and nearly pushed with every image a 404,
because the pages were generated from the curation step and
`sync-project-media.mjs` had never been run for them. Nothing in the build,
the typecheck or the lint says a word. `check:media` is the only thing that
does; it exits non-zero and names the projects.

## Gotchas

- **Don't export plain data from a `"use client"` module and import it into a server component / route handler.** Across the client boundary it becomes a client reference, so e.g. `.map` throws at render time (500, no type error). Shared data lives in `src/content/` (e.g. industry/category data is in `src/content/industries.ts`, not `IndustryGrid.tsx`).
- `useIsTouchDevice` (`src/lib/useIsTouchDevice.ts`, `pointer: coarse`) returns `true` during SSR and hydration, then the real value. Anything rendered in the touch branch is therefore server-rendered for desktop too — don't put eagerly-loaded assets there without gating on hydration (see `CanvasScroll`'s `StaticFallback`).
- Measuring a horizontally-overflowing flex strip with `ResizeObserver`: the strip needs `w-max shrink-0`, otherwise it shrinks to its parent and its box never resizes as content loads (see `PortfolioGallery`'s `DesktopGallery`).

## Routes (`src/app/`)

`/` · `/work` (portfolio index) · `/portfolio/[slug]` (7 categories, unknown slugs 404) · `/services` · `/services/{branding-shoots,content-creation,custom-home-builders,developers,golf-course-photography,podcast-production,social-media-management,video-production}` (golf: offer page with packages, no prices, hero loop at `public/media/golf-hero.mp4`; `/golf` stays the portfolio) · `/hospitality` · `/golf` · `/about` · `/contact` (`ContactFlow`) · `/creators` (`CreatorForm`) · `/book` (`BookingFlow`) · `/privacy` · `/terms` · `/api/promo/{draw,claim}` · `sitemap.ts` · `robots.ts` (environment-aware) · `opengraph-image.tsx`.

Root `layout.tsx` has real metadata ("OM Media | Video Production & Digital Strategy"), `SmoothScroll`, `Navbar`, `Footer`. Navbar has four top-level items — Industries (→ `/work`; every navigation label pointing at `/work` — nav, Footer, homepage and /services buttons — says "Industries", only prose says "work"), Services (dropdown), About, Contact — plus Book a Shoot (desktop and mobile drawer both render from `navLinks`). `/hospitality` and `/golf` are not in the nav; they're reached via the Footer and `/work`, whose Hospitality and Golf Courses cards — like the homepage `IndustryGrid` — link to those landing pages instead of their `/portfolio/[slug]` galleries (`LANDING_PAGE_HREFS` / `categoryHref()` in `src/content/industries.ts`, shared by both). Also an external "Client Login" at `https://portal.om-media.com/portal/login` (also in `Footer`) — keep the `/portal/login` path; bare `/login` is the staff sign-in.

## Form submissions → CRM

`/book`, `/creators` and `/contact` all POST to API routes (`/api/submit-booking`, `/api/submit-application`, `/api/submit-contact`) which go through `submitOrStoreLocally` in `src/lib/submissions.ts`:

- `SUBMISSIONS_MODE=crm` → POSTs to `CRM_API_BASE_URL` + per-route path (`/api/bookings`, `/api/creators/apply`, `/api/contact`) with `Authorization: Bearer ${CRM_API_KEY}`. In production this is live against `crm.om-media.com`.
- Unset / `local` (the default, and the local `.env.local` state) → writes JSON to gitignored `data/submissions/<kind>/` instead.

Payload types in `src/types/submissions.ts`; validation in `src/lib/validation.ts` (mirrors what the CRM hard-rejects).

Every successful form submission calls `markFormSubmitted()` (`src/lib/visitorFlags.ts`), which suppresses the homepage promo. New forms should too.

## Homepage promo (`PromoPopup`)

"Pick a card" first-visit popup, homepage only (mounted in `src/app/page.tsx`). Opens after 10s or 40% scroll, once per visitor (`om:promo-seen` in localStorage), never after any form submission (`om:form-submitted`).

- **The outcome is server-side.** `POST /api/promo/draw` picks the percent from `PROMO_ODDS` in `src/lib/promo.ts` (server-only) and pins it in a signed httpOnly cookie (`om_promo_draw`, HMAC with `PROMO_TOKEN_SECRET`; **required in production**, a dev secret is used otherwise). Repeat draws return the same result. The card picked is cosmetic.
- `POST /api/promo/claim` reads the percent from the cookie (never the body), validates with `validatePromoClaimFields`, and requires `smsConsentText` to equal `SMS_CONSENT_TEXT` (`src/content/promo.ts`) when consent is given. It sets `smsConsentAt` server-side, then calls `submitOrStoreLocally("promo-claims", "/api/promo/claim", …)`.
- In CRM mode the CRM generates the code, stores it, and emails it via Resend. The contract is in `docs/crm-promo-claim-spec.md`; keep it, `validation.ts` and `content/promo.ts` in sync. Local mode fakes `code`/`expiresAt` with `emailSent: false`.

## Assets

- `getAssetUrl(remoteFilename, localPath)` (`src/lib/assets.ts`) returns `${NEXT_PUBLIC_ASSET_URL}/${remoteFilename}` (Backblaze B2, `.../om-media-site-assets`) when the env var is set — it is set in `.env.local`/`.env.example` and in production — else the local `/public` fallback.
- **B2-hosted:** hero video (`hero.mp4`), StickyPortfolio videos, logo, and the `architecture` and `hospitality` portfolio galleries (`Galleries/<category>/`). There are no local copies of those two galleries, so they only render when `NEXT_PUBLIC_ASSET_URL` is set.
- **Local (`public/images/`):** `real-estate` and `headshots` galleries, single-image categories, CanvasScroll frames, `hero-poster.jpg` (frame 0 of B2 `hero.mp4`).
- `public/videos/` is gitignored — only a local fallback for when `NEXT_PUBLIC_ASSET_URL` is unset.
- Portfolio data: `src/content/portfolioImages.ts` (image lists + per-image alt for hospitality), `portfolioCategories.ts` (per-category page content — see below), `industries.ts` (category list/order, `LANDING_PAGE_HREFS`/`categoryHref()`). `food-and-bev` and `golf-courses` have no images yet.

## Industry pages (one page per category)

All nine categories render through one server template, `src/components/IndustryPage.tsx`, driven entirely by `portfolioCategories.ts`:

- **URLs:** `hospitality` → `/hospitality`, `golf-courses` → `/golf` (thin route files); the other seven at `/portfolio/[slug]`. `next.config.ts` 308-redirects `/portfolio/hospitality` and `/portfolio/golf-courses` to the landing URLs — keep those redirects in sync with `LANDING_PAGE_HREFS`. `/portfolio/[slug]` uses `generateStaticParams` + `dynamicParams = false`, so unknown slugs 404. Each page sets a canonical URL via `industryMetadata()`; the sitemap lists `categoryHref()` per category, without the redirected paths.
- **Layout:** hero → `PortfolioGallery` → (if `page`) copy sections → `ServiceCTA`, plus LocalBusiness JSON-LD from `page.schema`.
- **Per-category fields:** `intro`, `metaTitle`, `metaDescription` (required); `featured` (optional filenames for the 8–12 image strip, full set behind "View all"; an unknown filename fails the build); `page` (optional `heading`, `sections`, `cta`, `schema`). No `page` → plain gallery page, as before. Only hospitality and golf have `page` so far; hospitality's `featured` is a provisional placeholder pick.
- **No shared boilerplate:** the template adds no sections of its own. Every section is per-category data; if something would read the same on every page, leave it out.
- Empty gallery: plain pages show "Gallery coming soon"; pages with `page` content show the intro and skip the gallery.

## Homepage (`src/app/page.tsx`)

Hero `<video>` (B2 `hero.mp4`, `poster="/images/hero-poster.jpg"`) → `HeroHeadlineReveal` → `CanvasScroll` → `StickyPortfolio` → `ServicesIndustries` (uses `IndustryGrid`) → `PersonalBranding` → `AboutStory` → `ContactTeaser` → `CreatorForm`.

### CanvasScroll

- Desktop: 96 frames `public/images/sequence/05homescroll-wipe00.jpg`…`wipe95.jpg` (1920×1080 JPEG q80, ~32 MB total) drawn to a `<canvas>` from `scrollYProgress` over a 300vh container. Preload is gated by an `IntersectionObserver` (starts one viewport before the section) — nothing is fetched at page load.
- Touch (`useIsTouchDevice`): no canvas, no preload — a single static `<img>` of the last frame in a 100vh block, rendered only after hydration.

## Known loose ends

- `ScrollSequence.tsx` is dead code (unused; references missing `process-1/2/3.jpg`).
- Podcast platform links: `/services/podcast-production` and the homepage podcast teaser (`ServicesIndustries.tsx`) link only YouTube (channel URL) until Apple Podcasts/Spotify URLs exist — add them back in both places.
- `sticky-scroll/` at the repo root is untracked working material — leave it alone.

## Blog

Posts are typed content modules, not MDX — the project has no markdown
toolchain and we did not add one. See `docs/blog-and-content-pipeline.md`
for the shape of a post and how to add one, and
`docs/blog-image-migration.md` for the outstanding Squarespace image
dependency.

## Structured data

Four builders under `src/lib/`, all emitted as `<script type="application/ld+json">`:

- `organizationSchema.ts` — sitewide, emitted once in the root layout
- `localBusinessSchema.ts` — per service/industry page
- `faqSchema.ts` — any page with an FAQ block
- `articleSchema.ts` / `breadcrumbSchema.ts` / `videoSchema.ts`

`videoSchema.ts` omits `uploadDate` because we do not hold YouTube publish
dates locally; Search Console will flag this. See the note in that file for
how to close it out.

Every route sets `alternates.canonical`. `/golf`, `/hospitality`, and
`/portfolio/[slug]` inherit theirs from `industryMetadata()` in
`IndustryPage.tsx`, which routes through `categoryHref()` so the two
landing-page categories canonicalise to `/golf` and `/hospitality` rather
than their `/portfolio/*` paths.

## Buttons

Primary CTAs are squared (no `rounded-full`), white fill, `text-[11px]`
uppercase with `tracking-[0.16em]`. Secondary CTAs are the same shape with
a `border-white/30` outline. Small pill chips inside the form flows
(BookingFlow, ContactFlow, CreatorForm) stay rounded — they read as
selectable tags, which is a different control.
