

## Blog hub, service catalog & project ideas

- `src/lib/blog-hub.ts` - connection to blogs.projectduniya.com (links and UTM tags).
- `src/components/BlogBridge.tsx` - reusable "read more on our blog" panel (used on services, service pages, project ideas, FAQ, locations).
- `src/lib/data/service-catalog.ts` + `src/components/ServiceCatalog.tsx` - structured 46-service catalog on `/services` (OfferCatalog JSON-LD).
- `src/lib/data/project-ideas.ts` + `src/components/IdeasExplorer.tsx` - 120 searchable/filterable project ideas on `/project-ideas` (ItemList + FAQ JSON-LD).

## Blog (WordPress-powered)

- Header "Blog" -> `/blog`: a card grid of posts fetched live from `blogs.projectduniya.com` (WordPress REST API, refreshed every 10 minutes), with category filters and pagination. Each card opens the original post on the WordPress blog.
- Code: `src/lib/wordpress.ts`, `src/components/WpPostCard.tsx`, `src/app/blog/page.tsx`. Queries are deliberately small (`_fields`, no `_embed`, no post content) with a retry, so a slow WordPress host cannot break the site.
- To change the blog host, edit `siteConfig.blogUrl` in `src/lib/site.ts`.
