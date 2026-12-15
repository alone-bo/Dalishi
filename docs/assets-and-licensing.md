# Asset Sources & Licensing Record

This document records every image and visual asset used on the BaoTian website, where it came from, how it is licensed, and — critically — whether it is authentic BaoTian material or general stock photography.

A machine-readable version is available at [`docs/assets-manifest.json`](assets-manifest.json).

---

## 1. Authenticity rules applied

1. **Client materials are never replaced by stock or AI imagery.** Brand logo, material swatches, factory photos and application references are all extracted from `宝田公司简介2026.pdf`.
2. **Stock photography is atmosphere only.** It is used for hero backgrounds and for two application-category cards where no authentic image of that building type exists. Those cards carry the visible label **"Atmosphere image · stock"**.
3. **Stock images are never presented as BaoTian's factory, equipment, inventory or completed projects.** No stock image appears in the factory gallery, case references, product catalogue or manufacturing pages.
4. **No AI-generated imagery is used anywhere.**
5. **No images were copied from competing stone companies, Google Images or unverified sources.**
6. **No watermarked images.**
7. All assets are downloaded locally and served from `public/assets/` — the site makes no runtime requests to external image hosts.

---

## 2. Brand assets (extracted from the PDF)

| File | Source | Processing | License / rights |
| --- | --- | --- | --- |
| `public/assets/brand/baotian-logo-original.png` | PDF page 1, embedded image xref 110, 345 × 148 px | Unaltered byte-for-byte extraction | Client-supplied brand asset, used with client authorization |
| `public/assets/brand/baotian-logo-transparent.png` | Derived from original | Marble paper background matted out; anti-aliased edges decontaminated; artwork cropped; 2× Lanczos upscale (684 × 294); shape, proportions and emblem colours untouched | Derived from client asset |
| `public/assets/brand/baotian-logo-light.png` | Derived from transparent version | Wordmark (right of emblem) recoloured to off-white `#F6F5F1` for dark backgrounds; emblem unchanged | Derived from client asset |
| `public/assets/brand/baotian-mark.png` | Derived from transparent version | Emblem-only crop (164 × 276) | Derived from client asset |
| `public/assets/brand/icon.png`, `apple-icon.png`, `favicon-32.png` | Derived from emblem | Square padded icons (64, 180, 32 px) | Derived from client asset |

Generation script: `scripts/process_logo.py`. Note: the PDF contains no vector logo; the embedded 345 × 148 PNG is the highest-resolution original available. No redesign or AI generation was used.

---

## 3. Company profile imagery (authentic client material)

Source file: `宝田公司简介2026.pdf`. The embedded spreads were extracted at native resolution (`_analysis/raw/p2_x10_sm9.png` for pages 2–4, 4762 × 2154; `_analysis/raw/p5_x53_sm54.png` for pages 5–6, 4762 × 2154), then cropped with `scripts/build_assets.py`.

| Destination | Count | PDF source | Extraction / processing | Website usage |
| --- | --- | --- | --- | --- |
| `public/assets/images/products/*.jpg` | 100 | Pages 2–4: 天然花岗岩石, 黑白色石, 米黄灰石, 水刀拼花马赛克石英石, 奢石山水画岩板 | Each swatch cropped from the embedded spread and composed onto an 800 × 600 warm-paper "specimen" card with soft shadow; 1.8×–6× Lanczos upscale + light unsharp mask (source swatches are 174–427 px natively) | Product catalogue, detail pages, related products, homepage featured materials |
| `public/assets/images/products/mosaic-tiles-detail-1.jpg`, `-2.jpg`, `waterjet-medallion-detail-1.jpg` | 3 | Page 3 mosaic collage and waterjet pattern sheet | Sub-crops composed as specimen cards | Product detail galleries |
| `public/assets/images/categories/{granite,marble,luxury,craft}.jpg` | 4 | Swatches and workshop photos from pages 2–6 | In-house material-board compositions (1000 × 1250) built from authentic swatches with shadows and paper/ink backgrounds | Category cards, navigation dropdown, news & contact visuals |
| `public/assets/images/factory/factory-building.jpg`, `factory-waterjet-medallions.jpg`, `factory-workshop.jpg` | 3 | Page 6 company introduction (公司简介) | Cropped, upscaled to 1400 px wide with unsharp mask | Home intro & manufacturing sections, About, Manufacturing hero & gallery |
| `public/assets/images/projects/*.jpg` | 27 | Pages 5–6 selected cases (部分案例展示) | Individual photo tiles cropped from the collage rows, upscaled to 1200 px wide with unsharp mask | Projects page (reference applications), homepage applications & case teasers, contact location panel |
| `public/assets/images/textures/cover-stone-pattern.jpg` | 1 | Page 1 cover artwork (diagonal stone-tile background, text-free region) | Cropped and upscaled to 1400 px wide | Decorative background behind CTA sections |

**Rights:** all items in this section are the client's own company-profile materials, used with the client's authorization for its own website. **Resolution caveat:** source tiles are small (swatches ≈ 170 px; application tiles ≈ 200–400 px; factory photos ≈ 250–580 px). They were upscaled as cleanly as possible; if higher-resolution originals exist, drop-in replacements with identical filenames will improve sharpness without code changes.

> The PDF's case pages do not name projects, locations or years. The website labels every case image as a "Reference application · company profile" and uses descriptive titles. See `src/data/projects.ts`.

---

## 4. Free stock photography (Unsplash)

