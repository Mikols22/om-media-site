import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import BlogBody from "@/components/BlogBody";
import { blogPosts, getBlogPost } from "@/content/blog";
import { formatPostDate, readingMinutes } from "@/content/blog/types";
import { buildArticleSchema } from "@/lib/articleSchema";
import { buildBreadcrumbSchema } from "@/lib/breadcrumbSchema";

export const dynamicParams = false;

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};

  return {
    title: `${post.title} | OM Media`,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      publishedTime: post.date,
      authors: [post.author],
      images: [{ url: post.hero.src, alt: post.hero.alt }],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const related = blogPosts
    .filter((item) => item.slug !== post.slug && item.category === post.category)
    .slice(0, 3);

  return (
    <main className="min-h-screen bg-black pb-32 pt-36 lg:pt-48">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildArticleSchema(post)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildBreadcrumbSchema([
              { name: "Journal", path: "/blog" },
              { name: post.title, path: `/blog/${post.slug}` },
            ]),
          ),
        }}
      />

      <article className="mx-auto max-w-3xl px-6 lg:px-0">
        <Link
          href="/blog"
          className="text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-500 transition-colors duration-300 hover:text-white"
        >
          ← Journal
        </Link>

        <p className="mt-10 text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-500">
          {post.category}
        </p>
        <h1 className="mt-5 text-4xl font-bold leading-[1.1] tracking-[-0.02em] text-white lg:text-5xl">
          {post.title}
        </h1>
        <p className="mt-8 text-sm text-neutral-500">
          {post.author} · {formatPostDate(post.date)} · {readingMinutes(post)} min
          read
        </p>

        <div className="relative mt-12 aspect-[16/9] w-full overflow-hidden bg-neutral-950">
          <Image
            src={post.hero.src}
            alt={post.hero.alt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 768px"
            className="object-cover"
          />
        </div>

        <div className="mt-16">
          <BlogBody blocks={post.blocks} />
        </div>

        <div className="mt-20 border-t border-white/10 pt-10">
          <p className="text-lg leading-relaxed text-neutral-300">
            OM Media produces photography, video, and social content for real
            estate, hospitality, and design brands from our studio in
            Doylestown, PA.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-6">
            <Link
              href="/book"
              className="bg-white px-7 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-black transition-colors duration-300 hover:bg-neutral-200"
            >
              Book a Shoot
            </Link>
            <Link
              href="/contact"
              className="text-[11px] font-medium uppercase tracking-[0.2em] text-white/60 transition-colors duration-300 hover:text-white"
            >
              Get in touch
            </Link>
          </div>
        </div>

        {post.tags.length > 0 && (
          <ul className="mt-14 flex flex-wrap gap-x-3 gap-y-2">
            {post.tags.map((tag) => (
              <li
                key={tag}
                className="border border-white/15 px-3 py-1.5 text-[10px] uppercase tracking-[0.14em] text-neutral-500"
              >
                {tag}
              </li>
            ))}
          </ul>
        )}
      </article>

      {related.length > 0 && (
        <section className="mx-auto mt-28 max-w-6xl px-6 lg:px-12">
          <h2 className="text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-500">
            More in {post.category}
          </h2>
          <div className="mt-10 grid gap-x-10 gap-y-14 lg:grid-cols-3">
            {related.map((item) => (
              <Link key={item.slug} href={`/blog/${item.slug}`} className="group block">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-950">
                  <Image
                    src={item.hero.src}
                    alt={item.hero.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <h3 className="mt-5 text-lg font-semibold leading-snug text-white transition-colors duration-300 group-hover:text-neutral-300">
                  {item.title}
                </h3>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
