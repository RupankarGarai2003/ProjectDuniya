import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import ServiceCatalog from "@/components/ServiceCatalog";
import BlogBridge from "@/components/BlogBridge";
import { services } from "@/lib/data/services";
import { serviceCatalog, catalogItemCount } from "@/lib/data/service-catalog";
import { siteConfig } from "@/lib/site";
import { absoluteUrl, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Project Help Services for Students",
  description: `Explore ${catalogItemCount}+ ProjectDuniya services: final year projects, coding and debugging, data analysis and AI, research papers and thesis, website development, internships and more. Get a free custom quote.`,
  path: "/services",
  keywords: [
    "final year project help",
    "coding help for students",
    "thesis writing help",
    "website development for students",
    "data analysis project help",
  ],
});

const url = absoluteUrl("/services");

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${url}#page`,
      url,
      name: "ProjectDuniya Services",
      isPartOf: { "@id": `${siteConfig.url}/#website` },
    },
    {
      "@type": "OfferCatalog",
      "@id": `${url}#catalog`,
      name: "ProjectDuniya Services",
      numberOfItems: catalogItemCount,
      itemListElement: serviceCatalog.map((g) => ({
        "@type": "OfferCatalog",
        name: g.title,
        description: g.intro,
        itemListElement: g.items.map((i) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: i.title,
            description: i.summary,
            url: absoluteUrl(`/services/${i.serviceSlug}`),
            provider: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
          },
        })),
      })),
    },
  ],
};

export default function ServicesPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHeader
        title="Our Services"
        description="Project help, coding, data, research and career support for students - scoped to your syllabus and deadline."
        crumbs={[{ label: "Services" }]}
      />

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">
            {services.map((service) => (
              <div
                key={service.slug}
                className="bg-card rounded-2xl p-6 flex flex-col sm:flex-row items-start gap-6 card-hover border border-border"
              >
                <div className="w-32 h-32 flex-shrink-0">
                  <Image src={service.image} alt="" width={128} height={128} className="w-full h-full object-contain" />
                </div>
                <div className="flex-1">
                  <h2 className="text-xl font-bold text-navy mb-3">{service.title}</h2>
                  <p className="text-muted-foreground text-sm mb-4">{service.shortDescription}</p>
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-2 text-navy font-semibold hover:text-primary transition-colors group"
                  >
                    Read More
                    <span className="w-6 h-6 rounded-full bg-secondary flex items-center justify-center group-hover:translate-x-1 transition-transform">
                      <ArrowRight className="w-3 h-3 text-secondary-foreground" aria-hidden="true" />
                    </span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ServiceCatalog />

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 max-w-5xl">
          <BlogBridge campaign="services_page" />
        </div>
      </section>
    </main>
  );
}
