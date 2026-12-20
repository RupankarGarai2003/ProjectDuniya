import { siteConfig } from "@/lib/site";

/**
 * Reads posts from the WordPress blog (blogs.projectduniya.com) through its public REST API
 * and exposes them to the Next.js site. Do NOT add `_fields` to the queries: it drops `_embedded`
 * (featured images + categories). `?rest_route=` works with any permalink structure.
 * Every request is cached for 1 hour (ISR) and none of these helpers ever throws.
 */

const REVALIDATE = 3600;
const API = `${siteConfig.blogUrl}/?rest_route=/wp/v2`;

export interface WpPost {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  /** Canonical URL of the post on the WordPress site. */
  link: string;
  image?: string;
  imageAlt: string;
  date: string; // ISO
  modified: string; // ISO
  category: string;
  readTime: string;
}

export interface WpCategory {
  id: number;
  slug: string;
  name: string;
  count: number;
}

interface RawPost {
  id: number;
  slug: string;
  link: string;
  date: string;
  modified: string;
  title: { rendered: string };
  excerpt: { rendered: string };
  _embedded?: {
    "wp:featuredmedia"?: Array<{
      source_url?: string;
      alt_text?: string;
      media_details?: { sizes?: Record<string, { source_url: string }> };
    }>;
    "wp:term"?: Array<Array<{ name: string; taxonomy: string }>>;
  };
}

const ENTITIES: Record<string, string> = {
  "&amp;": "&", "&lt;": "<", "&gt;": ">", "&quot;": '"', "&#039;": "'", "&#8217;": "’", "&#8216;": "‘",
  "&#8220;": "“", "&#8221;": "”", "&#8211;": "–", "&#8212;": "—", "&#8230;": "…", "&nbsp;": " ", "&hellip;": "…",
};

export function decodeEntities(s: string): string {
  return s
    .replace(/&(#\d+|#x[0-9a-f]+|[a-z]+);/gi, (m) => {
      if (ENTITIES[m]) return ENTITIES[m];
      const num = /^&#(\d+);$/.exec(m);
      if (num) return String.fromCodePoint(Number(num[1]));
      const hex = /^&#x([0-9a-f]+);$/i.exec(m);
      if (hex) return String.fromCodePoint(parseInt(hex[1], 16));
      return m;
    })
    .trim();
}

export const stripHtml = (html: string) => decodeEntities(html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " "));

function toPost(p: RawPost): WpPost {
  const media = p._embedded?.["wp:featuredmedia"]?.[0];
  const sizes = media?.media_details?.sizes;
  const image = sizes?.medium_large?.source_url ?? media?.source_url;
  const cat = p._embedded?.["wp:term"]?.flat().find((t) => t.taxonomy === "category")?.name;
  const words = stripHtml(p.excerpt.rendered).split(/\s+/).filter(Boolean).length;
  return {
    id: p.id,
    slug: p.slug,
    title: decodeEntities(p.title.rendered),
    excerpt: stripHtml(p.excerpt.rendered),
    link: p.link,
    image,
    imageAlt: media?.alt_text ? decodeEntities(media.alt_text) : "",
    date: p.date,
    modified: p.modified,
    category: cat ? decodeEntities(cat) : "Blog",
    readTime: `${Math.max(1, Math.round(words / 200))} min read`,
  };
}

async function wpFetch(path: string) {
  return fetch(`${API}${path}`, { next: { revalidate: REVALIDATE }, signal: AbortSignal.timeout(8000) });
}

export async function getWpCategories(): Promise<WpCategory[]> {
  try {
    const res = await wpFetch("/categories&per_page=100&hide_empty=true&orderby=count&order=desc");
    if (!res.ok) return [];
    const data = (await res.json()) as WpCategory[];
    return data
      .filter((c) => c.slug !== "uncategorized" && c.count > 0)
      .map((c) => ({ ...c, name: decodeEntities(c.name) }));
  } catch {
    return [];
  }
}

export async function getWpPosts(opts: { page?: number; perPage?: number; categoryId?: number } = {}) {
  const { page = 1, perPage = 9, categoryId } = opts;
  try {
    const res = await wpFetch(
      `/posts&per_page=${perPage}&page=${page}&_embed=wp:featuredmedia,wp:term` +
        (categoryId ? `&categories=${categoryId}` : ""),
    );
    // WordPress answers 400 when the page number is past the last page.
    if (!res.ok) return { posts: [] as WpPost[], totalPages: 0, totalPosts: 0, ok: res.status === 400 };
    const data = (await res.json()) as RawPost[];
    return {
      posts: data.map(toPost),
      totalPages: Number(res.headers.get("x-wp-totalpages") ?? 1),
      totalPosts: Number(res.headers.get("x-wp-total") ?? data.length),
      ok: true,
    };
  } catch {
    return { posts: [] as WpPost[], totalPages: 0, totalPosts: 0, ok: false };
  }
}
