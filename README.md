# BaoTian — Natural Stone Corporate Website

International B2B corporate website for **BaoTian (宝田石业 / 广东宝田建设工程有限公司)**, a professional natural stone supplier and manufacturer in Yun'an District, Yunfu City, Guangdong, China — established 2014. The site presents imported and domestic granite, marble, luxury stone, sintered slabs, mosaics, waterjet medallions and quartz to global buyers, and generates inquiries through product-level quote links and a validated inquiry form.

> All company facts, branding, product swatches, factory photos and application references come from the client's own company profile PDF (`宝田公司简介2026.pdf`). Nothing about the company has been invented — see [Content & authenticity](#content--authenticity).

---

## Tech stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 16.5 (App Router; production build uses bundled webpack for broad host compatibility, React 19.3, TypeScript 5.8) |
| Styling | Tailwind CSS 4 + a small design-system layer in `src/app/globals.css` |
| Fonts | Cormorant Garamond (display serif) + Manrope Variable (UI sans), self-hosted via `@fontsource` (no external font requests) |
| Icons | lucide-react |
| Images | Local JPG/PNG assets in `public/assets/` (no remote hot-linking at runtime) |
| Data | Static TypeScript/JSON data modules in `src/data/` |
| Forms | Next.js Route Handler `/api/inquiry` (validation, honeypot, rate limit, JSONL storage, optional webhook) |
| QA | `scripts/qa.mjs` — Playwright (Chrome) end-to-end checks, screenshots, sitemap crawl |

The project directory was empty except for the client PDF, so the preferred stack (Next.js + React + TypeScript + Tailwind CSS) was scaffolded from scratch.

---

## Quick start

Requirements: **Node.js 20.9+** (tested with Node 26.13, npm 11.20) and optional Python 3.10+ (only for regenerating assets from the PDF).

```bash
npm install          # install dependencies
npm run dev          # start development server → http://localhost:3000
npm run build        # production build (118 static pages, 2 dynamic routes) — next build --webpack
npm run start        # serve production build → http://localhost:3000
npm run typecheck    # TypeScript check
npm run qa           # end-to-end QA (server must be running; BASE_URL defaults to http://localhost:3100)
```

