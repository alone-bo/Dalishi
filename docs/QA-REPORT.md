# QA Report — Production Build

**Date:** 2026-12-15  
**Build:** `npm run build` — Next.js 16.5.1 (`next build --webpack`), 118 static pages generated; also verified with the WASM-only SWC fallback (`NEXT_TEST_WASM=1 npx next build --webpack`) for older-glibc hosts  
**Server:** `npm run start -- -p 3100` (production mode)  
**Tool:** `scripts/qa.mjs` — Playwright driving headless Google Chrome (desktop 1440×900, tablet 768×900, mobile 390×844)

**Result:** 32/32 passed, 0 failed · console/page errors: 0 · TypeScript check clean

## Checks performed

| # | Check | Result | Evidence |
| --- | --- | --- | --- |
| 1 | Home: products dropdown opens with 4 categories | ✅ PASS | opacity=1 count=4 |
| 2 | Home: Escape closes dropdown | ✅ PASS | aria-expanded=false |
| 3 | Home: header switches to solid on scroll | ✅ PASS |  |
| 4 | Home: category card navigates to filtered products | ✅ PASS | http://localhost:3100/products?category=granite |
| 5 | Products: granite filter shows 25 | ✅ PASS | Showing 25 of 100 selected materials |
| 6 | Products: marble filter shows 39 with subcategory chips | ✅ PASS | Showing 39 of 100 selected materials; chips=1 |
| 7 | Products: subcategory filter shows 24 and syncs URL | ✅ PASS | Showing 24 of 100 selected materials \| http://localhost:3100/products?category=marble&sub=beige-grey |
| 8 | Products: search for 'pandora' returns 2 | ✅ PASS | Showing 2 of 100 selected materials for “pandora” |
| 9 | Products: clear filters restores 100 | ✅ PASS | Showing 100 of 100 selected materials |
| 10 | Product detail: lightbox opens | ✅ PASS |  |
| 11 | Product detail: Escape closes lightbox | ✅ PASS |  |
| 12 | Product → contact: form prefilled with product | ✅ PASS | http://localhost:3100/contact?product=angola-black-granite#inquiry value=product:angola-black-granite |
| 13 | Contact: empty submit shows validation errors | ✅ PASS | errors=5 |
| 14 | Contact: invalid email shows inline error | ✅ PASS | Please enter a valid email address, e.g. name@company.com. |
| 15 | Contact: valid submit shows success + reference | ✅ PASS | BT-20261215-DEFV |
| 16 | Contact: inquiry persisted to data/inquiries/inquiries.jsonl | ✅ PASS | d:\跃海融创科技有限公司\设计稿开发\BaoTian\data\inquiries\inquiries.jsonl |
| 17 | Contact: 'Send another inquiry' resets form | ✅ PASS |  |
| 18 | Projects: category filter shows 5 facades | ✅ PASS | Showing 5 reference applications in Facades & Entrances. cards=5 |
| 19 | Projects: details modal opens | ✅ PASS | Hotel Facade in Warm-Tone Stone |
| 20 | Projects: modal Next navigates | ✅ PASS | Hotel Facade in Warm-Tone Stone -> Porch with Carved Stone Columns |
| 21 | Projects: Escape closes modal | ✅ PASS |  |
| 22 | Projects: hash deep link opens matching case | ✅ PASS | Hotel Facade in Warm-Tone Stone |
| 23 | Manufacturing: factory gallery lightbox opens | ✅ PASS |  |
| 24 | News: category filter works | ✅ PASS | Stone Applications That Define Hotel & Villa Interiors |
| 25 | News: article detail loads | ✅ PASS | Stone Applications That Define Hotel & Villa Interiors |
| 26 | 404: custom page with 404 status | ✅ PASS | status=404 |
| 27 | Responsive 390px: no horizontal overflow | ✅ PASS | ok |
| 28 | Responsive 768px: no horizontal overflow | ✅ PASS | ok |
| 29 | Responsive 1440px: no horizontal overflow | ✅ PASS | ok |
| 30 | Mobile: menu → Granite shows 25 materials | ✅ PASS | http://localhost:3100/products?category=granite \| Showing 25 of 100 selected materials |
| 31 | Sitemap: all 123 URLs return 200 | ✅ PASS | 123 urls; ok |
| 32 | robots.txt references sitemap | ✅ PASS |  |

## What was verified manually (visual review)

- Full-page desktop screenshots of Home, About, Products, Product detail, Manufacturing, Projects, News, News article, Contact, Credits and 404, reviewed section by section.
- Mobile screenshots (390 × 844) of Home, mobile navigation (default + Products accordion expanded), Products, Product detail and Contact.
- Hero imagery, logo matting on light/dark surfaces, category material boards, product specimen cards, factory gallery crops, reference application crops (after coordinate refinement), dropdown mega-menu, product lightbox (portal fix), project detail modal and success state of the inquiry form.
- Console and failed-request monitoring during every QA flow: **0 errors** on all tested pages (the expected 404 response for the custom not-found check is excluded).

## Notes

- The QA script intentionally submits one test inquiry (`QA Test Buyer`, `qa.buyer@example.com`) to exercise the API. It is stored in `data/inquiries/inquiries.jsonl`; delete that file before going live.
- `/credits` and the production-only static metadata (canonical URLs, Open Graph, JSON-LD, sitemap, robots) were additionally inspected from the rendered production HTML.
- Sitemap crawl: 123 URLs (static pages, category/subcategory filter URLs, 100 products, 5 news articles) all returned HTTP 200.
