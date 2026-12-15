# Pages, Product Data & Implemented Features

## 1. Complete page list

| # | Page | Route | Rendering | Notes |
| --- | --- | --- | --- | --- |
| 1 | Home | `/` | Static | 11 sections as specified in the brief |
| 2 | About Us | `/about` | Static | Overview + original Chinese profile, at-a-glance facts, mission & vision, timeline, strengths, manufacturing preview, quality & documentation |
| 3 | Products (catalogue) | `/products` | Static shell + client filtering | 100 materials; category tabs, subcategory chips, text search, URL sync |
| 4 | Product detail ×100 | `/products/[slug]` | SSG (100 pages) | Gallery + lightbox, specs, ordering notes, applications, related materials, quote prefill, Product + Breadcrumb JSON-LD |
| 5 | Manufacturing | `/manufacturing` | Static | Overview, factory facts, 6 capabilities, 5-step workflow, equipment-capacity note, factory gallery + lightbox, quality & confirmation |
| 6 | Projects / Case references | `/projects` | Static + client filter/modal | 27 reference applications, 6 category filters, detail modal (keyboard + prev/next), hash deep links |
| 7 | News (listing) | `/news` | Dynamic (reads `?category=`) | Category chips, featured lead article, card grid, empty state |
| 8 | News article ×5 | `/news/[slug]` | SSG (5 pages) | Editorial layout, sticky-free prose, figure caption, related articles, Article + Breadcrumb JSON-LD |
| 9 | Contact Us | `/contact` | Static + client form | Contact info cards, inquiry form (Suspense-wrapped), location panel, FAQ accordion |
| 10 | Image credits & licensing | `/credits` | Static | Transparency record (linked from footer) |
| 11 | Custom 404 | any unknown path | Static, HTTP 404 | On-brand dark layout with escape links |
| 12 | Sitemap / robots | `/sitemap.xml`, `/robots.txt` | Static | 123 sitemap URLs |
| 13 | Inquiry API | `POST /api/inquiry` | Dynamic Route Handler | Validation, honeypot, rate limit, JSONL persistence, optional webhook |

Statically generated pages at build: **118** (Home, 8 other static pages + credits/404, 100 products, 5 news articles, robots, sitemap); `/news` and `/api/inquiry` are server-rendered on demand.

### Homepage sections (Section 01–11 from the brief)

| Brief section | Implementation | Component |
| --- | --- | --- |
| 01 Header | Fixed/sticky header: dark utility bar with hotline + location, original logo, Home/About/Products▾/Manufacturing/Projects/News/Contact + "Get A Quote"; transparent over hero on home, solid off-white after scroll; accessible products mega-dropdown with 4 category thumbnails; full-screen mobile drawer with Products accordion | `components/layout/Header.tsx` |
| 02 Hero Banner | Full-viewport architectural hero, H1 "Natural Stone. Timeless Architecture.", subtitle "Premium Granite & Marble Solutions for Global Projects.", CTAs "Explore Our Products" + "Request A Quote", verified fact strip (Est. 2014 · 10+ years · 4 families · 100 materials) | `components/home/Hero.tsx` |
| 03 Company Introduction | Editorial split intro from PDF copy, verified facts, 2 authentic factory photos labelled "Company profile", dark stat card, "About BaoTian" link | `components/home/HomeIntro.tsx` |
| 04 Product Categories | Asymmetric bento of 4 large image cards (Granite 25, Marble 39, Luxury Stone & Sintered Slab 27, Mosaic/Waterjet & Quartz 9) built from authentic material boards | `components/home/CategoryGrid.tsx` |
| 05 Featured Products | 8 curated materials across all families; image, name, Chinese name, stone type, colour, texture, short description, View Details, Request a Quote | `components/home/FeaturedProducts.tsx`, `products/ProductCard.tsx` |
| 06 Manufacturing Capabilities | Dark editorial section: intro from PDF, 4 numbered capability tiles (Material selection, Custom processing, Waterjet & inlay, Finished stonework), authentic 3-photo strip | `components/home/ManufacturingTeaser.tsx` |
| 07 Why Choose BaoTian | 6 genuine advantages from PDF (decade of expertise, imported & domestic supply, broad library, full-chain support, custom processing, interior & exterior applications) | `components/home/WhyBaoTian.tsx` |
| 08 Applications | 6 application cards (Residential, Commercial, Hotels & Hospitality, Interior Decoration, Exterior Facades, Landscape Architecture); stock images labelled "Atmosphere image · stock", PDF images labelled "Reference · company profile" | `components/home/ApplicationsGrid.tsx` |
| 09 Projects | 3 featured reference applications from the PDF with explicit disclosure note; links to `/projects` | `components/home/CasesTeaser.tsx` |
| 10 CTA Section | "Looking for a Reliable Natural Stone Partner?" with required description and Contact Us / Get A Quote buttons, cover-pattern background | `components/common/CTASection.tsx` |
| 11 Footer | Light logo, company intro, quick links, product categories, hotline, email status, district-level address, copyright, credits link | `components/layout/Footer.tsx` |

