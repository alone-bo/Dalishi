import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Building2, Droplets, Flame, Grid3X3, Layers, Scissors } from "lucide-react";
import PageHero from "@/components/common/PageHero";
import Reveal from "@/components/common/Reveal";
import SectionHeader from "@/components/common/SectionHeader";
import FactoryGallery from "@/components/common/FactoryGallery";
import CTASection from "@/components/common/CTASection";
import JsonLd from "@/components/common/JsonLd";
import { company, factoryImages } from "@/data/company";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Manufacturing & Stone Processing — Custom Fabrication in Yunfu, Guangdong",
  description:
    "Inside BaoTian's stone manufacturing: a mature processing line in Yunfu, Guangdong, accepting custom orders — waterjet medallions, mosaics, cut-to-order stonework and finished carved pieces.",
  path: "/manufacturing",
  image: "/assets/images/factory/factory-workshop.jpg",
  keywords: [
    "Granite Manufacturer",
    "Marble Manufacturer",
    "Natural Stone Manufacturer",
    "Stone Processing China",
    "Waterjet Medallion",
    "Custom Stone Fabrication",
  ],
});

const capabilities = [
  {
    no: "01",
    icon: Layers,
    title: "Material selection",
    body: "Granite, marble, luxury stone and sintered slabs selected from quality origins in China and overseas — matched to the colour, figure and application of each project.",
  },
  {
    no: "02",
    icon: Scissors,
    title: "Custom processing",
    body: "BaoTian's mature production line accepts customised orders, cutting and finishing stone to project-specific dimensions and details.",
  },
  {
    no: "03",
    icon: Droplets,
    title: "Waterjet medallions & inlay",
    body: "Waterjet-cut medallions and decorative patterns combine multiple stones in precise geometric and floral compositions for floors and feature panels.",
  },
  {
    no: "04",
    icon: Grid3X3,
    title: "Mosaic production",
    body: "Mosaic tiles and sheets in neutral, coloured and mixed-stone palettes for walls, floors, pools and decorative accents.",
  },
  {
    no: "05",
    icon: Flame,
    title: "Finished stonework",
    body: "Finished carved pieces — such as the classical fireplace mantel shown in the company profile — produced to complement the slab range.",
  },
  {
    no: "06",
    icon: Building2,
    title: "Interior & exterior supply",
    body: "Project supply for interior floors, walls, kitchens, reception counters, vanities and bathrooms, plus exterior paving, dry-hung facades, curtain walls and landscape stone.",
  },
];

const process = [
  { no: "01", title: "Material selection", body: "Choose from the library or send your specification; we confirm suitable stone and available slabs." },
  { no: "02", title: "Drawing review", body: "Share drawings, schedules and finish requirements so dimensions and fabrication details can be agreed." },
  { no: "03", title: "Cutting & shaping", body: "Stone is cut and shaped on BaoTian's processing line according to the approved requirements." },
  { no: "04", title: "Fabrication & finishing", body: "Edges, inlays, mosaics or carved details are completed, with the agreed finish applied." },
  { no: "05", title: "Packing & dispatch", body: "Finished stone is packed for shipment to your destination, coordinated with your delivery schedule." },
];