> **Note on `next.config.mjs` and the build command:** the config is plain ESM JavaScript (not TypeScript) so Next.js never has to transpile it at build time. The `build` script runs `next build --webpack` and uses the WebAssembly SWC fallback when the native binary cannot load. This keeps builds working on Linux servers whose glibc is older than 2.29 — see [Deploying on Linux hosts with glibc < 2.29](#deploying-on-linux-hosts-with-glibc--229). `dev` still uses Turbopack locally; use `npm run dev:webpack` if you need the webpack dev server (e.g. on an older-glibc host).

To run the QA suite against a local production server:

```bash
npm run build
npm run start -- -p 3100        # terminal 1
npm run qa                      # terminal 2
```

### Environment variables

Copy `.env.example` to `.env.local` and adjust:

| Variable | Purpose | Default |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public origin used for canonical URLs, Open Graph, JSON-LD, sitemap and robots. Must be a valid `http(s)` domain or URL (a bare domain is upgraded to `https://`). Invalid/placeholder values such as `123456` are ignored with a build warning and the fallback is used, so a misconfigured hosting panel variable never breaks the build. | `https://www.baotianstone.com` (placeholder — replace with the live domain before launch) |
| `INQUIRY_WEBHOOK_URL` | Optional. If set, each validated inquiry is POSTed as JSON (for CRM, Zapier, Make, n8n, email relay, etc.) | unset |
| `NEXT_PUBLIC_CONTACT_EMAIL` / `NEXT_PUBLIC_WHATSAPP_NUMBER` | Reserved in `.env.example` for reference only — contact details are currently configured in `src/data/company.ts` (see below) | unset |

Inquiries are appended to `data/inquiries/inquiries.jsonl` (git-ignored) and logged to the server console. On serverless hosts with a read-only filesystem, configure `INQUIRY_WEBHOOK_URL` to forward inquiries somewhere durable.

---

## Scripts

| Script | What it does |
| --- | --- |
| `npm run dev` / `build` / `start` | Standard Next.js lifecycle (`build` = `next build --webpack`; `postinstall` runs automatically on install) |
| `npm run dev:webpack` | Development server using webpack instead of Turbopack (for hosts whose native SWC binary cannot load) |
| `node scripts/setup-wasm-fallback.mjs` | `postinstall` hook: stages the optional `@next/swc-wasm-nodejs` package under `node_modules/next/wasm/` so `next build --webpack` can use the WebAssembly SWC fallback on older-glibc hosts, even without registry access at build time |
| `npm run assets` | Re-runs the full asset pipeline: `catalog.py` → `products.json`, `build_assets.py` (swatches, specimens, case/factory photos, category boards) and `process_logo.py` (brand logo variants) |
| `python scripts/catalog.py` | Regenerates `src/data/products.json` from the catalogue definition and templates |
| `python scripts/build_assets.py` | Re-crops everything from the embedded PDF spreads into `public/assets/images/` |
| `python scripts/process_logo.py` | Rebuilds transparent / light logo variants from the original PDF extraction |
| `npm run qa` | 32 end-to-end checks (navigation, filtering, lightbox, modal, form validation + persistence, deep links, 404, responsive overflow, sitemap crawl) |
| `node scripts/shot.mjs <path> <out.png> [w] [h] [full 0\|1]` | Screenshot helper (Chrome via `playwright-core`) |

Asset scripts require Python packages `pillow`, `numpy`, `opencv-python-headless` and `pymupdf`, and the extracted spread images in `_analysis/raw/` (already present in this workspace; `_analysis/` is a working folder and can be excluded from deployment).

---

## Project structure

```
src/
  app/
    layout.tsx                 Root layout: fonts, metadata, Organization/WebSite JSON-LD, Header, Footer
    page.tsx                   Home
    globals.css                Design tokens + component classes
    about/page.tsx
    products/page.tsx          Catalogue with category/subcategory/search filters
    products/[slug]/page.tsx   Product detail (100 statically generated pages)
    manufacturing/page.tsx
    projects/page.tsx          Filterable reference applications + detail modal
    news/page.tsx              News listing + category filter (server-rendered on demand)
    news/[slug]/page.tsx       5 article pages (SSG)
    contact/page.tsx           Contact info, inquiry form, location, FAQ
    credits/page.tsx           Image credits & licensing record
    not-found.tsx              Custom 404
    api/inquiry/route.ts       Inquiry endpoint (POST)
    sitemap.ts, robots.ts
  components/
    layout/                    Header (sticky, dropdown, mobile drawer), Footer
    home/                      Hero, HomeIntro, MaterialMarquee, CategoryGrid, FeaturedProducts,
                               ManufacturingTeaser, WhyBaoTian, ApplicationsGrid, CasesTeaser
    common/                    Reveal, SectionHeader, PageHero, Breadcrumbs, Lightbox, FactoryGallery,
                               CTASection, Logo, JsonLd
    products/                  ProductCard, ProductExplorer (filters), ProductGallery
    projects/                  ProjectExplorer (filters + detail modal + deep links)
    contact/                   InquiryForm
  data/
    company.ts                 Verified company facts, contact config, advantages, applications, pending info
    products.ts + products.json  100 products, 4 categories, subcategories, helpers
    projects.ts                27 reference applications from the PDF case pages
    news.ts                    5 editorial articles + helpers
    navigation.ts              Nav, product menu, footer links
  lib/
    seo.ts                     Metadata builder, site URL
    jsonld.ts                  Organization, WebSite, BreadcrumbList, Product, Article schemas
scripts/                       PDF asset pipeline, logo processing, QA, screenshots
public/assets/
  brand/                       Extracted logo (original, transparent, light, emblem, icons)
  images/products/             100 material specimen images + 3 craft detail images
  images/categories/           4 material boards
  images/factory/              3 authentic BaoTian facility photos
  images/projects/             27 authentic reference application photos
  images/stock/                13 Unsplash atmosphere photos (7 used, 6 spare)
  images/textures/             Cover stone pattern used behind CTA bands
docs/                          Company info summary, assets & licensing, missing info, QA report, page/feature list
_analysis/                     Working files: PDF spreads, crops, screenshots, QA output (not needed at runtime)
```

---

## Pages & routes

| Route | Rendering | Purpose |
| --- | --- | --- |
| `/` | Static | Home — 11 sections: header, hero, company intro, material marquee, categories, featured materials, manufacturing, why BaoTian, applications, case references, CTA, footer |
| `/about` | Static | Overview, original Chinese profile excerpt, mission & vision, honest timeline, strengths, manufacturing preview, quality approach |
| `/products` | Static shell + client filtering | 100 materials with category tabs, marble/craft subcategory chips, text search, URL sync, empty state |
| `/products/[slug]` | SSG ×100 | Gallery + lightbox, specs, ordering notes, applications, related materials, quote prefill, Product JSON-LD |
| `/manufacturing` | Static | Overview, factory facts, 6 capabilities, 5-step workflow, authentic factory gallery with lightbox, quality approach |
| `/projects` | Static + client filter/modal | 27 reference applications, 6 filters, detail modal with keyboard navigation, hash deep links (`/projects#slug`) |
| `/news` | Dynamic (query filter) | 5 articles with category filters and featured lead article |
| `/news/[slug]` | SSG ×5 | Editorial article, related articles, Article JSON-LD |
| `/contact` | Static + client form | Contact details, inquiry form (prefill via `?product=` / `?intent=quote`), location panel, FAQ; no map until a street address is verified |
| `/credits` | Static | Image credits and licensing record |
| `/sitemap.xml`, `/robots.txt` | Static | 123 sitemap URLs (static pages, filter landing URLs, 100 products, 5 articles) |
| any unknown path | 404 | Custom on-brand 404 page |
| `POST /api/inquiry` | Dynamic | Inquiry validation, honeypot, rate limit (8 / 10 min / IP), JSONL storage, optional webhook |

---

## Content & authenticity

- **Brand:** The original BaoTian logo (宝田石业 / Guang Dong Bao Tian) was extracted from page 1 of the PDF (`public/assets/brand/baotian-logo-original.png`). Transparent and light-wordmark variants were derived without changing shapes, proportions or emblem colours. The logo is used in the header, mobile menu, footer and favicons.
- **Company facts:** Only what the PDF states is published: established 2014; factory in Yun'an District, Yunfu City, Guangdong; 10+ years in stone processing, sales and decoration; imported & domestic granite and marble; luxury stone and sintered slab; custom processing; hotline 185 0766 1416.
- **Products:** All 100 swatches were cropped from the embedded 4762 × 2154 spreads of pages 2–4. Names use the PDF's Chinese labels alongside English/transliterated names. The PDF does not give origins, dimensions, finishes, water absorption or density, so product pages do not invent them; they state clearly what is confirmed per order and offer a data sheet on request.
- **Reference applications:** The 27 project cards use only the client's "部分案例展示" photos from pages 5–6. The PDF does not name projects, so they are titled by application + material and explicitly labelled "Reference application · company profile". No stock image is ever shown as BaoTian's work, factory or inventory.
- **Factory gallery:** Only the three authentic photos from page 6 are used.
- **Stock photography:** Seven Unsplash images provide architectural/atmosphere backgrounds and are labelled "Atmosphere image · stock" wherever they appear as application cards. Full records are in [docs/assets-and-licensing.md](docs/assets-and-licensing.md) and on `/credits`.
- **News:** The five articles are original editorial content written for this site around the PDF's facts and general stone knowledge; publication dates (Oct–Dec 2026) are editorial dates, not company announcements.
- **Mission & vision / workflow copy:** Clearly framed as based on the company profile or as a typical workflow; no certifications, client counts, export figures or capacity numbers are claimed.

---

## Inquiry form & contact details

- Fields: Full Name*, Company Name, Email*, Country*, Phone / WhatsApp, Product Interest*, Estimated Quantity, Message* (+ hidden honeypot).
- Client-side validation on blur/submit with inline messages; server-side validation mirrors the rules; success state shows a reference (`BT-YYYYMMDD-XXXX`) and allows another inquiry.
- Product pages and "Request A Quote" links pass `?product=<slug>` or `?intent=quote` to prefill the form.
- **Contact configuration lives in `src/data/company.ts`:** `contact.email`, `contact.whatsapp` and `contact.wechat` are `null` because the PDF only provides the service hotline. When the client supplies verified details, set them there:
  - `email` → mailto links appear in the footer and contact page.
  - `whatsapp` → a `wa.me` card appears automatically on the contact page (kept hidden until a verified number is provided, as required).
- **Google Maps is intentionally omitted** — the PDF gives only the district-level factory location. The contact page says visits are by appointment and that a street-level map will be added once the full address is confirmed.
- The hotline is shown as a call link (`tel:+8618507661416`); it is not labelled WhatsApp or WeChat because the PDF only calls it 服务热线 (service hotline).

See [docs/missing-information.md](docs/missing-information.md) for everything awaiting client confirmation.

---

## Deploying on Linux hosts with glibc < 2.29

Next.js 16's default Turbopack build and the native `@next/swc-linux-x64-gnu` binary require **glibc ≥ 2.29**. On older hosts (e.g. CentOS 7, some shared hosting/containers) the native binary fails to load, which breaks the default Turbopack build. This project is pre-configured to build on such hosts:

1. **Config is plain JS (`next.config.mjs`)** — no TypeScript config transpilation is needed at build time.
2. **Build uses webpack (`next build --webpack`)** — Turbopack has no WebAssembly build, but SWC (used by webpack) does. Next.js automatically falls back to the WASM SWC bindings when the native binary cannot load.
3. **WASM fallback is installed and pre-staged** — `@next/swc-wasm-nodejs@16.5.1` is declared in `optionalDependencies`, and the `postinstall` hook copies it to `node_modules/next/wasm/@next/swc-wasm-nodejs`, which is where Next.js looks for WASM bindings. No registry download is needed during `next build`.
4. **Invalid `NEXT_PUBLIC_SITE_URL` values never crash the build** — `src/lib/seo.ts` validates the value and falls back to `https://www.baotianstone.com` with a `[seo] Ignoring invalid NEXT_PUBLIC_SITE_URL=...` warning. If you see that warning in a hosting build log, replace the variable in the hosting panel with the real site URL (e.g. `https://your-domain.com`) or delete it.

> Do **not** delete `*.next.config.mjs` / `<hash>.next.config.*` files during the build: hosting panels such as Hostinger generate a hashed config module next to a small `next.config.mjs` wrapper during staging. Leave those files alone.

**Deploy steps on the server:**

```bash
git pull
rm -rf node_modules .next                 # clean old install/build
npm install                               # runs postinstall → stages WASM SWC fallback
npm run build                             # next build --webpack
npm run start                             # or: pm2 start npm --name baotian -- start
```

Expected `npm install` log line: `[setup-wasm-fallback] staged @next/swc-wasm-nodejs for glibc fallback → node_modules/next/wasm/@next/swc-wasm-nodejs`.

**Verification:** this repository was built locally with the native SWC disabled (`NEXT_TEST_WASM=1 npx next build --webpack`), forcing only the WASM bindings — the full build succeeded and generated all 118 pages. If the host still complains about GLIBC after these steps, confirm the build really uses `--webpack` (not Turbopack) and that `node_modules/next/wasm/@next/swc-wasm-nodejs/wasm.js` exists; otherwise ask the host to upgrade glibc to 2.29+ or move to a `node:20-bookworm`-based container.

For local development on an affected host use `npm run dev:webpack`; on normal machines `npm run dev` (Turbopack) is fine.

## SEO & performance

- Per-page unique titles and meta descriptions, canonical URLs, Open Graph + Twitter cards, `metadataBase`, semantic H1–H3 hierarchy, descriptive alt text, internal linking, clean slugs.
- JSON-LD: `Organization`, `WebSite` (site-wide), `BreadcrumbList` (all inner pages), `Product` (product pages), `Article` (news pages), `CollectionPage`/`ItemList` (products), `FAQ` content on the contact page (plain HTML).
- 118 pages pre-rendered at build time; all images served locally with explicit dimensions, `loading="lazy"` below the fold, `decoding="async"`, hero images eager/high priority.
- Self-hosted fonts, no third-party scripts, no cookies/analytics by default.
- `Cache-Control` headers for `/assets/*`; `poweredByHeader` disabled.

---

## Deliverables index

| # | Deliverable | Where |
| --- | --- | --- |
| 1 | Complete website source code | This repository (`src/`, `public/`, `scripts/`, config files) |
| 2 | Company information summary extracted from the PDF | [docs/company-information.md](docs/company-information.md) |
| 3 | Extracted BaoTian logo files | `public/assets/brand/` (original, transparent, light, emblem, icons) |
| 4 | Downloaded / extracted image assets | `public/assets/images/{products,categories,factory,projects,stock,textures}/` |
| 5 | Image source URLs & licensing records | [docs/assets-and-licensing.md](docs/assets-and-licensing.md), `/credits`, `docs/assets-manifest.json` |
| 6 | Complete website page list | [docs/pages-and-features.md](docs/pages-and-features.md) and the table above |
| 7 | Product categories & data structure | [docs/pages-and-features.md](docs/pages-and-features.md#product-data-structure), `src/data/products.ts`, `src/data/products.json` |
| 8 | Implemented features | [docs/pages-and-features.md](docs/pages-and-features.md#implemented-features) |
| 9 | Missing information requiring client confirmation | [docs/missing-information.md](docs/missing-information.md) |
| 10 | Local development & startup instructions | This README |
| — | QA report (32/32 checks against the production build) | [docs/QA-REPORT.md](docs/QA-REPORT.md) |

---

## Known limitations / notes before launch

1. Replace `NEXT_PUBLIC_SITE_URL` with the real domain; the current fallback (`https://www.baotianstone.com`) is a placeholder used for canonical URLs and JSON-LD.
2. Add the verified inquiry email and (if available) WhatsApp/WeChat number in `src/data/company.ts`; optionally wire `INQUIRY_WEBHOOK_URL` for email/CRM delivery.
3. Confirm the English legal company name, full factory street address (for maps) and whether the hotline accepts WhatsApp.
4. Stock photographer names for the Unsplash CDN IDs could not be resolved automatically (Unsplash photo pages were unreachable from the build network); IDs are recorded on `/credits` so credits can be completed from unsplash.com. Attribution is not required by the Unsplash License.
5. Swatches and case photos are limited by the PDF's embedded image resolution (swatches ≈ 170 px, case tiles ≈ 200–400 px). They were upscaled cleanly for the web; if the client has original photography, replace files in `public/assets/images/` with the same filenames (or at higher resolution) for maximum sharpness.
6. The `/news` listing is server-rendered on demand because of its `?category=` filter; all other content pages are static.
7. The QA test leaves sample records in `data/inquiries/inquiries.jsonl`; delete that file before going live.
