import Link from "next/link";
import { Calendar, ArrowRight } from "lucide-react";
import { blogPosts } from "@/data/blogs";

interface BlogSectionProps {
  showViewAll?: boolean;
  headingAs?: "h1" | "h2";
}

export function BlogSection({
  showViewAll = true,
  headingAs = "h2",
}: BlogSectionProps) {
  return (
    <section
      id="travel-stories"
      className="py-12 sm:py-16 bg-[#EAF6FB]/40 border-t border-[#1E40C8]/8"
    >
      <div className="max-w-[1180px] mx-auto px-4 sm:px-6">
        <div className="flex items-end justify-between gap-4 mb-7">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#1E40C8] mb-1">
              From The Blog
            </p>
            {headingAs === "h1" ? (
              <h1 className="text-[28px] sm:text-[36px] font-extrabold text-[#111111] leading-tight">
                Travel Stories &amp; Guides
              </h1>
            ) : (
              <h2 className="text-[26px] sm:text-[34px] font-extrabold text-[#111111] leading-tight">
                Travel Stories &amp; Guides
              </h2>
            )}
            <p className="mt-1.5 text-[15px] text-[#5B6470]">
              Practical planning tips, seasonal guides and local insights for
              Kashmir &amp; Leh Ladakh.
            </p>
          </div>

          {showViewAll && (
            <Link
              href="/blog"
              className="hidden sm:inline-flex items-center gap-1.5 text-sm font-bold text-[#14287F] hover:text-[#1E40C8] transition-colors shrink-0"
            >
              <span>View All Articles</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          )}
        </div>

        {/* 3 Blog Cards (Reference card style) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {blogPosts.map((post) => (
            <article
              key={post.slug}
              className="group rounded-[12px] bg-white border border-slate-200/80 shadow-[0_2px_10px_rgba(20,40,127,0.04)] hover:shadow-[0_12px_28px_rgba(20,40,127,0.10)] overflow-hidden transition-all flex flex-col justify-between"
            >
              <div>
                <Link
                  href={`/blog/${post.slug}`}
                  className="block relative aspect-[16/9] overflow-hidden bg-[#EAF6FB]"
                >
                  <img
                    src={post.image}
                    alt={post.imageAlt}
                    width={640}
                    height={360}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#166534]/95 text-white text-[10px] font-bold uppercase tracking-wider">
                    {post.category}
                  </span>
                </Link>

                <div className="p-4 sm:p-5">
                  <div className="flex items-center gap-2 text-[11.5px] text-[#5B6470] font-medium">
                    <Calendar
                      className="w-3.5 h-3.5 text-[#1E40C8]"
                      aria-hidden="true"
                    />
                    <time dateTime={post.publishedIso}>
                      {post.publishedDate}
                    </time>
                    <span>•</span>
                    <span>{post.readTime}</span>
                  </div>

                  <h3 className="mt-2 text-[17px] font-bold text-[#111111] group-hover:text-[#1E40C8] transition-colors leading-snug line-clamp-2">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h3>

                  <p className="mt-2 text-[14px] text-[#5B6470] leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              <div className="px-4 sm:px-5 pb-4 pt-1">
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1.5 min-h-[28px] text-xs font-extrabold text-[#14287F] hover:text-[#1E40C8] transition-colors"
                >
                  <span>Read Article</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {showViewAll && (
          <div className="mt-6 text-center sm:hidden">
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-[#14287F] text-[#14287F] font-bold text-xs"
            >
              <span>View All Articles</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
