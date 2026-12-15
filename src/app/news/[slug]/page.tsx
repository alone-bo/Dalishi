import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock } from "lucide-react";
import Breadcrumbs from "@/components/common/Breadcrumbs";
import Reveal from "@/components/common/Reveal";
import CTASection from "@/components/common/CTASection";
import JsonLd from "@/components/common/JsonLd";
import { formatNewsDate, getArticleBySlug, getRelatedArticles, news } from "@/data/news";
import { articleJsonLd, breadcrumbJsonLd } from "@/lib/jsonld";
import { buildMetadata } from "@/lib/seo";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return news.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return { title: "Article Not Found" };
  return buildMetadata({
    title: article.title,
    description: article.excerpt,
    path: `/news/${article.slug}`,
    image: article.cover,
    keywords: [article.category, "Natural Stone", "BaoTian", ...article.title.split(" ").filter((w) => w.length > 4).slice(0, 5)],
    type: "article",
    publishedTime: article.date,
  });
}

export default async function NewsArticlePage({ params }: Params) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const related = getRelatedArticles(slug, 3);
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "News", path: "/news" },
    { name: article.title, path: `/news/${article.slug}` },
  ];

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd(breadcrumbs),
          articleJsonLd({
            slug: article.slug,
            title: article.title,
            excerpt: article.excerpt,
            date: article.date,
            author: article.author,
            cover: article.cover,
            category: article.category,
          }),
        ]}
      />

      <article>
        <header className="noise relative overflow-hidden bg-ink pb-16 pt-32 text-paper md:pb-20 md:pt-40">
          <div className="container-x relative">
            <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "News", path: "/news" }]} light />
            <div className="mt-8 max-w-4xl">
              <div className="animate-fade-up flex flex-wrap items-center gap-x-4 gap-y-2 text-[0.66rem] font-semibold tracking-[0.18em] uppercase">
                <span className="text-brass-light">{article.category}</span>
                <span className="h-px w-5 bg-paper/30" aria-hidden />
                <time dateTime={article.date} className="text-paper/60">
                  {formatNewsDate(article.date)}
                </time>
                <span className="inline-flex items-center gap-1.5 text-paper/50">
                  <Clock size={12} strokeWidth={1.6} aria-hidden />
                  {article.readTime}
                </span>
              </div>
              <h1 className="animate-fade-up mt-6 font-display text-[clamp(2.5rem,5.6vw,4.8rem)] font-medium leading-[1.0] tracking-[-0.015em]">
                {article.title}
              </h1>
              <p className="animate-fade-up mt-6 max-w-2xl text-[1.04rem] leading-relaxed text-paper/68">{article.excerpt}</p>
              <p className="mt-7 text-[0.7rem] font-semibold tracking-[0.16em] text-paper/45 uppercase">By {article.author}</p>
            </div>
          </div>
        </header>

        <div className="bg-paper">
          <div className="container-x">
            <figure className="-mt-10 md:-mt-14">
              <div className="overflow-hidden bg-paper-deep shadow-[0_30px_70px_rgba(0,0,0,0.12)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={article.cover}
                  alt={article.coverAlt}
                  className="max-h-[560px] w-full object-cover"
                />
              </div>
              <figcaption className="mt-3 text-xs text-ink/45">
                {article.coverKind === "company-profile"
                  ? "Reference image from BaoTian's company profile."
                  : article.coverKind === "stock"
                    ? "Atmosphere image via Unsplash."
                    : "Material board composed from BaoTian's company profile swatches."}
              </figcaption>
            </figure>
          </div>

          <div className="container-narrow py-16 md:py-20">
            <div className="prose-editorial">
              {article.content.map((block, i) => {
                if (block.type === "h2") return <h2 key={i}>{block.text}</h2>;
                if (block.type === "p") return <p key={i}>{block.text}</p>;
                if (block.type === "quote") return <blockquote key={i}>{block.text}</blockquote>;
                return (
                  <ul key={i}>
                    {block.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                );
              })}
            </div>

            <div className="mt-14 flex flex-col justify-between gap-5 border-t border-ink/10 pt-8 sm:flex-row sm:items-center">
              <Link href="/news" className="link-arrow">
                <ArrowLeft size={14} strokeWidth={1.6} aria-hidden />
                Back to all insights
              </Link>
              <Link href="/contact" className="link-arrow">
                Talk to our stone team
                <ArrowRight size={14} strokeWidth={1.6} aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </article>

      {/* Related articles */}
      <section className="border-t border-ink/8 bg-[#fbfaf7] py-20 md:py-24">
        <div className="container-x">
          <Reveal className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <span className="eyebrow">Continue reading</span>
              <h2 className="section-title mt-5">
                Related <em>insights.</em>
              </h2>
            </div>
            <Link href="/news" className="link-arrow shrink-0">
              All articles
              <ArrowRight size={15} strokeWidth={1.6} aria-hidden />
            </Link>
          </Reveal>
          <div className="mt-12 grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item, i) => (
              <Reveal key={item.slug} delay={i * 90} as="article" className="group">
                <Link href={`/news/${item.slug}`} className="block overflow-hidden bg-paper-deep">
                  <div className="aspect-[16/10] overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.cover}
                      alt={item.coverAlt}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-[1300ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045]"
                    />
                  </div>
                </Link>
                <p className="mt-4 flex items-center gap-3 text-[0.62rem] font-semibold tracking-[0.16em] uppercase">
                  <span className="text-brass">{item.category}</span>
                  <span className="h-px w-4 bg-ink/25" aria-hidden />
                  <span className="text-ink/45">{formatNewsDate(item.date)}</span>
                </p>
                <h3 className="mt-2.5 font-display text-[1.7rem] leading-[1.1]">
                  <Link href={`/news/${item.slug}`} className="transition-colors hover:text-brass">
                    {item.title}
                  </Link>
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/62">{item.excerpt}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Looking for a reliable natural stone partner?"
        description="Let's discuss your next project and find the right stone solutions for your business."
        primaryLabel="Contact Us"
        primaryHref="/contact"
        secondaryLabel="Get A Quote"
        secondaryHref="/contact?intent=quote#inquiry"
      />
    </>
  );
}
