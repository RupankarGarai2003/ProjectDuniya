# ProjectDuniya route and blog cleanup

## What changed
- Rebuilt `/services` as a service catalogue using the existing `services` data.
- Rebuilt `/projects` as a project-category directory.
- Rebuilt `/projects/[category]` as a category landing page listing its project areas.
- Kept `/services/[slug]` and `/projects/[category]/[item]` as the individual detail pages.
- Removed the duplicate on-site blog article/listing implementation and its local blog data/components.
- Kept the main Header `Blog` navigation linked to `https://blogs.projectduniya.com` through the existing `blogLink()` helper.
- Removed the old `Guides` header item; the local footer guide link now points to `/project-ideas`.
- Homepage blog cards continue to load the latest WordPress posts.
- Old `/blog` and `/blog/*` URLs permanently redirect to the WordPress blog homepage.
- Replaced remaining internal links to deleted local blog posts with WordPress category links or the local `/project-ideas` page.
- Removed local blog URLs from the sitemap.

## Files changed
- `src/app/services/page.tsx`
- `src/app/projects/page.tsx`
- `src/app/projects/[category]/page.tsx`
- `src/app/projects/[category]/[item]/page.tsx` (WordPress guide link)
- `src/components/home/BlogSection.tsx`
- `src/components/layout/Header.tsx`
- `src/components/layout/Footer.tsx`
- `src/components/home/Hero.tsx`
- `src/components/LocationTemplate.tsx`
- `src/app/project-ideas/page.tsx`
- `src/app/not-found.tsx`
- `src/app/sitemap.ts`
- `next.config.mjs`

## Removed local-only blog files
- `src/app/blog/`
- `src/lib/data/blog.ts`
- `src/components/BlogCard.tsx`
- `src/components/BlogContent.tsx`

## Deploy
After replacing your local project with this archive, run:

```powershell
npm install
npm run typecheck
npm run build
git add .
git commit -m "Fix services and projects routes; use WordPress blog only"
git push origin main
```

Vercel should deploy from the updated `main` branch.
