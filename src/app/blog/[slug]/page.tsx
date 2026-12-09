import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Calendar,
  Clock,
  User,
  ArrowLeft,
  Phone,
  CheckCircle2,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/BrandIcons";
import { blogPosts, getBlogBySlug } from "@/data/blogs";
import { siteConfig, buildWhatsAppLink } from "@/config/site.config";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { getArticleSchema } from "@/lib/schema";

interface BlogArticlePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) {
    return { title: "Article Not Found | FB Tour & Travels" };
  }

  return {
    title: post.metaTitle,
    description: post.metaDescription,
    alternates: {
      canonical: `/blog/${post.slug}/`,
    },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.metaDescription,
      publishedTime: post.publishedIso,
      authors: [siteConfig.founder],
      images: [
        {
          url: post.image,
          width: 900,
          height: 500,
          alt: post.imageAlt,
        },
      ],
    },
  };
}

export default async function BlogArticlePage({
  params,
}: BlogArticlePageProps) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);

  if (!post) {
    notFound();
  }

  const otherPosts = blogPosts.filter((p) => p.slug !== post.slug);
  const waHref = buildWhatsAppLink(
    `Hi ${siteConfig.brandName}, I read your article "${post.title}" and would like help planning my trip.`
  );

  return (
    <>
      <JsonLd data={getArticleSchema(post)} />
      <Breadcrumbs
        items={[
          { name: "Travel Blog", path: "/blog/" },
          { name: post.title, path: `/blog/${post.slug}/` },
        ]}
      />

      <article className="py-10 sm:py-14 bg-white">
        <div className="max-w-[860px] mx-auto px-4 sm:px-6">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1E40C8] hover:text-[#14287F] mb-4"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            Back to All Articles
          </Link>

          <span className="inline-block px-3 py-1 rounded-full bg-[#166534] border border-[#14532D] text-white text-xs font-bold uppercase tracking-wider">
            {post.category}
          </span>

          <h1 className="mt-3 text-[26px] sm:text-[38px] font-extrabold text-[#111111] leading-tight">
            {post.title}
          </h1>

          <div className="mt-4 flex flex-wrap items-center gap-4 text-xs sm:text-sm text-[#5B6470] border-b border-slate-100 pb-5">
            <span className="inline-flex items-center gap-1.5">
              <User className="w-4 h-4 text-[#1E40C8]" aria-hidden="true" />
              {post.author}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-[#1E40C8]" aria-hidden="true" />
              <time dateTime={post.publishedIso}>{post.publishedDate}</time>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-[#1E40C8]" aria-hidden="true" />
              {post.readTime}
            </span>
          </div>

          <div className="mt-6 rounded-2xl overflow-hidden shadow-md bg-[#EAF6FB] aspect-[16/9]">
            <img
              src={post.image}
              alt={post.imageAlt}
              width={900}
              height={506}
              fetchPriority="high"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Article Body */}
          <div className="mt-8 space-y-8">
            {post.sections.map((sec) => (
              <section key={sec.heading}>
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#14287F] leading-snug">
                  {sec.heading}
                </h2>
                <div className="mt-3 space-y-3.5 text-[15px] sm:text-[16px] text-[#111111]/85 leading-[1.8]">
                  {sec.paragraphs.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>
                {sec.bullets && (
                  <ul className="mt-4 space-y-2.5 rounded-xl bg-[#EAF6FB]/60 border border-[#1E40C8]/12 p-4 sm:p-5">
                    {sec.bullets.map((bullet, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm sm:text-[15px] text-[#111111]"
                      >
                        <CheckCircle2
                          className="w-4 h-4 text-[#1E40C8] shrink-0 mt-1"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          {/* Inline Trip Planning CTA Box */}
          <div className="mt-10 rounded-2xl bg-gradient-to-r from-[#14287F] to-[#1E40C8] p-6 sm:p-8 text-white">
            <h2 className="text-xl sm:text-2xl font-extrabold">
              Ready to Plan Your Kashmir or Leh Ladakh Trip?
            </h2>
            <p className="mt-2 text-sm sm:text-[15px] text-[#EAF6FB]">
              Speak directly with our Srinagar office for customized{" "}
              <Link
                href="/packages"
                className="underline text-white font-semibold hover:text-[#EAF6FB]"
              >
                tour packages
              </Link>
              ,{" "}
              <Link
                href="/services#houseboat-booking"
                className="underline text-white font-semibold hover:text-[#EAF6FB]"
              >
                Dal Lake houseboats
              </Link>
              ,{" "}
              <Link
                href="/services#hotel-booking"
                className="underline text-white font-semibold hover:text-[#EAF6FB]"
              >
                hotels
              </Link>{" "}
              and{" "}
              <Link
                href="/services#taxi-transportation-services"
                className="underline text-white font-semibold hover:text-[#EAF6FB]"
              >
                taxi services
              </Link>
              .
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#166534] hover:bg-[#14532D] text-white font-bold text-sm transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4" />
                Chat on WhatsApp
              </a>
              <a
                href={siteConfig.phone1Href}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#14532D] hover:bg-[#166534] border border-white/25 text-white font-bold text-sm transition-colors"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                Call {siteConfig.phone1Display}
              </a>
            </div>
          </div>

          {/* Related Articles */}
          <div className="mt-12 pt-8 border-t border-slate-200">
            <h2 className="text-xl font-extrabold text-[#111111] mb-4">
              More Travel Guides
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {otherPosts.map((other) => (
                <Link
                  key={other.slug}
                  href={`/blog/${other.slug}`}
                  className="rounded-xl border border-slate-200 p-4 hover:border-[#1E40C8] transition-colors bg-[#EAF6FB]/25"
                >
                  <p className="text-[11px] font-bold uppercase text-[#1E40C8]">
                    {other.category}
                  </p>
                  <h3 className="mt-1 text-base font-bold text-[#111111]">
                    {other.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#5B6470] line-clamp-2">
                    {other.excerpt}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
