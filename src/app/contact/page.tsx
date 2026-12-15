import type { Metadata } from "next";
import { Suspense } from "react";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import PageHero from "@/components/common/PageHero";
import InquiryForm from "@/components/contact/InquiryForm";
import Reveal from "@/components/common/Reveal";
import JsonLd from "@/components/common/JsonLd";
import { company, contact } from "@/data/company";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Contact Us — Request a Stone Quote from BaoTian",
  description:
    "Contact BaoTian for granite, marble and luxury stone inquiries. Send your requirements through our B2B inquiry form or call our service hotline +86 185 0766 1416. Factory in Yun'an District, Yunfu, Guangdong, China.",
  path: "/contact",
  image: "/assets/images/categories/luxury.jpg",
  keywords: ["Contact Stone Supplier", "Granite Quote", "Marble Quote", "Natural Stone Inquiry", "BaoTian Contact"],
});

const faqs = [
  {
    q: "What should I include in my inquiry?",
    a: "The more specific you are, the faster we can help. Tell us the stone or category you are interested in, the application (flooring, wall cladding, facade, table top, medallion, etc.), approximate dimensions and quantity, required surface finish, and your destination country or port. Drawings or reference images are welcome.",
  },
  {
    q: "Do you accept custom processing orders?",
    a: "Yes. BaoTian's company profile states that its mature processing line can take on customised processing orders. This includes cut-to-order stonework as well as waterjet medallions, mosaics and finished stone pieces. Share your drawings and requirements and our team will confirm feasibility and detailing.",
  },
  {
    q: "Can I see the actual slab before ordering?",
    a: "Natural stone varies from block to block, so we recommend approving the actual slab or sample before fabrication. Let us know which materials you are considering and we will advise on the best way to review them for your project.",
  },
  {
    q: "Which markets do you supply?",
    a: "BaoTian's company profile states that it serves customers worldwide, with imported and domestic stone sourced from quality origins. Our material library and the site are presented in English for international buyers; tell us your destination and we will confirm shipping arrangements with your inquiry.",
  },
];

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Contact Us", path: "/contact" },
        ])}
      />
      <PageHero
        eyebrow="Contact Us"
        title={
          <>
            Let&apos;s talk about your <em className="font-normal italic text-paper/88">next stone project.</em>
          </>
        }
        description="Tell us the material, sizes and destination — our team will review your requirement and respond with suitable options and next steps."
        image="/assets/images/stock/kitchen-stone-island.jpg"
        imageAlt="Contemporary open kitchen with a stone island and marble surfaces"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Contact Us", path: "/contact" },
        ]}
      />

      <section id="inquiry" className="scroll-mt-28 bg-paper py-20 md:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Contact information */}
          <Reveal className="lg:col-span-5">
            <span className="eyebrow">Contact Information</span>
            <h2 className="section-title mt-6">
              Reach the <em>BaoTian</em> team.
            </h2>
            <p className="mt-6 max-w-md leading-relaxed text-ink/64">
              We work with importers, wholesalers, contractors, architects and designers on natural stone supply and
              custom processing. Use the form for the fastest, most complete response — or call our service hotline.
            </p>

            <ul className="mt-9 space-y-4">
              <li className="flex gap-4 border border-ink/10 bg-[#fbfaf7] p-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-ink/15 text-brass">
                  <Phone size={18} strokeWidth={1.5} aria-hidden />
                </span>
                <div>
                  <p className="text-[0.64rem] font-semibold tracking-[0.18em] text-ink/40 uppercase">{contact.phoneLabel}</p>
                  <a href={contact.phoneHref} className="mt-1 block font-display text-[1.6rem] leading-tight transition-colors hover:text-brass">
                    {contact.phoneDisplay}
                  </a>
                  <p className="mt-1 text-xs leading-relaxed text-ink/50">{contact.phoneNote}</p>
                </div>
              </li>

              <li className="flex gap-4 border border-ink/10 bg-[#fbfaf7] p-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-ink/15 text-brass">
                  <Mail size={18} strokeWidth={1.5} aria-hidden />
                </span>
                <div>
                  <p className="text-[0.64rem] font-semibold tracking-[0.18em] text-ink/40 uppercase">Email</p>
                  {contact.email ? (
                    <a href={`mailto:${contact.email}`} className="mt-1 block font-display text-[1.6rem] leading-tight transition-colors hover:text-brass">
                      {contact.email}
                    </a>
                  ) : (
                    <p className="mt-1 font-display text-[1.5rem] leading-tight text-ink/75">{contact.emailDisplay}</p>
                  )}
                  <p className="mt-1 text-xs leading-relaxed text-ink/50">
                    {contact.email
                      ? "Send drawings, material schedules or tender documents directly."
                      : "A dedicated email address is being confirmed. Please use the inquiry form or the service hotline in the meantime."}
                  </p>
                </div>
              </li>

              <li className="flex gap-4 border border-ink/10 bg-[#fbfaf7] p-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-ink/15 text-brass">
                  <MapPin size={18} strokeWidth={1.5} aria-hidden />
                </span>
                <div>
                  <p className="text-[0.64rem] font-semibold tracking-[0.18em] text-ink/40 uppercase">Factory &amp; Location</p>
                  <p className="mt-1 font-display text-[1.45rem] leading-tight">
                    {company.location.district}, {company.location.city}
                  </p>
                  <p className="mt-0.5 text-sm text-ink/60">{company.location.province}, {company.location.country}</p>
                  <p className="mt-1 text-xs leading-relaxed text-ink/50">
                    Factory visits by appointment — contact us for the full street address and directions.
                  </p>
                </div>
              </li>

              {contact.whatsapp ? (
                <li className="flex gap-4 border border-ink/10 bg-[#fbfaf7] p-5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-ink/15 text-brass">
                    <MessageCircle size={18} strokeWidth={1.5} aria-hidden />
                  </span>
                  <div>
                    <p className="text-[0.64rem] font-semibold tracking-[0.18em] text-ink/40 uppercase">WhatsApp</p>
                    <a
                      href={`https://wa.me/${contact.whatsapp.replace(/[^\d]/g, "")}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 block font-display text-[1.6rem] leading-tight transition-colors hover:text-brass"
                    >
                      {contact.whatsapp}
                    </a>
                  </div>
                </li>
              ) : null}

              <li className="flex gap-4 p-1">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center text-ink/45">
                  <Clock size={17} strokeWidth={1.5} aria-hidden />
                </span>
                <p className="text-xs leading-relaxed text-ink/50">
                  Our team reviews every inquiry and replies with material options, processing feasibility and next
                  steps. For full project tender packages, attach the schedule or mention it in your message and we
                  will advise how to send the documents.
                </p>
              </li>
            </ul>
          </Reveal>

          {/* Form */}
          <Reveal delay={120} className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="border border-ink/10 bg-[#fbfaf7] p-10 text-center text-sm text-ink/45">Loading inquiry form…</div>
              }
            >
              <InquiryForm />
            </Suspense>
          </Reveal>
        </div>
      </section>

      {/* Location panel */}
      <section className="noise relative overflow-hidden bg-charcoal py-20 text-paper md:py-24">
        <div className="container-x relative grid gap-10 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-7">
            <span className="eyebrow eyebrow-light">Visit &amp; Factory Location</span>
            <h2 className="section-title mt-6 text-paper">
              Based in Yunfu, Guangdong — <em className="text-paper/85">China&apos;s stone processing heartland.</em>
            </h2>
            <p className="mt-6 max-w-xl leading-relaxed text-paper/62">
              BaoTian&apos;s processing factory is located in Yun&apos;an District, Yunfu City, Guangdong Province. The
              region is one of China&apos;s established stone-processing centres, giving the company direct access to
              imported and domestic stone and fabrication expertise.
            </p>
            <div className="mt-8 grid gap-4 text-sm sm:grid-cols-2">
              <div className="border border-paper/15 p-5">
                <p className="text-[0.62rem] font-semibold tracking-[0.18em] text-paper/40 uppercase">Address on profile</p>
                <p className="mt-2 text-paper/85">{company.location.full}</p>
              </div>
              <div className="border border-paper/15 p-5">
                <p className="text-[0.62rem] font-semibold tracking-[0.18em] text-paper/40 uppercase">Factory visits</p>
                <p className="mt-2 text-paper/85">By appointment. Contact us before travelling so we can arrange your visit and share directions.</p>
              </div>
            </div>
            <p className="mt-5 text-xs leading-relaxed text-paper/40">
              A detailed street address and interactive map will be added once the full factory address is confirmed.
            </p>
          </Reveal>

          <Reveal delay={140} className="lg:col-span-5">
            <div className="relative overflow-hidden border border-paper/15 bg-ink">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/assets/images/categories/marble.jpg"
                alt="Marble and white stone material board composed from BaoTian's company profile swatches"
                loading="lazy"
                className="aspect-[4/5] w-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/95 via-ink/70 to-transparent p-6 pt-24">
                <p className="font-display text-[1.8rem] leading-tight">Yun&apos;an District, Yunfu City</p>
                <p className="mt-1 text-sm text-paper/65">Guangdong Province, China · Est. 2014</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-paper py-20 md:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-4">
            <span className="eyebrow">Before You Send</span>
            <h2 className="section-title mt-6">
              Common <em>questions.</em>
            </h2>
            <p className="mt-5 max-w-sm leading-relaxed text-ink/62">
              A few practical answers to help you prepare a complete inquiry. Something else on your mind? Include it in
              your message.
            </p>
          </Reveal>
          <Reveal delay={120} className="lg:col-span-8">
            <div className="divide-y divide-ink/12 border-y border-ink/12">
              {faqs.map((item, i) => (
                <details key={item.q} className="group py-5" open={i === 0}>
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-6 [&::-webkit-details-marker]:hidden">
                    <span className="flex gap-4">
                      <span className="mt-1 font-display text-[1.05rem] italic text-brass">{String(i + 1).padStart(2, "0")}</span>
                      <span className="font-display text-[1.5rem] leading-snug">{item.q}</span>
                    </span>
                    <span
                      aria-hidden
                      className="mt-2 flex h-6 w-6 shrink-0 items-center justify-center border border-ink/20 text-ink/60 transition-transform duration-300 group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-3 pl-10 pr-8 text-sm leading-relaxed text-ink/65">{item.a}</p>
                </details>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
