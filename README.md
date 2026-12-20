

## Blog hub, service catalog & project ideas

- `src/lib/blog-hub.ts` - connection to blogs.projectduniya.com (links, UTM tags, live latest posts with fallback).
- `src/components/BlogBridge.tsx` - reusable "read more on our blog" panel (used on services, service pages, project ideas, FAQ, locations, guides).
- `src/lib/data/service-catalog.ts` + `src/components/ServiceCatalog.tsx` - structured 46-service catalog on `/services` (OfferCatalog JSON-LD).
- `src/lib/data/project-ideas.ts` + `src/components/IdeasExplorer.tsx` - 120 searchable/filterable project ideas on `/project-ideas` (ItemList + FAQ JSON-LD).

## Blog (WordPress-powered)

- Header "Blog" -> `/blog`. The page lists posts fetched live from `blogs.projectduniya.com` through the WordPress REST API; `/blog/<slug>` shows the full post on this site.
- Code: `src/lib/wordpress.ts` (fetch, sanitise, cache 1 hour), `src/components/WpPostCard.tsx`, `src/app/blog/`. Post body styles: `.wp-content` in `globals.css`.
- Each post's canonical URL points to the WordPress original, so search engines do not see duplicate content.
- Requirements on the WordPress side: the REST API must be public (`/?rest_route=/wp/v2/posts`) and featured images must be served from `/wp-content/uploads/` (allowed in `next.config.mjs`).
- To change the blog host, edit `siteConfig.blogUrl` in `src/lib/site.ts`.