---

## 2. Product data structure

Products live in `src/data/products.json` (generated by `scripts/catalog.py`; the Python file is the editing source of truth so swatch crops and data stay in sync). `src/data/products.ts` adds types, category metadata and helper functions.

```ts
type Product = {
  slug: string;                 // URL slug, e.g. "angola-black-granite"
  name: string;                 // English display name
  chineseName: string;          // Original label from the PDF
  category: "granite" | "marble" | "luxury" | "craft";
  categoryName: string;         // Display label, e.g. "Luxury Stone & Sintered Slab"
  subcategory: string | null;   // marble: black-white | beige-grey
                                // craft: waterjet | mosaic | finished | quartz
                                // luxury slabs: luxury-tall | luxury-wide
  color: string;                // e.g. "Black with gold"
  colorFamily: string;          // black | white | grey | beige | brown | red | pink | blue | green | gold | multicolor
  texture: string;              // e.g. "Golden starlight speckle"
  shortDescription: string;     // 1–2 sentence card summary
  description: string[];        // 3 paragraphs for the detail page
  applications: string[];       // Typical applications (category-based, PDF-grounded)
  featured: boolean;            // Curated flag (23 flagged; homepage shows a hand-picked 8)
  image: string;                // /assets/images/products/<slug>.jpg
  gallery: string[];            // Extra detail images for mosaic / waterjet
  source: string;               // "BaoTian company profile (2026), selected materials display"
};
```

### Category structure and counts

| Category slug | Name | Chinese | Subcategories | Count |
| --- | --- | --- | --- | --- |
| `granite` | Granite | 天然花岗岩石 | — | 25 |
| `marble` | Marble | 大理石 | `black-white` Black & White Stone (黑白色石) — 15; `beige-grey` Beige & Grey Stone (米黄灰石) — 24 | 39 |
| `luxury` | Luxury Stone & Sintered Slab | 奢石 · 山水画 · 岩板 | `luxury-tall` (4 feature slabs), `luxury-wide` (3 wide slabs), circles (20) | 27 |
| `craft` | Mosaic, Waterjet & Quartz | 水刀拼花 · 马赛克 · 石英石 | `mosaic` (1), `waterjet` (1), `finished` (1), `quartz` (6) | 9 |
| **Total** | | | | **100** |

Helper API (`src/data/products.ts`): `categories`, `products`, `getCategory`, `getSubcategory`, `getProductBySlug`, `getProductsByCategory`, `getCategoryCount`, `getFeaturedProducts`, `getRelatedProducts` (same subcategory → same category → other categories), `productMetaLine`.

Other data modules:
- `src/data/company.ts` — facts, contact config, stats, 6 advantages, 6 application areas, factory images, pending info list.
- `src/data/projects.ts` — `CaseStudy[]` (27 entries: slug, title, category, stoneType, description, details[], image, alt, featured) + `projectCategories` (6 filters) + helpers.
- `src/data/news.ts` — `NewsArticle[]` (5 entries: slug, title, excerpt, category, date, readTime, cover, author, content blocks of type p/h2/list/quote) + helpers.
- `src/data/navigation.ts` — main nav, product mega-menu (derived from categories), footer links.

---

## 3. Implemented features

Mapping to the brief's Functional Requirements (§6):

