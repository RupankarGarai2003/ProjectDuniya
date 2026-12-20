import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Calendar, Clock } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import WpPostCard from "@/components/WpPostCard";
import { Button } from "@/components/ui/button";
import { getRelatedWpPosts, getWpPostBySlug } from "@/lib/wordpress";
import { siteConfig } from "@/lib/site";
import { absoluteUrl, pageMeta } from "@/lib/seo";

export const revalidate = 3600;

type Params = Promise<{ slug: string }>;

const fmt = (d: string) =>
  new Date(d).toLocaleDateString("en-US", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const post = await getWpPostBySlug(slug);
  if (!post) return {};
  const meta = pageMeta({
    title: post.title,
    description: post.excerpt.slice(0, 160),
    path: `/blog/${post.slug}`,
    image: post.image,
    type: "article",
    publishedTime: post.date,
    modifiedTime: post.modified,
  });
  // The WordPress post is the original, so it stays the canonical URL (no duplicate-content split).
  return { ...meta, alternates: { canonical: post.link } };
}

export default async function BlogPostPage({ params }: { params: Params }) {
  const { slug } = await params;
  const post = await getWpPostBySlug(slug);
  if (!post) notFound();

  const related = await getRelatedWpPosts(post, 2);
  const url = absoluteUrl(`/blog/${post.slug}`);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    mainEntityOfPage: { "@type": "WebPage", "@id": post.link },
    headline: post.title,
    description: post.excerpt,
    ...(post.image ? { image: post.image } : {}),
    datePublished: post.date,
    dateModified: post.modified,
    articleSection: post.category,
    inLanguage: "en",
    author: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
      logo: { "@type": "ImageObject", url: absoluteUrl(siteConfig.logo) },
    },
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHeader title={post.title} crumbs={[{ label: "Blog", href: "/blog" }, { label: post.title }]} />

      <article className="py-16 bg-background">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-8">
            <span className="flex items-center gap-1">
              <Calendar className="w-4 h-4" aria-hidden="true" /> Published {fmt(post.date)}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4" aria-hidden="true" /> {post.readTime}
            </span>
            <span className="badge-pill badge-secondary text-xs">{post.category}</span>
          </div>

          {post.image && (
            <Image
              src={post.image}
              alt={post.imageAlt || post.title}
              width={768}
              height={400}
              sizes="(max-width: 768px) 100vw, 768px"
              priority
              className="w-full rounded-2xl mb-10 object-cover max-h-[400px]"
            />
          )}

          <div className="wp-content" dangerouslySetInnerHTML={{ __html: post.content }} />

          <div className="mt-14 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl p-8 text-white text-center">
            <h2 className="text-xl font-bold mb-3">Need hands-on help with your project?</h2>
            <p className="text-sm text-white/90 mb-6">
              Our team can guide you from topic selection to final submission - see our{" "}
              <Link href="/services" className="underline font-semibold">services</Link>.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button asChild className="bg-white text-indigo-700 hover:bg-white/90">
                <Link href="/contact" data-track="quote_cta_click">Get Custom Quote</Link>
              </Button>
              <Button asChild variant="outline" className="border-white/40 bg-white/10 text-white hover:bg-white/20">
                <a href={siteConfig.whatsapp} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
              </Button>
            </div>
          </div>

          {related.length > 0 && (
            <section className="mt-16" aria-labelledby="more-articles">
              <h2 id="more-articles" className="text-2xl md:text-3xl font-bold text-navy mb-8">More Articles</h2>
              <div className="grid sm:grid-cols-2 gap-6">
                {related.map((p) => (
                  <WpPostCard key={p.id} post={p} />
                ))}
              </div>
            </section>
          )}
        </div>
      </article>
    </main>
  );
}
