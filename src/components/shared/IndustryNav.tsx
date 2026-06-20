"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Heart,
  GraduationCap,
  Leaf,
  Factory,
  Building2,
  Sparkles,
  Utensils,
  Rocket,
} from "lucide-react";

const industries = [
  { name: "Healthcare", slug: "healthcare", icon: Heart },
  { name: "Education", slug: "education", icon: GraduationCap },
  { name: "Agriculture", slug: "agriculture", icon: Leaf },
  { name: "Industry", slug: "industry", icon: Factory },
  { name: "Real Estate", slug: "real-estate", icon: Building2 },
  { name: "Beauty", slug: "beauty", icon: Sparkles },
  { name: "Hospitality", slug: "hospitality", icon: Utensils },
  { name: "Startups", slug: "startups-entrepreneurs", icon: Rocket },
];

export default function IndustryNav() {
  const pathname = usePathname();
  const currentSlug = pathname?.split("/industries/")[1] || "";

  return (
    <nav className="sticky top-[100px] z-30 bg-obsidian/95 backdrop-blur-xl border-b border-glass-border/40 shadow-lg shadow-black/30">
      <div className="max-w-[1400px] mx-auto px-4 lg:px-10">
        <div className="flex items-center gap-2 py-3 overflow-x-auto scrollbar-hide">
          {industries.map((ind) => {
            const Icon = ind.icon;
            const isActive = currentSlug === ind.slug;
            return (
              <Link
                key={ind.slug}
                href={`/industries/${ind.slug}`}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-[11px] font-bold uppercase tracking-wider whitespace-nowrap transition-all duration-300 border flex-shrink-0 ${
                  isActive
                    ? "bg-gold/15 border-gold/50 text-gold shadow-[0_0_15px_rgba(201,168,76,0.15)]"
                    : "bg-charcoal/40 border-glass-border text-mist hover:text-signal-white hover:border-gold/30 hover:bg-charcoal/70"
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? "text-gold" : ""}`} />
                {ind.name}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
