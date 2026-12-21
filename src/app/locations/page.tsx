import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import { countries } from "@/lib/data/countries";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Project Help Locations - Students Worldwide",
  description:
    "ProjectDuniya supports students online in India, the USA, UK, Canada, Australia, the UAE and many more countries. Pick your country to see how we help.",
  path: "/locations",
});

export default function LocationsPage() {
  return (
    <main>
      <PageHeader
        title="Locations We Serve"
        description="Online final year project, coding and thesis help for students around the world."
        crumbs={[{ label: "Locations" }]}
      />

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {countries.map((c) => (
              <Link
                key={c.slug}
                href={`/locations/${c.slug}`}
                className="group bg-card border border-border rounded-2xl p-6 card-hover hover:border-primary transition flex flex-col"
              >
                <h2 className="text-lg font-bold text-navy mb-2">{c.name}</h2>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                  {c.blurb.charAt(0).toUpperCase() + c.blurb.slice(1)}.
                </p>
                <span className="mt-auto inline-flex items-center gap-1 text-sm font-semibold text-primary">
                  View details <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
