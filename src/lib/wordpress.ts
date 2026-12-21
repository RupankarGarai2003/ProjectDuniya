import { siteConfig } from "@/lib/site";

/**
 * Reads posts from the WordPress blog (blogs.projectduniya.com) via its public REST API.
 *
 * Built to be light and resilient (a slow shared host must not break the site):
 *  - small `_fields` queries, no `_embed`, no post content;
 *  - featured images and category names come from two extra small requests;
 *  - one retry, browser-like User-Agent, short ISR cache (10 min); failed requests are not cached;
 *  - helpers never throw; an empty list means "WordPress could not be reached".
 */

const REVALIDATE = 600;
const API = `${siteConfig.blogUrl}/?rest_route=/wp/v2`;
const HEADERS = {
  Accept: "application/json",
  "User-Agent": "Mozilla/5.0 (compatible; ProjectDuniyaSite/1.0; +https://www.projectduniya.com)",
};

export interface WpPost {
  id: number;
  slug: string;
  title: string;
  /** Canonical URL of the post on the WordPress site. */
  link: string;
  image?: string;
  imageAlt: string;
  date: string; // ISO
  category: string;
}

export interface WpCategory {
  id: number;
  slug: string;
  name: string;
  count: number;
}

const ENTITIES: Record<string, string> = {
  "&amp;": "&", "&lt;": "<", "&gt;": ">", "&quot;": '"', "&#039;": "'", "&#8217;": "’", "&#8216;": "‘",
  "&#8220;": "“", "&#8221;": "”", "&#8211;": "–", "&#8212;": "—", "&#8230;": "…", "&nbsp;": " ", "&hellip;": "…",
};

function decodeEntities(s: string): string {
  return s
    .replace(/<[^>]+>/g, "")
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

/** GET with one retry. Only successful (200) responses are stored in Next's cache, so a failure is never cached. */
async function wpFetch(path: string): Promise<Response | null> {
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const res = await fetch(`${API}${path}`, {
        headers: HEADERS,
        signal: AbortSignal.timeout(10000),
        next: { revalidate: REVALIDATE },
      });
      if (res.ok) return res;
      if (res.status === 400) return res; // page number past the last page
    } catch {
      /* try again */
    }
  }
  return null;
}

export async function getWpCategories(): Promise<WpCategory[]> {
  const res = await wpFetch("/categories&per_page=100&hide_empty=true&orderby=count&order=desc&_fields=id,slug,name,count");
  if (!res?.ok) return [];
  try {
    const data = (await res.json()) as WpCategory[];
    return data
      .filter((c) => c.slug !== "uncategorized" && c.count > 0)
      .map((c) => ({ ...c, name: decodeEntities(c.name) }));
  } catch {
    return [];
  }
}

interface RawPost {
  id: number;
  slug: string;
  link: string;
  date: string;
  title: { rendered: string };
  featured_media: number;
  categories: number[];
}

interface RawMedia {
  id: number;
  alt_text?: string;
  source_url?: string;
  media_details?: { sizes?: Record<string, { source_url: string }> };
}

async function getMediaMap(ids: number[]): Promise<Map<number, RawMedia>> {
  const map = new Map<number, RawMedia>();
  const unique = [...new Set(ids.filter((n) => n > 0))];
  if (!unique.length) return map;
  const res = await wpFetch(`/media&include=${unique.join(",")}&per_page=${unique.length}&_fields=id,alt_text,source_url,media_details`);
  if (!res?.ok) return map;
  try {
    for (const m of (await res.json()) as RawMedia[]) map.set(m.id, m);
  } catch {
    /* ignore */
  }
  return map;
}

export async function getWpPosts(opts: { page?: number; perPage?: number; categoryId?: number } = {}) {
  const { page = 1, perPage = 9, categoryId } = opts;
  const empty = { posts: [] as WpPost[], totalPages: 0, totalPosts: 0, ok: false };

  const res = await wpFetch(
    `/posts&per_page=${perPage}&page=${page}&_fields=id,slug,link,date,title,featured_media,categories` +
      (categoryId ? `&categories=${categoryId}` : ""),
  );
  if (!res) return empty;
  if (!res.ok) return { ...empty, ok: res.status === 400 };

  let raw: RawPost[];
  try {
    raw = (await res.json()) as RawPost[];
  } catch {
    return empty;
  }

  const [media, categories] = await Promise.all([getMediaMap(raw.map((p) => p.featured_media)), getWpCategories()]);
  const catName = new Map(categories.map((c) => [c.id, c.name]));

  const posts: WpPost[] = raw.map((p) => {
    const m = media.get(p.featured_media);
    const sizes = m?.media_details?.sizes;
    return {
      id: p.id,
      slug: p.slug,
      title: decodeEntities(p.title.rendered),
      link: p.link,
      image: sizes?.medium_large?.source_url ?? sizes?.large?.source_url ?? m?.source_url,
      imageAlt: m?.alt_text ? decodeEntities(m.alt_text) : "",
      date: p.date,
      category: p.categories.map((id) => catName.get(id)).find(Boolean) ?? "Blog",
    };
  });

  return {
    posts,
    totalPages: Number(res.headers.get("x-wp-totalpages") ?? 1),
    totalPosts: Number(res.headers.get("x-wp-total") ?? posts.length),
    ok: true,
  };
}
