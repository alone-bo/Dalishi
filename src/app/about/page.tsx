import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import PageHero from "@/components/common/PageHero";
import Reveal from "@/components/common/Reveal";
import SectionHeader from "@/components/common/SectionHeader";
import CTASection from "@/components/common/CTASection";
import JsonLd from "@/components/common/JsonLd";
import { advantages, company, factoryImages } from "@/data/company";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "About Us — Natural Stone Supplier & Manufacturer Since 2014",
  description:
    "Learn about BaoTian (Guangdong Baotian Construction Engineering Co., Ltd.), established in 2014 in Yunfu, Guangdong — an imported and domestic granite and marble supplier with custom processing and full-chain service.",
  path: "/about",
  image: "/assets/images/stock/interior-living-stone.jpg",
  keywords: ["About BaoTian", "natural stone manufacturer China", "granite marble supplier Yunfu", "Guangdong Baotian"],
});

const facts = [
  { label: "Brand", value: "BaoTian · 宝田石业 · Guang Dong Bao Tian" },
  { label: "Registered company", value: "广东宝田建设工程有限公司" },
  { label: "English name", value: company.legalNameEn },
  { label: "Established", value: "2014" },
  { label: "Factory location", value: "Yun'an District, Yunfu City, Guangdong Province, China" },
  { label: "Experience", value: "More than ten years in stone processing, sales & decoration" },
  { label: "Core materials", value: "Granite, marble, luxury stone (奢石), sintered slab (岩板)" },
  { label: "Supply model", value: "Imported & domestic stone · indoor & outdoor supply chain" },
  { label: "Processing", value: "Mature production line · custom processing orders accepted" },
];

