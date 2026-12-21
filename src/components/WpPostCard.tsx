import Image from "next/image";
import { Calendar } from "lucide-react";
import type { WpPost } from "@/lib/wordpress";

const fmt = (d: string) =>
  new Date(d).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

const withUtm = (url: string, campaign: string) =>
  `${url}${url.includes("?") ? "&" : "?"}utm_source=projectduniya.com&utm_medium=site&utm_campaign=${campaign}`;

/** WordPress post card (same look as the homepage blog block). Opens the original post on the blog. */
export default function WpPostCard({
  post,
  priority = false,
  campaign = "blog_page",
  as: Heading = "h2",
}: {
  post: WpPost;
  priority?: boolean;
  campaign?: string;
  as?: "h2" | "h3";
}) {
  return (
    <a
      href={withUtm(post.link, campaign)}
      data-track={`${campaign}_post_click`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      <div className="relative aspect-[16/9] overflow-hidden bg-slate-100">
        {post.image && (
          <Image
            src={post.image}
            alt={post.imageAlt}
            width={600}
            height={338}
            priority={priority}
            unoptimized
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-3 flex items-center justify-between gap-3">
          <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">{post.category}</span>
          <span className="flex items-center gap-1 text-xs text-slate-600">
            <Calendar className="h-3 w-3" aria-hidden="true" />
            {fmt(post.date)}
          </span>
        </div>
        <Heading className="mb-4 text-lg font-bold leading-snug text-navy line-clamp-3">{post.title}</Heading>
        <span className="mt-auto inline-flex items-center gap-1 text-sm font-semibold text-blue-700">
          Read Article <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
        </span>
      </div>
    </a>
  );
}
