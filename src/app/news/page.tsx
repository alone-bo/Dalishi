import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import PageHero from "@/components/common/PageHero";
import Reveal from "@/components/common/Reveal";
import CTASection from "@/components/common/CTASection";
import JsonLd from "@/components/common/JsonLd";
import { formatNewsDate, news, newsCategories } from "@/data/news";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "News & Insights — Natural Stone Knowledge, Applications & Company Updates",
  description:
    "Practical guides and insights from BaoTian on granite and marble selection, stone applications for hotels and villas, custom waterjet and mosaic work, and our imported & domestic stone supply chain.",
  path: "/news",
  image: "/assets/images/stock/bathroom-marble-grey.jpg",
  keywords: ["Natural Stone Blog", "Granite vs Marble", "Stone Applications", "Luxury Stone", "BaoTian News"],
});

type Props = { searchParams: Promise<{ category?: string }> };

export default async function NewsPage({ searchParams }: Props) {
  const { category } = await searchParams;
  const activeCategory = newsCategories.includes(category as (typeof newsCategories)[number]) ? category! : null;
  const list = activeCategory ? news.filter((n) => n.category === activeCategory) : news;
  const [lead, ...rest] = list;

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "News", path: "/news" },
        ])}
      />
      <PageHero
        eyebrow="News & Insights"
        title={
          <>
            Stone knowledge, <em className="font-normal italic text-paper/88">applications &amp; updates.</em>
          </>
        }
        description="Practical reading for importers, contractors, architects and designers working with natural stone — written by BaoTian's team from our supply chain and processing experience."
        image="/assets/images/stock/bathroom-marble-grey.jpg"
        imageAlt="Contemporary bathroom in grey stone with a marble vanity and mirror"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "News", path: "/news" },
        ]}
      />

      <section className="bg-paper py-16 md:py-24">
        <div className="container-x">
          {/* Category filter */}
          <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-2">
            <Link
              href="/news"
              className={`flex shrink-0 items-center gap-2 border px-4 py-2.5 text-[0.72rem] font-semibold tracking-[0.12em] uppercase transition-colors ${
                !activeCategory ? "border-ink bg-ink text-paper" : "border-ink/15 text-ink/65 hover:border-ink/40 hover:text-ink"
              }`}
            >
              All Insights
              <span className={`text-[0.64rem] ${!activeCategory ? "text-paper/55" : "text-ink/40"}`}>{news.length}</span>
            </Link>
            {newsCategories.map((cat) => {
              const count = news.filter((n) => n.category === cat).length;
              const active = activeCategory === cat;
              return (
                <Link
                  key={cat}
                  href={`/news?category=${encodeURIComponent(cat)}`}
                  className={`flex shrink-0 items-center gap-2 border px-4 py-2.5 text-[0.72rem] font-semibold tracking-[0.12em] uppercase transition-colors ${
                    active ? "border-ink bg-ink text-paper" : "border-ink/15 text-ink/65 hover:border-ink/40 hover:text-ink"
                  }`}
                >
                  {cat}
                  <span className={`text-[0.64rem] ${active ? "text-paper/55" : "text-ink/40"}`}>{count}</span>
                </Link>
              );
            })}
          </div>

          {/* Lead article */}
          {lead ? (
            <Reveal className="mt-10">
              <article className="group grid gap-8 border-b border-ink/10 pb-14 lg:grid-cols-12 lg:items-center lg:gap-12">
                <Link href={`/news/${lead.slug}`} className="block overflow-hidden bg-paper-deep lg:col-span-7">
                  <div className="aspect-[16/10] overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={lead.cover}
                      alt={lead.coverAlt}
                      className="h-full w-full object-cover transition-transform duration-[1300ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                    />
                  </div>
                </Link>
                <div className="lg:col-span-5">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.64rem] font-semibold tracking-[0.16em] uppercase">
                    <span className="text-brass">{lead.category}</span>
                    <span className="h-px w-4 bg-ink/25" aria-hidden />
                    <span className="text-ink/45">{formatNewsDate(lead.date)}</span>
                  </div>
                  <h2 className="mt-4 font-display text-[clamp(2.1rem,3.6vw,3.2rem)] leading-[1.04]">
                    <Link href={`/news/${lead.slug}`} className="transition-colors hover:text-brass">
                      {lead.title}
                    </Link>
                  </h2>
                  <p className="mt-5 leading-relaxed text-ink/65">{lead.excerpt}</p>
                  <div className="mt-7 flex items-center gap-5">
                    <Link href={`/news/${lead.slug}`} className="link-arrow">
                      Read article
                      <ArrowRight size={15} strokeWidth={1.6} aria-hidden />
                    </Link>
                    <span className="inline-flex items-center gap-1.5 text-xs text-ink/45">
                      <Clock size={13} strokeWidth={1.6} aria-hidden />
                      {lead.readTime}
                    </span>
                  </div>
                </div>
              </article>
            </Reveal>
          ) : null}

          {/* Remaining articles */}
          {rest.length ? (
            <div className="mt-14 grid gap-x-7 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((article, i) => (
                <Reveal key={article.slug} delay={(i % 3) * 90} as="article" className="group flex h-full flex-col">
                  <Link href={`/news/${article.slug}`} className="block overflow-hidden bg-paper-deep">
                    <div className="aspect-[16/10] overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={article.cover}
                        alt={article.coverAlt}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-[1300ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]"
                      />
                    </div>
                  </Link>
                  <div className="flex flex-1 flex-col pt-5">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.62rem] font-semibold tracking-[0.16em] uppercase">
                      <span className="text-brass">{article.category}</span>
                      <span className="h-px w-4 bg-ink/25" aria-hidden />
                      <span className="text-ink/45">{formatNewsDate(article.date)}</span>
                    </div>
                    <h3 className="mt-3 font-display text-[1.75rem] leading-[1.1]">
                      <Link href={`/news/${article.slug}`} className="transition-colors hover:text-brass">
                        {article.title}
                      </Link>
                    </h3>
                    <p className="mb-5 mt-3 text-sm leading-relaxed text-ink/65">{article.excerpt}</p>
                    <div className="mt-auto flex items-center justify-between border-t border-ink/10 pt-4">
                      <Link
                        href={`/news/${article.slug}`}
                        className="inline-flex items-center gap-1.5 text-[0.7rem] font-semibold tracking-[0.16em] uppercase transition-colors hover:text-brass"
                      >
                        Read article
                        <ArrowRight size={13} strokeWidth={1.7} aria-hidden />
                      </Link>
                      <span className="text-xs text-ink/45">{article.readTime}</span>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          ) : null}

          {!list.length ? (
            <div className="mt-14 border border-dashed border-ink/20 px-6 py-20 text-center">
              <p className="font-display text-[2rem]">No articles in this category yet.</p>
              <Link href="/news" className="btn btn-dark btn-sm mt-6">
                View all insights
              </Link>
            </div>
          ) : null}
        </div>
      </section>

      <CTASection
        title="Have a stone question for our team?"
        description="From material selection to custom processing, tell us what you are working on and we will share practical next steps."
        primaryLabel="Contact Us"
        primaryHref="/contact"
        secondaryLabel="Get A Quote"
        secondaryHref="/contact?intent=quote#inquiry"
      />
    </>
  );
}
