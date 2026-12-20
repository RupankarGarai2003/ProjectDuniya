import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { services } from "@/lib/data/services";
import { siteConfig } from "@/lib/site";
import { absoluteUrl, pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Our Services | Final Year Project, Coding & Academic Help",
  description: "Explore ProjectDuniya services for final year projects, website and software development, data analysis, research papers, presentations and student support.",
  path: "/services",
  keywords: ["student project services", "final year project help", "coding help", "website development", "data analysis", "research paper help"],
});

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": `${absoluteUrl("/services")}#catalog`,
  url: absoluteUrl("/services"),
  name: "ProjectDuniya Services",
  mainEntity: {
    "@type": "OfferCatalog",
    name: "Academic and Technical Project Services",
    itemListElement: services.map((service) => ({
      "@type": "OfferCatalog",
      name: service.title,
      url: absoluteUrl(`/services/${service.slug}`),
    })),
  },
};

export default function ServicesPage() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHeader
        title="Our Services"
        description="Practical academic and technical project guidance, planned around your requirements, skill level and deadline."
        crumbs={[{ label: "Services" }]}
      />

      <section className="bg-background py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto mb-10 max-w-3xl text-center">
            <h2 className="mb-3 text-2xl font-bold text-navy md:text-3xl">Explore how we can help</h2>
            <p className="text-muted-foreground">Choose a service to see what is included, how the process works and answers to common questions.</p>
          </div>

          <div className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <article key={service.slug} className="flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg">
                <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-2xl bg-indigo-50 p-3">
                  <Image src={service.image} alt="" width={80} height={80} className="h-full w-full object-contain" />
                </div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-primary">{service.category}</p>
                <h3 className="mb-3 text-lg font-bold text-navy">{service.title}</h3>
                <p className="mb-5 flex-1 text-sm leading-relaxed text-muted-foreground">{service.shortDescription}</p>
                <ul className="mb-6 space-y-2">
                  {service.highlights.slice(0, 3).map((highlight) => (
                    <li key={highlight} className="flex items-start gap-2 text-xs text-muted-foreground">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
                <Button asChild className="mt-auto w-full">
                  <Link href={`/services/${service.slug}`}>Explore Service <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" /></Link>
                </Button>
              </article>
            ))}
          </div>

          <div className="mx-auto mt-14 max-w-4xl rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 p-8 text-center text-white">
            <h2 className="mb-3 text-xl font-bold">Not sure which service you need?</h2>
            <p className="mb-6 text-sm text-white/90">Tell us about your assignment or project. We will help you define a suitable scope and next steps.</p>
            <div className="flex flex-col justify-center gap-3 sm:flex-row">
              <Button asChild className="bg-white text-indigo-700 hover:bg-white/90"><Link href="/contact">Get a Custom Quote</Link></Button>
              <Button asChild variant="outline" className="border-white/40 bg-white/10 text-white hover:bg-white/20"><a href={siteConfig.whatsapp} target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a></Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