- **Platform:** [Unsplash](https://unsplash.com)
- **License:** [Unsplash License](https://unsplash.com/license) — free for commercial and non-commercial use, no permission needed; attribution not required but appreciated. Images may not be sold unmodified or used to build a competing service.
- **Source URL pattern:** `https://images.unsplash.com/photo-<id>?w=<width>&q=<quality>&fm=jpg&fit=max` (downloaded once, served locally from `public/assets/images/stock/`).
- **Authors:** Unsplash photo pages (`unsplash.com/photos/...`) were not reachable from the build network (bot protection / connectivity), so photographer display names could not be resolved automatically for these CDN IDs. The IDs and CDN source URLs are recorded below and on `/credits`; the client can look up each ID on Unsplash to add photographer credits if desired. **No author names have been guessed.**

| Local file | Unsplash CDN ID | Source URL | Dimensions | Used on | Status |
| --- | --- | --- | --- | --- | --- |
| `hero-architecture.jpg` | `photo-1487958449943-2429e8be8625` | https://images.unsplash.com/photo-1487958449943-2429e8be8625 | 2600 × 1733 | Homepage hero background; Credits page hero | Used |
| `interior-living-stone.jpg` | `photo-1600607687939-ce8a6c25118c` | https://images.unsplash.com/photo-1600607687939-ce8a6c25118c | 1800 × 1224 | About page hero background | Used |
| `marble-texture-white.jpg` | `photo-1586075010923-2dd4570fb338` | https://images.unsplash.com/photo-1586075010923-2dd4570fb338 | 2200 × 3300 | Products page hero; 404 background | Used |
| `hotel-resort-exterior.jpg` | `photo-1542314831-068cd1dbfeeb` | https://images.unsplash.com/photo-1542314831-068cd1dbfeeb | 1800 × 1200 | Projects page hero; Home applications card "Hotels & Hospitality" | Used |
| `villa-modern-dusk.jpg` | `photo-1600585154340-be6161a56a0c` | https://images.unsplash.com/photo-1600585154340-be6161a56a0c | 1800 × 1200 | Home applications card "Residential Buildings" | Used |
| `bathroom-marble-grey.jpg` | `photo-1604709177225-055f99402ea3` | https://images.unsplash.com/photo-1604709177225-055f99402ea3 | 1800 × 1200 | News page hero background | Used |
| `kitchen-stone-island.jpg` | `photo-1600607687920-4e2a09cf159d` | https://images.unsplash.com/photo-1600607687920-4e2a09cf159d | 1800 × 1200 | Contact page hero background | Used |
| `hotel-exterior-pool.jpg` | `photo-1564501049412-61c2a3083791` | https://images.unsplash.com/photo-1564501049412-61c2a3083791 | 1800 × 1013 | — | Downloaded, not used |
| `villa-dark-dusk.jpg` | `photo-1600585153490-76fb20a32601` | https://images.unsplash.com/photo-1600585153490-76fb20a32601 | 1800 × 1200 | — | Downloaded, not used |
| `bathroom-marble-white.jpg` | `photo-1600566752355-35792bedcfea` | https://images.unsplash.com/photo-1600566752355-35792bedcfea | 1800 × 2700 | — | Downloaded, not used |
| `hotel-suite.jpg` | `photo-1578683010236-d716f9a3f461` | https://images.unsplash.com/photo-1578683010236-d716f9a3f461 | 1800 × 1200 | — | Downloaded, not used |
| `warehouse-factory.jpg` | `photo-1587293852726-70cdb56c2866` | https://images.unsplash.com/photo-1587293852726-70cdb56c2866 | 1800 × 1198 | — | Downloaded, **not used** (stock factory — must not be shown as BaoTian's facility) |
| `resort-pool-mountain.jpg` | `photo-1445019980597-93fa8acb246c` | https://images.unsplash.com/photo-1445019980597-93fa8acb246c | 1800 × 1196 | — | Downloaded, not used |

Search queries used to identify candidates: marble slab / marble interior / granite / quarry / hotel lobby / bathroom marble / kitchen stone island / modern villa / resort exterior / stone factory (via web search; candidate thumbnails were visually reviewed before selection). No Pexels or Pixabay assets were used: both sites' CDNs were unreachable from the build environment. Every stock image included was opened and visually verified.

**Why the list has more files than the site uses:** six images were downloaded as candidates during research and retained in `/assets/images/stock/` as a spare library. They are documented here for transparency. They can be deleted or used later; if used, keep the same labelling rules (never as BaoTian's own facility/project) and add them to `src/data/company.ts` with `imageKind: "stock"`.

---

## 5. Fonts & icons

| Asset | Source | License | Distribution |
| --- | --- | --- | --- |
| Cormorant Garamond (400, 500, 600, 400 italic) | `@fontsource/cormorant-garamond` (Christian Thalmann / Catharsis Fonts) | SIL Open Font License 1.1 | Self-hosted via npm package, bundled by Next.js |
| Manrope Variable | `@fontsource-variable/manrope` (Mikhail Sharanda) | SIL Open Font License 1.1 | Self-hosted |
| Lucide icons | `lucide-react` | ISC License | Tree-shaken React components |
| Chinese glyphs | Visitor's system CJK font stack | System fonts | No webfont downloaded |

---

## 6. Pre-launch checks for the client

- [ ] Confirm the logo variants meet brand guidelines (original supplied as raster only).
- [ ] If desired, add Unsplash photographer credits on `/credits` using the IDs above.
- [ ] Replace any low-resolution crops with original high-resolution photography where available (same filenames).
- [ ] Confirm that all client-profile images are cleared for public web use (assumed authorized as client-supplied materials).
- [ ] Remove unused stock files if a minimal deployment footprint is preferred.