| # | Requirement | Implementation |
| --- | --- | --- |
| 1 | Responsive header navigation | `Header.tsx`: fixed header, utility bar collapses on scroll, transparent→solid transition, desktop products dropdown (hover + click-pin + keyboard Escape/outside click), mobile full-screen drawer with accordion, body scroll lock, auto-close on route change |
| 2 | Product category filtering | `ProductExplorer.tsx`: category tabs (All + 4), marble/craft subcategory chips, debounce-free search across name/Chinese name/colour/texture/description, live result count, clear filters, empty state, URL query sync |
| 3 | Individual product detail pages | `src/app/products/[slug]/page.tsx`: 100 SSG pages, gallery, description, applications, ordering notes, related products, quote prefill |
| 4 | Related product recommendations | `getRelatedProducts()` — prioritises same subcategory, then same category, then other families; 4 cards on every product page |
| 5 | Inquiry form functionality | `InquiryForm.tsx` + `/api/inquiry`: required-field + format validation on blur/submit, inline errors, focus to first invalid field, loading state, error banner, success panel with reference number, reset, honeypot, server-side re-validation, rate limiting, JSONL persistence, optional webhook |
| 6 | WhatsApp contact entry point | Deliberately inactive while no verified number exists (`contact.whatsapp = null`); setting a verified number in `company.ts` automatically renders a wa.me card on the contact page. Hotline is shown only as a service hotline. |
| 7 | Email contact links | Conditional `mailto:` rendering wherever email is displayed; hidden/neutral "To be confirmed" state until a verified address is added, per the no-fabrication rule |
| 8 | Image preview / lightbox | `Lightbox.tsx` (portal to body, backdrop, counter, prev/next, captions, Escape/←/→ keys, scroll lock) used by ProductGallery and FactoryGallery; `ProjectExplorer` has a full detail modal with image, prev/next and keyboard support |
| 9 | Scroll animations | `Reveal.tsx` (IntersectionObserver, staggered delays, one-shot) + hero zoom, marquee, fade-up; fully disabled under `prefers-reduced-motion`; `<noscript>` fallback makes all content visible without JS |
| 10 | Responsive mobile navigation | Mobile drawer, accordion product menu, hotline + CTA footer; tested at 390 px and 768 px with zero horizontal overflow on all 10 checked routes |
| 11 | Basic SEO configuration | Per-page metadata, title template, canonical, OG/Twitter, keywords, semantic headings, alt text, internal links, clean URLs, JSON-LD (Organization, WebSite, BreadcrumbList, Product, Article, CollectionPage), sitemap.xml (123 URLs), robots.txt |
| 12 | Custom 404 page | `not-found.tsx`, returns HTTP 404, on-brand hero with links |
| 13 | Performance optimization | 118 pre-rendered pages, self-hosted fonts, no third-party scripts, local compressed images with dimensions, lazy loading below the fold, eager hero images (`fetchPriority="high"`), asset cache headers, small CSS/JS bundle |
| 14 | Image lazy loading | `loading="lazy"` + `decoding="async"` on all non-hero images; hero images eager |
| 15 | Consistent global design system | Tailwind 4 theme tokens (charcoal/paper/stone/warm grey/brass), Cormorant Garamond + Manrope, `.container-x`, `.eyebrow`, `.section-title`, `.btn` family, `.link-arrow`, `.reveal`, `.field-*`, `.noise`, `.bleed-x`, shared `SectionHeader`, `PageHero`, `Breadcrumbs`, `CTASection`, `Reveal` |

All buttons and interactive elements have working destinations/actions — no visual-only controls. Specifically verified: "Get A Quote" / "Request A Quote" (contact form with quote/product prefill), "Explore Our Products" (products), "About Us"/"About BaoTian", category cards and dropdown links (filtered products), application cards (projects), footer links, size links, footer quick links, FAQ accordions (native `<details>`), lightboxes, project modals.

---

## 4. Design system summary

| Token | Value | Use |
| --- | --- | --- |
| Graphite / Ink / Charcoal | `#111111` / `#171717` / `#252525` | Dark sections, footer, text, buttons |
| Paper / Paper deep / Sand | `#F6F5F1` / `#EDEAE3` / `#E3DFD6` | Page background, cards, chips |
| Stone / Warm grey | `#A5A29C` / `#D8D4CC` | Borders, secondary tones |
| Brass / Brass light | `#A8895C` / `#C9AD81` | Restrained accent (italic numbers, rule details) |
| Display type | Cormorant Garamond 400/500/600 + italic | H1–H3, pull quotes, numerals |
| Body type | Manrope Variable | Body, labels, buttons, nav |
| Radius | 0 px on cards/buttons/inputs | Architectural, material-library feel |
| Motion | `cubic-bezier(0.22, 1, 0.36, 1)`, 0.3–1.4 s | Reveals, image scale, hovers |

Layout patterns intentionally vary by page: editorial split (About overview), bento grid (categories), specimen library grid (products), numbered capability grid on dark (manufacturing), horizontal-step workflow, filterable case library with modal (projects), magazine-style listing + article prose (news), two-column form with dark location panel (contact).

---

## 5. Tests run

The automated QA script (`scripts/qa.mjs`) covers 32 checks against the production build: menu/dropdown, sticky header state, category/content navigation, all product filters + search + clear, lightbox + Escape, quote prefill, form validation (empty + bad email), valid submission + reference + file persistence + reset, project filters/modal/next/Escape/deep link, factory gallery lightbox, news category filter + article detail, 404 status, responsive overflow at 390/768/1440, mobile menu → filtered products → product page, sitemap crawl (123 URLs all 200), robots.txt, and zero console/page errors. Results: **32/32 passed** — see [QA-REPORT.md](QA-REPORT.md).
