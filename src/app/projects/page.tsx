import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { categories, getCategoryBySlug } from "@/lib/data/categories";
import { siteConfig } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

type Params = Promise<{ category: string }>;

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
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

export default async function CategoryPage({ params }: { params: Params }) {
  const { category: slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) notFound();

  const others = categories.filter((c) => c.slug !== category.slug);

  return (
    <main>
      <PageHeader
        title={category.name}
        description={category.description}
        crumbs={[{ label: "Projects", href: "/projects" }, { label: category.name }]}
      />

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {category.items.map((i) => (
              <Link
                key={i.slug}
                href={`/projects/${category.slug}/${i.slug}`}
                className="bg-card border border-border rounded-2xl p-6 card-hover hover:border-primary transition flex flex-col items-center text-center"
              >
                <Image src={i.image} alt="" width={128} height={128} className="w-32 h-32 object-contain mb-4" />
                <h2 className="text-lg font-bold text-navy mb-2">{i.name}</h2>
                <p className="text-sm text-muted-foreground">{i.description}</p>
              </Link>
            ))}
          </div>

          <div className="mt-14 rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 p-8 text-center text-white">
            <h2 className="mb-3 text-xl font-bold">Need help with {category.name.toLowerCase()}?</h2>
            <p className="mb-6 text-sm text-white/90">Get a free, no-obligation quote tailored to your requirements.</p>
            <div className="flex flex-col justify-center gap-3 sm:flex-row">
              <Button asChild className="bg-white text-indigo-700 hover:bg-white/90">
                <Link href="/contact" data-track="category_quote_click">Get Custom Quote</Link>
              </Button>
              <Button asChild variant="outline" className="border-white/40 bg-white/10 text-white hover:bg-white/20">
                <a href={siteConfig.whatsapp} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
              </Button>
            </div>
          </div>

          <h2 className="text-xl font-bold text-navy mt-14 mb-6">Other categories</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {others.map((c) => (
              <Link
                key={c.slug}
                href={`/projects/${c.slug}`}
                className="bg-card border border-border rounded-xl p-4 text-center hover:border-primary transition"
              >
                <span className="text-sm font-medium text-navy">{c.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
