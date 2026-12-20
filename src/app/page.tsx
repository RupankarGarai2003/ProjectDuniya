import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { categories, getCategoryBySlug } from "@/lib/data/categories";
import { siteConfig } from "@/lib/site";
import { absoluteUrl, pageMeta } from "@/lib/seo";

type Params = Promise<{ category: string }>;

export function generateStaticParams() {
  return categories.map((category) => ({ category: category.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { category: slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) return {};
  return pageMeta({
    title: category.metaTitle,
    description: category.metaDescription,
    path: `/projects/${category.slug}`,
  });
}

export default async function ProjectCategoryPage({ params }: { params: Params }) {
  const { category: slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) notFound();

  const url = absoluteUrl(`/projects/${category.slug}`);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${url}#page`,
    url,
    name: category.name,
    description: category.metaDescription,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: category.items.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        url: absoluteUrl(`/projects/${category.slug}/${item.slug}`),
      })),
    },
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHeader
        title={category.name}
        description={category.description}
        crumbs={[{ label: "Projects", href: "/projects" }, { label: category.name }]}
      />

      <section className="bg-background py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <h2 className="mb-3 text-2xl font-bold text-navy md:text-3xl">Explore {category.name} project areas</h2>
            <p className="text-muted-foreground">Select an area to see the project details and how ProjectDuniya can help.</p>
          </div>

          <div className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {category.items.map((item) => (
              <Link key={item.slug} href={`/projects/${category.slug}/${item.slug}`} className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg">
                <div className="mb-5 flex h-24 items-center justify-center rounded-xl bg-indigo-50 p-3">
                  <Image src={item.image} alt="" width={112} height={88} className="h-full w-full object-contain" />
                </div>
                <h3 className="mb-2 text-lg font-bold text-navy group-hover:text-primary">{item.name}</h3>
                <p className="mb-5 flex-1 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary">View project area <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" /></span>
              </Link>
            ))}
          </div>

          <div className="mx-auto mt-14 max-w-4xl rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 p-8 text-center text-white">
            <h2 className="mb-3 text-xl font-bold">Need help with a {category.name.toLowerCase()} project?</h2>
            <p className="mb-6 text-sm text-white/90">Tell us your requirements and get a free, no-obligation quote.</p>
            <div className="flex flex-col justify-center gap-3 sm:flex-row">
              <Button asChild className="bg-white text-indigo-700 hover:bg-white/90"><Link href="/contact">Get Custom Quote</Link></Button>
              <Button asChild variant="outline" className="border-white/40 bg-white/10 text-white hover:bg-white/20"><a href={siteConfig.whatsapp} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a></Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
