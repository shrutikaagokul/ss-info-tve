"use client";

import PageHero from "@/components/shared/PageHero";
import Link from "next/link";
import * as Icons from "lucide-react";
import { ArrowRight } from "lucide-react";
import { industries } from "@/lib/data";

export default function IndustriesPage() {
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Industries", href: "/industries" },
  ];

  return (
    <div className="bg-obsidian min-h-screen">
      <PageHero
        label="Industries"
        title="Statewide Television"
        highlight="Visibility"
        subtitle="Explore how we tailor high-fidelity television features and promotional broadcasts across multiple sectors to build authority and credibility."
        breadcrumbs={breadcrumbs}
      />

      <section className="py-20 lg:py-28 relative overflow-hidden">
        {/* Decorative backdrop */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold/[0.02] rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
            {industries.map((ind, idx) => {
              const IconComponent = (Icons as any)[ind.icon] || Icons.HelpCircle;
              return (
                <Link
                  href={`/industries/${ind.slug}`}
                  key={ind.slug}
                  className="group relative bg-charcoal/45 backdrop-blur-md rounded-2xl border border-glass-border p-8 hover:border-gold/30 hover:shadow-[0_0_30px_rgba(201,168,76,0.08)] transition-all duration-400 overflow-hidden flex flex-col min-h-[280px]"
                >
                  <div className="sweep-effect" />
                  <div className="w-14 h-14 rounded-xl bg-gold/[0.06] border border-gold/15 flex items-center justify-center mb-6 group-hover:bg-gold/15 group-hover:border-gold/30 transition-all duration-300">
                    <IconComponent className="w-7 h-7 text-gold" />
                  </div>
                  <h3 className="text-lg font-bold text-signal-white group-hover:text-gold transition-colors duration-300">
                    {ind.name}
                  </h3>
                  <p className="text-sm text-mist mt-3 leading-relaxed flex-grow">
                    {ind.longDescription.split(".")[0]}.
                  </p>
                  <div className="flex items-center gap-2 text-xs font-bold text-gold mt-6 group-hover:translate-x-1 transition-transform">
                    Explore Solutions <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