const timeline = [
  {
    year: "2014",
    title: "BaoTian is established",
    body: "Guangdong Baotian Construction Engineering Co., Ltd. is founded, with its processing factory in Yun'an District, Yunfu City, Guangdong Province.",
  },
  {
    year: "2014 — Today",
    title: "More than ten years in stone",
    body: "The company builds its experience across stone processing, sales and decoration, serving interior and exterior stonework for hotels, villas and other projects.",
  },
  {
    year: "Today",
    title: "An international supply chain",
    body: "Imported and domestic granite, marble, luxury stone and sintered slab — supported by a mature processing line and full-chain service for customers worldwide.",
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About Us", path: "/about" },
        ])}
      />
      <PageHero
        eyebrow="About BaoTian"
        title={
          <>
            A decade of natural stone, <em className="font-normal italic text-paper/88">from Yunfu to the world.</em>
          </>
        }
        description="Guangdong Baotian Construction Engineering Co., Ltd. is a professional natural stone supplier and manufacturer established in 2014 — pairing imported and domestic materials with custom processing and full-chain service."
        image="/assets/images/stock/interior-living-stone.jpg"
        imageAlt="Contemporary living space with natural stone wall and warm timber detailing"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "About Us", path: "/about" },
        ]}
      />

      {/* Overview */}
      <section className="bg-paper py-24 md:py-32">
        <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7">
            <span className="eyebrow">Company Overview</span>
            <h2 className="section-title mt-6">
              Imported &amp; domestic stone, backed by <em>full-chain</em> service.
            </h2>
            <div className="mt-8 space-y-5 text-[1.02rem] leading-relaxed text-ink/72">
              <p>{company.intro}</p>
              <p>{company.intro2}</p>
              <p>{company.intro3}</p>
            </div>

            <div className="mt-10 border-l-2 border-brass bg-paper-deep/50 p-6 md:p-8">
              <p className="text-[0.66rem] font-semibold tracking-[0.2em] text-ink/45 uppercase">
                From the company profile · 公司简介原文
              </p>
              <p lang="zh-CN" className="mt-4 text-[0.95rem] leading-[1.95] text-ink/75">
                {company.originalZh}
              </p>
            </div>
            <p className="mt-4 text-xs leading-relaxed text-ink/40">
              Note: the English company name above is a direct rendering of the registered Chinese name and is pending
              final confirmation by the client.
            </p>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-5">
            <div className="noise relative overflow-hidden bg-charcoal p-8 text-paper md:p-10 lg:sticky lg:top-28">
              <span className="eyebrow eyebrow-light">Company at a Glance</span>
              <dl className="mt-7 divide-y divide-paper/12">
                {facts.map((f) => (
                  <div key={f.label} className="grid grid-cols-12 gap-4 py-4">
                    <dt className="col-span-4 text-[0.66rem] font-semibold leading-relaxed tracking-[0.14em] text-paper/45 uppercase">
                      {f.label}
                    </dt>
                    <dd className="col-span-8 text-sm leading-relaxed text-paper/85">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="noise relative overflow-hidden bg-ink py-24 text-paper md:py-32">
        <div className="container-x relative">
          <Reveal>
            <span className="eyebrow eyebrow-light">Mission &amp; Vision</span>
          </Reveal>
          <div className="mt-10 grid gap-12 md:grid-cols-2 md:gap-16">
            <Reveal>
              <p className="font-display text-[1rem] italic text-brass-light">Our Mission</p>
              <p className="mt-5 font-display text-[clamp(2rem,3.4vw,3rem)] leading-[1.12] text-paper">
                To provide customers around the world with high-quality stone products and professional, dependable
                service.
              </p>
              <p className="mt-6 max-w-md text-sm leading-relaxed text-paper/55">
                This sits at the heart of BaoTian&apos;s company profile: 致力于为全球客户提供高品质石材产品与专业服务.
              </p>
            </Reveal>
            <Reveal delay={120}>
              <p className="font-display text-[1rem] italic text-brass-light">Our Vision</p>
              <p className="mt-5 font-display text-[clamp(2rem,3.4vw,3rem)] leading-[1.12] text-paper">
                To be the one-stop stone supply-chain partner for hotels, villas and commercial projects — indoors and
                out.
              </p>
              <p className="mt-6 max-w-md text-sm leading-relaxed text-paper/55">
                From imported and domestic material selection to custom processing, one partner across the whole stone
                package.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* History */}
      <section className="bg-paper py-24 md:py-32">
        <div className="container-x">
          <SectionHeader
            eyebrow="Our History"
            title={
              <>
                A clear story, <em>told honestly.</em>
              </>
            }
            intro="BaoTian's company profile gives one firm date and one clear span of experience. We publish exactly that — no invented milestones."
          />
          <div className="mt-14 grid gap-8 md:grid-cols-3 md:gap-10">
            {timeline.map((item, i) => (
              <Reveal key={item.year} delay={i * 110} className="relative border-t border-ink/20 pt-8">
                <span className="absolute -top-[5px] left-0 h-[9px] w-[9px] rounded-full bg-brass" aria-hidden />
                <p className="font-display text-[2.3rem] leading-none italic text-brass">{item.year}</p>
                <h3 className="mt-4 font-display text-[1.65rem] leading-tight">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/65">{item.body}</p>
              </Reveal>
            ))}
          </div>
          <p className="mt-10 text-xs leading-relaxed text-ink/40">
            Specific historical milestones, project dates and company events beyond those stated above are to be
            confirmed by the client.
          </p>
        </div>
      </section>

      {/* Strengths */}
      <section className="border-y border-ink/8 bg-[#fbfaf7] py-24 md:py-32">
        <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <span className="eyebrow">Our Strengths</span>
              <h2 className="section-title mt-6">
                What BaoTian brings to a <em>project.</em>
              </h2>
              <p className="mt-6 max-w-md leading-relaxed text-ink/62">
                Six strengths drawn directly from the company profile — each one a practical reason international buyers
                start a conversation with BaoTian.
              </p>
              <figure className="mt-9">
                <div className="aspect-[4/3] overflow-hidden bg-paper-deep">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/assets/images/factory/factory-waterjet-medallions.jpg"
                    alt="Waterjet-cut stone medallions laid out on the workshop floor at BaoTian"
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <figcaption className="mt-3 text-[0.7rem] tracking-[0.06em] text-ink/45 uppercase">
                  Waterjet medallions on the production floor · BaoTian company profile
                </figcaption>
              </figure>
            </div>
          </Reveal>

          <div className="lg:col-span-7">
            <ul className="divide-y divide-ink/12 border-y border-ink/12">
              {advantages.map((adv, i) => (
                <Reveal as="li" key={adv.no} delay={(i % 2) * 80} className="grid grid-cols-12 gap-4 py-7 md:gap-6">
                  <span className="col-span-2 font-display text-[1.35rem] italic text-brass md:col-span-1">{adv.no}</span>
                  <div className="col-span-10 md:col-span-11">
                    <h3 className="font-display text-[1.7rem] leading-tight">{adv.title}</h3>
                    <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-ink/65">{adv.body}</p>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Manufacturing preview */}
      <section className="bg-paper py-24 md:py-32">
        <div className="container-x">
          <SectionHeader
            eyebrow="Manufacturing Capabilities"
            title={
              <>
                A mature processing line, <em>close to the material.</em>
              </>
            }
            intro="Based in Yunfu, Guangdong, BaoTian's factory supports custom processing orders alongside its slab and tile supply — from cut-to-order stonework to waterjet medallions, mosaics and finished pieces."
            link={{ label: "Manufacturing & processing", href: "/manufacturing" }}
          />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {factoryImages.map((img, i) => (
              <Reveal key={img.src} delay={i * 100}>
                <figure className="group">
                  <div className="aspect-[4/5] overflow-hidden bg-paper-deep">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={img.src}
                      alt={img.alt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                    />
                  </div>
                  <figcaption className="mt-4">
                    <p className="text-sm font-semibold">{img.title}</p>
                    <p className="mt-1 text-xs leading-relaxed text-ink/50">{img.caption}</p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Quality & documentation */}
      <section className="border-t border-ink/8 bg-paper-deep/40 py-24 md:py-32">
        <div className="container-x">
          <SectionHeader
            eyebrow="Quality & Documentation"
            title={
              <>
                Clarity before, during and <em>after</em> the order.
              </>
            }
            intro="Natural stone varies from block to block. BaoTian's approach is built on careful material selection, production on a mature processing line and clear confirmation of requirements before fabrication."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                title: "Material selection",
                body: "Stones are selected from quality origins in China and overseas. Swatches and slab options can be reviewed with our team before you specify a material.",
              },
              {
                title: "Production on a mature line",
                body: "Custom processing orders are handled on BaoTian's own production line in Yunfu, with waterjet cutting, mosaic assembly and finished stonework capabilities represented in the range.",
              },
              {
                title: "Documentation on request",
                body: "Material-specific technical data, finish samples and project references can be requested from our team. Certifications and test reports are confirmed per material and per order.",
              },
            ].map((item, i) => (
              <Reveal key={item.title} delay={i * 100} className="bg-paper p-8">
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-brass/50 text-brass">
                  <Check size={16} strokeWidth={1.6} aria-hidden />
                </span>
                <h3 className="mt-5 font-display text-[1.65rem] leading-tight">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/65">{item.body}</p>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Link href="/contact" className="btn btn-dark">
              Discuss your project
              <ArrowRight size={15} strokeWidth={1.7} aria-hidden />
            </Link>
            <p className="text-sm text-ink/55">Our team will review your requirements and respond with next steps.</p>
          </Reveal>
        </div>
      </section>

      <CTASection
        title="Let's build your next stone package together."
        description="Share your material list, drawings or inspiration — we will help match granite, marble, luxury stone and crafted elements to your project."
        primaryLabel="Contact Us"
        primaryHref="/contact"
        secondaryLabel="Get A Quote"
        secondaryHref="/contact?intent=quote#inquiry"
      />
    </>
  );
}