export default function ManufacturingPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Manufacturing", path: "/manufacturing" },
        ])}
      />
      <PageHero
        eyebrow="Manufacturing & Processing"
        title={
          <>
            Stone processing, <em className="font-normal italic text-paper/88">crafted in Yunfu.</em>
          </>
        }
        description="A mature production line in Yun'an District, Yunfu City, Guangdong — taking imported and domestic stone from selected slabs to custom-processed, project-ready pieces."
        image="/assets/images/factory/factory-workshop.jpg"
        imageAlt="BaoTian workshop interior with stone panels laid out across the production floor"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Manufacturing", path: "/manufacturing" },
        ]}
      />

      {/* Overview */}
      <section className="bg-paper py-24 md:py-32">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7">
            <span className="eyebrow">Manufacturing Overview</span>
            <h2 className="section-title mt-6">
              A mature processing line, <em>behind every order.</em>
            </h2>
            <div className="mt-7 space-y-5 text-[1.02rem] leading-relaxed text-ink/70">
              <p>
                BaoTian&apos;s processing factory is located in Yun&apos;an District, Yunfu City, Guangdong Province —
                one of China&apos;s established stone-processing centres. The company has worked in stone processing,
                sales and decoration for more than ten years.
              </p>
              <p>{company.intro3}</p>
              <p>
                In the company profile, the capability of that line is shown through waterjet-cut medallions laid out on
                the workshop floor, mosaic pattern selections and a finished carved stone fireplace mantel. Together
                with the granite, marble, luxury stone and sintered slab range, these capabilities let BaoTian support
                both slab supply and custom-fabricated elements.
              </p>
            </div>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link href="/contact?intent=quote#inquiry" className="btn btn-dark">
                Discuss a custom order
                <ArrowRight size={15} strokeWidth={1.7} aria-hidden />
              </Link>
              <Link href="/products" className="btn btn-outline">
                Browse materials
              </Link>
            </div>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-5">
            <div className="noise relative overflow-hidden bg-charcoal p-8 text-paper md:p-10">
              <span className="eyebrow eyebrow-light">Factory Facts</span>
              <dl className="mt-7 divide-y divide-paper/12">
                {[
                  ["Location", "Yun'an District, Yunfu City, Guangdong Province, China"],
                  ["Established", "2014"],
                  ["Experience", "More than ten years in stone processing, sales & decoration"],
                  ["Production", "Mature processing line; custom processing orders accepted"],
                  ["Core output", "Slabs, tiles, cut-to-order stone, waterjet medallions, mosaics, quartz, finished pieces"],
                  ["Supply", "Imported & domestic stone for interior and exterior applications"],
                ].map(([k, v]) => (
                  <div key={k} className="grid grid-cols-12 gap-4 py-4">
                    <dt className="col-span-4 text-[0.64rem] font-semibold leading-relaxed tracking-[0.14em] text-paper/45 uppercase">{k}</dt>
                    <dd className="col-span-8 text-sm leading-relaxed text-paper/82">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Capabilities */}
      <section className="border-y border-ink/8 bg-[#fbfaf7] py-24 md:py-32">
        <div className="container-x">
          <SectionHeader
            eyebrow="Capabilities"
            title={
              <>
                What our line <em>can do</em> for your project.
              </>
            }
            intro="Six capabilities supported by BaoTian's company profile and product range. Machine lists, technical capacities and tolerances are confirmed with our team for each inquiry."
          />
          <div className="mt-12 grid gap-px overflow-hidden border border-ink/10 bg-ink/10 sm:grid-cols-2 lg:grid-cols-3">
            {capabilities.map((cap, i) => {
              const Icon = cap.icon;
              return (
                <Reveal key={cap.no} delay={(i % 3) * 90} className="group bg-paper p-8 transition-colors duration-500 hover:bg-paper-deep/60 md:p-9">
                  <div className="flex items-start justify-between">
                    <span className="flex h-11 w-11 items-center justify-center border border-ink/15 text-ink transition-colors group-hover:border-brass group-hover:text-brass">
                      <Icon size={19} strokeWidth={1.5} aria-hidden />
                    </span>
                    <span className="font-display text-[1.1rem] italic text-brass">{cap.no}</span>
                  </div>
                  <h3 className="mt-6 font-display text-[1.7rem] leading-[1.1]">{cap.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink/65">{cap.body}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="noise relative overflow-hidden bg-ink py-24 text-paper md:py-32">
        <div className="container-x relative">
          <SectionHeader
            light
            eyebrow="Production Process"
            title={
              <>
                How a custom order <em className="text-paper/85">moves through our line.</em>
              </>
            }
            intro="A typical project workflow from first material conversation to dispatch. Exact steps are confirmed for each order."
          />
          <ol className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5">
            {process.map((step, i) => (
              <Reveal as="li" key={step.no} delay={i * 90} className="relative border-t border-paper/18 pt-7">
                <span className="absolute -top-[5px] left-0 h-[9px] w-[9px] rounded-full bg-brass" aria-hidden />
                <span className="font-display text-[2.1rem] leading-none italic text-brass-light">{step.no}</span>
                <h3 className="mt-4 font-display text-[1.55rem] leading-[1.12] text-paper">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-paper/58">{step.body}</p>
              </Reveal>
            ))}
          </ol>
          <p className="mt-12 max-w-3xl border-l-2 border-brass/70 pl-5 text-xs leading-relaxed text-paper/45">
            Equipment list &amp; capacity note: BaoTian&apos;s company profile does not publish individual machine models,
            workshop area or daily output figures. For current equipment details, capacity and lead times, please
            contact our team — we would rather confirm than estimate.
          </p>
        </div>
      </section>

      {/* Factory gallery */}
      <section className="bg-paper py-24 md:py-32">
        <div className="container-x">
          <SectionHeader
            eyebrow="Factory Gallery"
            title={
              <>
                Inside the BaoTian <em>workshop.</em>
              </>
            }
            intro="Authentic photographs from BaoTian's company profile: the company building in Yunfu, waterjet medallions on the production floor and the workshop interior."
          />
          <div className="mt-12">
            <FactoryGallery items={factoryImages} />
          </div>
        </div>
      </section>

      {/* Quality & documentation */}
      <section className="border-t border-ink/8 bg-paper-deep/40 py-24 md:py-32">
        <div className="container-x">
          <SectionHeader
            eyebrow="Quality & Confirmation"
            title={
              <>
                Careful selection. Clear <em>confirmation.</em>
              </>
            }
            intro="Natural stone is a product of geology, so quality starts with choosing the right block and continues through fabrication and pre-shipment checks."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              {
                title: "01 — Material selection",
                body: "Materials are selected from quality origins, with slab approval available before fabrication so vein placement and colour are agreed in advance.",
              },
              {
                title: "02 — Production discipline",
                body: "Cutting, inlay and finishing follow the drawings and specifications confirmed for the order. Any changes are agreed with you before work proceeds.",
              },
              {
                title: "03 — Documentation",
                body: "Material-specific technical data, finish samples and references can be requested from our team. Certifications and test reports are confirmed per material and order.",
              },
            ].map((item, i) => (
              <Reveal key={item.title} delay={i * 100} className="border-t-2 border-ink/80 bg-paper p-8">
                <h3 className="font-display text-[1.65rem] leading-tight">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/65">{item.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Have drawings or a custom stonework package?"
        description="Send your drawings, material preferences and quantities — BaoTian's team will confirm fabrication feasibility, options and next steps."
        primaryLabel="Start an Inquiry"
        primaryHref="/contact?intent=quote#inquiry"
        secondaryLabel="Contact Us"
        secondaryHref="/contact"
      />
    </>
  );
}
