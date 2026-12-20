import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import WpPostCard from "@/components/WpPostCard";
import { Button } from "@/components/ui/button";
import { getWpCategories, getWpPosts } from "@/lib/wordpress";
import { blogLink } from "@/lib/blog-hub";
import { pageMeta } from "@/lib/seo";

export const revalidate = 3600;

type SearchParams = Promise<{ page?: string; category?: string }>;

export const metadata: Metadata = pageMeta({
  title: "Blog - Project Ideas, Tutorials & Student Guides",
  description:
    "Project ideas, coding tutorials, AI/ML guides, thesis and career tips for students from the ProjectDuniya blog.",
  path: "/blog",
});

const href = (page: number, category?: string) => {
  const q = new URLSearchParams();
  if (category) q.set("category", category);
  if (page > 1) q.set("page", String(page));
  const s = q.toString();
  return s ? `/blog?${s}` : "/blog";
};

export default async function BlogPage({ searchParams }: { searchParams: SearchParams }) {
  const sp = await searchParams;
  const page = Math.max(1, parseInt(sp.page ?? "1", 10) || 1);
  const categories = await getWpCategories();
  const active = categories.find((c) => c.slug === sp.category);
  const { posts, totalPages, ok } = await getWpPosts({ page, perPage: 9, categoryId: active?.id });

  return (
    <main>
      <PageHeader
        title="ProjectDuniya Blog"
        description="Project ideas, tutorials and practical guides for students and developers."
        crumbs={[{ label: "Blog" }]}
      />

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 max-w-6xl">
          {categories.length > 0 && (
            <nav aria-label="Blog categories" className="mb-10 flex flex-wrap justify-center gap-2">
              <Link
                href="/blog"
                className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition ${
                  !active ? "border-indigo-600 bg-indigo-600 text-white" : "border-indigo-200 bg-white text-indigo-700 hover:bg-indigo-600 hover:text-white"
                }`}
              >
                All
              </Link>
              {categories.map((c) => (
                <Link
                  key={c.id}
                  href={href(1, c.slug)}
                  className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition ${
                    active?.id === c.id ? "border-indigo-600 bg-indigo-600 text-white" : "border-indigo-200 bg-white text-indigo-700 hover:bg-indigo-600 hover:text-white"
                  }`}
                >
                  {c.name} <span className="opacity-60">({c.count})</span>
                </Link>
              ))}
            </nav>
          )}

          {posts.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {posts.map((post, i) => (
                <WpPostCard key={post.id} post={post} priority={i < 3} />
              ))}
            </div>
          ) : (
            <div className="mx-auto max-w-lg rounded-2xl border border-border bg-card p-10 text-center">
              <h2 className="mb-2 text-xl font-bold text-navy">{ok ? "No articles found" : "Blog is temporarily unavailable"}</h2>
              <p className="mb-6 text-sm text-muted-foreground">
                {ok ? "There are no articles here yet." : "We couldn't load the latest articles right now. You can read them directly on our blog."}
              </p>
              <Button asChild>
                <a href={blogLink("", "blog_page_fallback")}>Open the blog ↗</a>
              </Button>
            </div>
          )}

          {totalPages > 1 && (
            <nav aria-label="Pagination" className="mt-12 flex items-center justify-center gap-3 text-sm font-semibold">
              {page > 1 && (
                <Link href={href(page - 1, active?.slug)} className="rounded-full border border-border bg-white px-5 py-2 hover:border-primary">
                  ← Newer
                </Link>
              )}
              <span className="text-muted-foreground">Page {page} of {totalPages}</span>
              {page < totalPages && (
                <Link href={href(page + 1, active?.slug)} className="rounded-full border border-border bg-white px-5 py-2 hover:border-primary">
                  Older →
                </Link>
              )}
            </nav>
          )}
        </div>
      </section>
    </main>
  );
}
