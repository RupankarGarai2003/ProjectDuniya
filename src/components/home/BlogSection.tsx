import Link from "next/link";
import WpPostCard from "@/components/WpPostCard";
import { getWpPosts } from "@/lib/wordpress";

/** Homepage blog block: the 3 newest posts from blogs.projectduniya.com (refreshed every 10 minutes). */
const BlogSection = async () => {
  const { posts } = await getWpPosts({ perPage: 3 });

  return (
    <section id="blog" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-14">
          <span className="badge-pill badge-secondary mb-6 inline-block">FROM OUR BLOG</span>
          <h2 className="section-title text-2xl md:text-3xl">Fresh from the ProjectDuniya Blog</h2>
          <p className="mt-2 text-sm text-slate-600">Project ideas, tutorials and tech insights for students.</p>
        </div>

        {posts.length > 0 && (
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {posts.map((post) => (
              <WpPostCard key={post.id} post={post} campaign="home_latest" as="h3" />
            ))}
          </div>
        )}

        <div className="text-center mt-10">
          <Link
            href="/blog"
            data-track="home_blog_hub_click"
            className="inline-flex rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-white shadow hover:shadow-lg transition"
          >
            View All Articles →
          </Link>
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
