import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { categories } from "@/lib/data/categories";
import { siteConfig } from "@/lib/site";
import { absoluteUrl, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Student Project Categories",
  description:
    "Browse ProjectDuniya project categories: coding and development, data and AI, research and writing, career support and design. Pick a category to see the help we offer.",
  path: "/projects",
});

const url = absoluteUrl("/projects");

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${url}#page`,
      url,
      name: "Project categories",
      isPartOf: { "@id": `${siteConfig.url}/#website` },
    },
    {
      "@type": "ItemList",
      name: "Project categories",
      numberOfItems: categories.length,
      itemListElement: categories.map((c, n) => ({
        "@type": "ListItem",
        position: n + 1,
        name: c.name,
        url: absoluteUrl(`/projects/${c.slug}`),
      })),
    },
  ],
};

export default function ProjectsPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHeader
        title="Projects"
        description="Choose a category to see the project help we offer, from coding and data to research, writing and presentations."
        crumbs={[{ label: "Projects" }]}
      />

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 max-w-6xl space-y-14">
          {categories.map((c) => (
            <div key={c.slug}>
              <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
                <div className="max-w-2xl">
                  <h2 className="text-2xl font-bold text-navy">{c.name}</h2>
                  <p className="mt-1 text-sm text-muted-foreground">{c.description}</p>
                </div>
                <Link
                  href={`/projects/${c.slug}`}
                  className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
                >
                  View category <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {c.items.map((i) => (
                  <Link
                    key={i.slug}
                    href={`/projects/${c.slug}/${i.slug}`}
                    className="bg-card border border-border rounded-2xl p-5 text-center card-hover hover:border-primary transition"
                  >
                    <Image src={i.image} alt="" width={96} height={96} className="w-24 h-24 object-contain mx-auto mb-4" />
                    <h3 className="text-sm font-bold text-navy">{i.name}</h3>
                  </Link>
                ))}
              </div>
            </div>
          ))}

          <div className="rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 p-8 text-center text-white">
            <h2 className="mb-3 text-xl font-bold">Can&apos;t find what you need?</h2>
            <p className="mb-6 text-sm text-white/90">Share your requirement and we&apos;ll send a free, no-obligation quote.</p>
            <div className="flex flex-col justify-center gap-3 sm:flex-row">
              <Button asChild className="bg-white text-indigo-700 hover:bg-white/90">
                <Link href="/contact" data-track="projects_quote_click">Get Custom Quote</Link>
              </Button>
              <Button asChild variant="outline" className="border-white/40 bg-white/10 text-white hover:bg-white/20">
                <a href={siteConfig.whatsapp} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
