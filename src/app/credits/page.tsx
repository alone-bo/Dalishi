import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/common/PageHero";
import Reveal from "@/components/common/Reveal";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Image Credits & Licensing",
  description:
    "Source and licensing record for the imagery used on the BaoTian website: original brand logo and company-profile photography from BaoTian's 2026 company profile, plus free stock photography from Unsplash.",
  path: "/credits",
});

const stockImages = [
  { file: "hero-architecture.jpg", id: "photo-1487958449943-2429e8be8625", used: "Homepage hero background", w: 2600 },
  { file: "interior-living-stone.jpg", id: "photo-1600607687939-ce8a6c25118c", used: "About page hero background", w: 1800 },
  { file: "marble-texture-white.jpg", id: "photo-1586075010923-2dd4570fb338", used: "Products page hero; 404 background", w: 2200 },
  { file: "hotel-resort-exterior.jpg", id: "photo-1542314831-068cd1dbfeeb", used: "Projects page hero; Homepage applications card (Hotels & Hospitality)", w: 1800 },
  { file: "villa-modern-dusk.jpg", id: "photo-1600585154340-be6161a56a0c", used: "Homepage applications card (Residential Buildings)", w: 1800 },
  { file: "bathroom-marble-grey.jpg", id: "photo-1604709177225-055f99402ea3", used: "News page hero background", w: 1800 },
  { file: "kitchen-stone-island.jpg", id: "photo-1600607687920-4e2a09cf159d", used: "Contact page hero background", w: 1800 },
  { file: "hotel-exterior-pool.jpg", id: "photo-1564501049412-61c2a3083791", used: "Downloaded — not currently used", w: 1800 },
  { file: "villa-dark-dusk.jpg", id: "photo-1600585153490-76fb20a32601", used: "Downloaded — not currently used", w: 1800 },
  { file: "bathroom-marble-white.jpg", id: "photo-1600566752355-35792bedcfea", used: "Downloaded — not currently used", w: 1800 },
  { file: "hotel-suite.jpg", id: "photo-1578683010236-d716f9a3f461", used: "Downloaded — not currently used", w: 1800 },
  { file: "warehouse-factory.jpg", id: "photo-1587293852726-70cdb56c2866", used: "Downloaded — not currently used (not presented as a BaoTian facility)", w: 1800 },
  { file: "resort-pool-mountain.jpg", id: "photo-1445019980597-93fa8acb246c", used: "Downloaded — not currently used", w: 1800 },
];

