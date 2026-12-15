# Missing Information — Client Confirmation Checklist

The client's company profile PDF (`宝田公司简介2026.pdf`) is a visual product/case brochure. It provides the brand, founding year, district-level location, a company introduction paragraph, material names/swatches and hotline — but many details a full B2B website normally carries are **not** in it. Nothing below has been invented on the website; each item is either hidden, marked "to be confirmed / on request", or shown in a neutral way. Please confirm these with the client before launch.

**Priority key:** 🔴 launch blocker · 🟠 strongly recommended before launch · 🟡 nice to have

---

## A. Contact & legal

| # | Item | Current handling on the site | Where to update | Priority |
| --- | --- | --- | --- | --- |
| A1 | **Verified inquiry email address** | Footer and contact page show "Email: To be confirmed" with guidance to use the form or hotline. No fake address is used. `contact.email = null`. | `src/data/company.ts` → `contact.email` (mailto links and labels update automatically) | 🔴 |
| A2 | **WhatsApp number (and whether the hotline is on WhatsApp / WeChat)** | WhatsApp entry point is **not activated**. The hotline is labelled only "Service hotline" (服务热线) and is not claimed to be WhatsApp. `contact.whatsapp = null`. | `src/data/company.ts` → `contact.whatsapp` (a wa.me card appears automatically once set) | 🟠 |
| A3 | **Full street address of factory / office** | Only "Yun'an District, Yunfu City, Guangdong Province, China" is shown (as in the PDF). Contact page says factory visits are by appointment and a street-level map will be added once confirmed. No Google Map. | `src/data/company.ts` → `contact.address`; add map embed to `src/app/contact/page.tsx` | 🟠 |
| A4 | **Official English legal company name** | Site uses "Guangdong Baotian Construction Engineering Co., Ltd." — a direct translation, explicitly noted as pending confirmation on the About page and in the README. | `src/data/company.ts` → `company.legalNameEn`, `legalNameNote`; footer, About, JSON-LD use it | 🟠 |
| A5 | **Official domain & social media profiles** | `NEXT_PUBLIC_SITE_URL` defaults to placeholder `https://www.baotianstone.com`. No social links are shown. | `.env.local`; footer/nav if social links are wanted | 🔴 (domain) / 🟡 (social) |
| A6 | **Business hours / response-time expectation** | FAQ and form say the team reviews every inquiry and replies; no specific hours or response SLA claimed. | `src/data/company.ts` → `contact.hours`; Contact page | 🟡 |

## B. Company profile, history & credentials

| # | Item | Current handling | Where to update | Priority |
| --- | --- | --- | --- | --- |
| B1 | **More history milestones** (founding month, expansions, new factory, equipment investments) | Timeline shows only 2014 → 2014–today (10+ years) → today, with a note that further milestones need confirmation. No milestones were invented. | `src/app/about/page.tsx` → `timeline` | 🟡 |
| B2 | **Certifications & quality-management documentation** (ISO, CE, SGS, test reports, QC process) | No certifications are claimed. About/Manufacturing/Product pages say material-specific data and documentation are provided on request and confirmed per material/order. | New section on `/about` or `/manufacturing`; JSON-LD `hasCredential` if applicable | 🟠 |
| B3 | **Team size, factory area, annual capacity, equipment list/models, tolerances** | Not stated. Manufacturing page has an explicit note: the profile doesn't publish machine models, workshop area or daily output — contact the team for current details. | `src/app/manufacturing/page.tsx` (Factory Facts / capabilities) | 🟡 |
| B4 | **Company photos beyond the 3 in the PDF** (production lines, CNC/waterjet machines, QC, loading, team, showroom) | Manufacturing and About galleries use only the 3 authentic PDF photos. No stock factory images are used. | Add files to `public/assets/images/factory/` and extend `factoryImages` in `src/data/company.ts` | 🟠 |
| B5 | **Company video** | No video is embedded. `public/assets/videos/` is reserved but empty. | Add file and embed in About/Manufacturing/Home | 🟡 |

## C. Products & technical data

| # | Item | Current handling | Where to update | Priority |
| --- | --- | --- | --- | --- |
| C1 | **English trade names & preferred spellings for all 100 materials** | English names are standard trade names (e.g. Black Galaxy, Fish Belly White), pinyin transliterations (Huangjinma, Langtaosha) or literal translations. Chinese labels are shown everywhere alongside. Some names are descriptive (e.g. "Blue Vein Sintered Slab", "Rose Gold Quartz", "Xin Lian Ka Fo Dong"). | `scripts/catalog.py` (source of truth) → `python scripts/catalog.py` regenerates `src/data/products.json` | 🟠 |
| C2 | **Stone origins / quarries** | Not stated per material. Product pages say origin is confirmed for the specific block/slab on request. | `scripts/catalog.py` add `origin` field; render in `src/app/products/[slug]/page.tsx` | 🟡 |
| C3 | **Technical specifications** (density, water absorption, compressive/flexural strength, abrasion, slip resistance) | No numeric values are published. "Technical data sheet provided on request." | Add per-product fields in `products.json`; show in the ordering/spec panel | 🟠 |
| C4 | **Standard dimensions, thicknesses, slab sizes** | Product pages say custom processing is available and dimensions are confirmed with the team. | Same as C3 | 🟠 |
| C5 | **Available surface finishes** (polished, honed, flamed, brushed, sandblasted, etc.) | Product pages say finish is agreed for the order; no specific finishes claimed. | Same as C3 | 🟠 |
| C6 | **Full product range beyond the 100 "selected materials"** | Site notes the library shows selected materials only and offers sourcing from the imported & domestic supply. | Add entries to `scripts/catalog.py` | 🟡 |
| C7 | **High-resolution product swatches / slab photos** (PDF swatches are ≈ 170 px) | Upscaled cleanly and presented as "specimen" cards; authenticity preserved. | Replace `public/assets/images/products/<slug>.jpg` with higher-res versions (same filenames) | 🟠 |
| C8 | **Additional products for the craft range** (individual mosaic SKUs, quartz codes, fireplace models) | Four categories with representative items; quartz has 6 named swatches. | Extend `CRAFT` in `scripts/catalog.py` | 🟡 |

## D. Projects & references

| # | Item | Current handling | Where to update | Priority |
| --- | --- | --- | --- | --- |
| D1 | **Named completed projects** (name, location, year, scope, materials, client permission) | 27 unnamed "Reference applications" from the PDF case pages; clearly labelled as such, not as named contracts. | Add entries to `src/data/projects.ts` (fields already support description, stone type, details, images) | 🟠 |
| D2 | **High-resolution project photography** (PDF tiles are ≈ 200–400 px) | Upscaled to 1200 px; acceptable for cards/modal, slightly soft at full width. | Replace files in `public/assets/images/projects/` with original photography | 🟠 |
| D3 | **Permission to publish client project photos / names** | Assumed client-authorized for its own profile imagery; named projects should be cleared. | — | 🟠 |
| D4 | **Testimonials / client logos** | None shown (none in PDF). | Add section when supplied | 🟡 |

## E. News & content

| # | Item | Current handling | Where to update | Priority |
| --- | --- | --- | --- | --- |
| E1 | **Company news, exhibitions, trade shows, new arrivals** | The 5 current articles are evergreen editorial pieces written for launch (stone knowledge, applications, supply chain, custom processing). Their dates (Oct–Dec 2026) are editorial, not company announcements. | `src/data/news.ts` | 🟡 |
| E2 | **Privacy policy / terms** | Not present (no cookies, analytics or data sharing beyond the inquiry form). If analytics/CRM is added, add a privacy policy and link it in the footer. | New route `src/app/privacy/page.tsx` | 🟠 (if analytics/CRM added) |
| E3 | **Google Analytics / Search Console / ads tracking IDs** | None installed. | Add via layout or tag manager; update privacy policy | 🟡 |

## F. Functional configuration

| # | Item | Current handling | Action | Priority |
| --- | --- | --- | --- | --- |
| F1 | **Where inquiry emails should be delivered** | API stores submissions in `data/inquiries/inquiries.jsonl` and logs to console. Email delivery is not configured. | Set `INQUIRY_WEBHOOK_URL` (Zapier/Make/n8n/CRM/email relay) or add an email provider (Resend/SendGrid/SES) to `src/app/api/inquiry/route.ts` and env vars | 🔴 |
| F2 | **Hosting target & writable storage** | Local JSONL file works on VPS/Node host with persistent disk. Serverless hosts need webhook or database. | Choose host; if serverless, rely on `INQUIRY_WEBHOOK_URL` | 🔴 |
| F3 | **Production domain / HTTPS / redirects (www vs apex)** | Canonical URLs follow `NEXT_PUBLIC_SITE_URL`. | Set env var, redeploy | 🔴 |
| F4 | **Unsplash photographer credits** | IDs recorded on `/credits`; attribution not required under the Unsplash License. | Optional: add photographer names from unsplash.com | 🟡 |

---

## Quick summary of what was NOT fabricated

- No email address, WhatsApp/WeChat number, street address, map coordinates, or social links
- No employee counts, factory area, output capacity, export statistics or customer numbers
- No certifications, awards, founding months or historical milestones
- No stone origins, technical values, standard sizes or finish claims
- No named projects, clients or locations for the case photos
- No stock image presented as BaoTian's facility, inventory or project