export default function CreditsPage() {
  return (
    <>
      <PageHero
        eyebrow="Transparency"
        title={
          <>
            Image credits &amp; <em className="font-normal italic text-paper/88">licensing.</em>
          </>
        }
        description="Where every image on this website comes from, how it may be used, and how stock photography is kept separate from BaoTian's own company materials."
        image="/assets/images/stock/hero-architecture.jpg"
        imageAlt="Contemporary white architectural facade against the sky"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Image Credits", path: "/credits" },
        ]}
      />

      <section className="bg-paper py-20 md:py-28">
        <div className="container-x max-w-5xl">
          <Reveal>
            <span className="eyebrow">Authenticity Statement</span>
            <h2 className="section-title mt-5">
              Client materials and stock imagery, <em>clearly separated.</em>
            </h2>
            <div className="mt-6 space-y-4 leading-relaxed text-ink/70">
              <p>
                All brand, product-swatch, factory and application-reference images on this website are reproduced from
                the client&apos;s own company profile PDF (<span lang="zh-CN">宝田公司简介2026.pdf</span>) supplied by
                Guangdong Baotian Construction Engineering Co., Ltd. They are used with the client&apos;s authorization
                and are never replaced with stock or AI-generated imagery.
              </p>
              <p>
                A small number of stock photographs from Unsplash are used for general architectural atmosphere and
                application inspiration only. They are labelled in the interface (&ldquo;Atmosphere image ·
                stock&rdquo;) wherever they could be mistaken for company materials, and they are never presented as
                BaoTian&apos;s factory, equipment, inventory or completed projects.
              </p>
            </div>
          </Reveal>

          <Reveal className="mt-14">
            <h3 className="font-display text-[2rem]">1. Brand assets</h3>
            <div className="mt-4 overflow-x-auto border border-ink/10">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead className="bg-paper-deep/60 text-[0.64rem] font-semibold tracking-[0.16em] text-ink/50 uppercase">
                  <tr>
                    <th className="px-5 py-3">File</th>
                    <th className="px-5 py-3">Source</th>
                    <th className="px-5 py-3">Notes</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ink/10 text-ink/72">
                  <tr>
                    <td className="px-5 py-4 font-medium">baotian-logo-original.png</td>
                    <td className="px-5 py-4">Company profile PDF, page 1 (embedded logo image, 345 × 148 px)</td>
                    <td className="px-5 py-4">Unaltered original extraction — archived as supplied.</td>
                  </tr>
                  <tr>
                    <td className="px-5 py-4 font-medium">baotian-logo-transparent.png</td>
                    <td className="px-5 py-4">Derived from the original extraction</td>
                    <td className="px-5 py-4">Page background removed; shapes, proportions and emblem colours unchanged; 3× upscale for web display.</td>
                  </tr>
                  <tr>
                    <td className="px-5 py-4 font-medium">baotian-logo-light.png</td>
                    <td className="px-5 py-4">Derived from the original extraction</td>
                    <td className="px-5 py-4">Dark wordmark re-coloured to off-white for dark backgrounds; emblem unchanged.</td>
                  </tr>
                  <tr>
                    <td className="px-5 py-4 font-medium">baotian-mark.png, icon.png, apple-icon.png, favicon-32.png</td>
                    <td className="px-5 py-4">Derived from the original emblem</td>
                    <td className="px-5 py-4">Emblem-only crops for browser icons and compact placements.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </Reveal>

          <Reveal className="mt-14">
            <h3 className="font-display text-[2rem]">2. Company profile imagery</h3>
            <div className="mt-4 overflow-x-auto border border-ink/10">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead className="bg-paper-deep/60 text-[0.64rem] font-semibold tracking-[0.16em] text-ink/50 uppercase">
                  <tr>
                    <th className="px-5 py-3">Location on site</th>
                    <th className="px-5 py-3">Source in PDF</th>
                    <th className="px-5 py-3">Rights</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ink/10 text-ink/72">
                  <tr>
                    <td className="px-5 py-4 font-medium">/assets/images/products/ (100 material images)</td>
                    <td className="px-5 py-4">Pages 2–4: selected materials display (天然花岗岩石, 黑白色石, 米黄灰石, 米黄灰石, 水刀拼花马赛克石英石, 奢石山水画岩板) — embedded 4762 × 2154 spreads</td>
                    <td className="px-5 py-4">Client-supplied company profile; used with client authorization.</td>
                  </tr>
                  <tr>
                    <td className="px-5 py-4 font-medium">/assets/images/projects/ (27 reference images)</td>
                    <td className="px-5 py-4">Pages 5–6: selected cases display (部分案例展示) — interior and exterior applications</td>
                    <td className="px-5 py-4">Client-supplied company profile; presented as reference applications, not named contracts.</td>
                  </tr>
                  <tr>
                    <td className="px-5 py-4 font-medium">/assets/images/factory/ (3 photographs)</td>
                    <td className="px-5 py-4">Page 6: company introduction (company building, waterjet medallion floor, workshop interior)</td>
                    <td className="px-5 py-4">Client-supplied company profile; used with client authorization.</td>
                  </tr>
                  <tr>
                    <td className="px-5 py-4 font-medium">/assets/images/categories/ (4 material boards)</td>
                    <td className="px-5 py-4">Composed in-house from the company profile swatches and workshop photos</td>
                    <td className="px-5 py-4">Derived from client-supplied materials.</td>
                  </tr>
                  <tr>
                    <td className="px-5 py-4 font-medium">/assets/images/textures/cover-stone-pattern.jpg</td>
                    <td className="px-5 py-4">Page 1 cover artwork (diagonal stone tile background, right-hand region)</td>
                    <td className="px-5 py-4">Client-supplied company profile.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </Reveal>

          <Reveal className="mt-14">
            <h3 className="font-display text-[2rem]">3. Stock photography (Unsplash)</h3>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink/60">
              Source platform: <span className="font-medium text-ink/80">Unsplash</span> (
              <a href="https://unsplash.com" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-brass">
                unsplash.com
              </a>
              ). All images below are served from Unsplash&apos;s image CDN and are covered by the{" "}
              <a href="https://unsplash.com/license" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-brass">
                Unsplash License
              </a>
              : free to use for commercial and non-commercial purposes without permission; attribution is not required
              but is appreciated. Images were downloaded and are served locally from{" "}
              <code className="rounded bg-paper-deep px-1.5 py-0.5 text-xs">/assets/images/stock/</code>.
            </p>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink/60">
              Photographer names for these CDN IDs could not be resolved automatically because Unsplash photo pages
              were not reachable from the build environment; the original image IDs are recorded below so each photo
              can be traced and credited on Unsplash. Before launch, the client may wish to add photographer credits
              from the corresponding Unsplash pages.
            </p>
            <div className="mt-5 overflow-x-auto border border-ink/10">
              <table className="w-full min-w-[760px] text-left text-sm">
                <thead className="bg-paper-deep/60 text-[0.64rem] font-semibold tracking-[0.16em] text-ink/50 uppercase">
                  <tr>
                    <th className="px-5 py-3">Local file</th>
                    <th className="px-5 py-3">Source (Unsplash CDN ID)</th>
                    <th className="px-5 py-3">Use on site</th>
                    <th className="px-5 py-3">License</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ink/10 text-ink/72">
                  {stockImages.map((img) => (
                    <tr key={img.file}>
                      <td className="px-5 py-3.5 font-medium">{img.file}</td>
                      <td className="px-5 py-3.5">
                        <a
                          href={`https://images.unsplash.com/${img.id}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="break-all font-mono text-xs underline decoration-ink/20 underline-offset-2 hover:text-brass"
                        >
                          {img.id}
                        </a>
                      </td>
                      <td className="px-5 py-3.5">{img.used}</td>
                      <td className="px-5 py-3.5 whitespace-nowrap">Unsplash License</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>

          <Reveal className="mt-14">
            <h3 className="font-display text-[2rem]">4. Fonts &amp; icons</h3>
            <ul className="mt-4 space-y-2 text-sm leading-relaxed text-ink/65">
              <li>
                <span className="font-medium text-ink/85">Cormorant Garamond</span> — display typeface by Christian Thalmann / Catharsis Fonts, SIL Open Font License 1.1, self-hosted via @fontsource.
              </li>
              <li>
                <span className="font-medium text-ink/85">Manrope</span> — interface typeface by Mikhail Sharanda, SIL Open Font License 1.1, self-hosted via @fontsource-variable.
              </li>
              <li>
                <span className="font-medium text-ink/85">Lucide Icons</span> — interface icons, ISC License, via lucide-react.
              </li>
              <li>
                <span className="font-medium text-ink/85">Chinese text</span> — rendered using the visitor&apos;s system CJK fonts (no web font downloaded).
              </li>
            </ul>
          </Reveal>

          <Reveal className="mt-14 border-t border-ink/10 pt-8">
            <Link href="/" className="link-arrow">
              Back to Home
              <span aria-hidden>→</span>
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
