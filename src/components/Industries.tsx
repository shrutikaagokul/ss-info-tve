"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  GraduationCap,
  Heart,
  Factory,
  Building2,
  Sparkles,
  Utensils,
  Leaf,
  Rocket,
} from "lucide-react";

const industries = [
  { name: "Healthcare", slug: "healthcare", icon: Heart, desc: "Hospitals, clinics, and medical organizations" },
  { name: "Education", slug: "education", icon: GraduationCap, desc: "Universities, schools, and educational institutions" },
  { name: "Agriculture", slug: "agriculture", icon: Leaf, desc: "Agribusiness, farming, and rural innovations" },
  { name: "Industry", slug: "industry", icon: Factory, desc: "Manufacturing plants, engineering, and production" },
  { name: "Real Estate", slug: "real-estate", icon: Building2, desc: "Developers, builders, and modern developments" },
  { name: "Beauty", slug: "beauty", icon: Sparkles, desc: "Beauty brands, salons, and personal care" },
  { name: "Hospitality", slug: "hospitality", icon: Utensils, desc: "Hotels, resorts, and travel event venues" },
  { name: "Startups & Entrepreneurs", slug: "startups-entrepreneurs", icon: Rocket, desc: "Founder journeys, startup brands, and business growth" },
];

export default function Industries() {
  return (
    <section id="industries" className="relative section-spacing bg-charcoal overflow-hidden">
      {/* Background ambient */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gold/[0.03] rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-[1280px] mx-auto px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-[1px] bg-gold/50" />
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
              Industries We Serve
            </span>
            <div className="w-8 h-[1px] bg-gold/50" />
          </div>
          <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl md:text-5xl font-bold mb-5">
            Television Visibility Across <span className="text-gold-gradient">Every Sector</span>
          </h2>
          <p className="text-mist text-[15px] sm:text-[17px] leading-relaxed">
            From healthcare and education to industry and hospitality, we help brands across Tamil Nadu gain statewide television recognition.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-5">
          {industries.map((item, idx) => {
            const IconComp = item.icon;
            return (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.06 }}
                viewport={{ once: true, margin: "-60px" }}
              >
                <Link
                  href={`/industries/${item.slug}`}
                  className="group relative block bg-obsidian/50 backdrop-blur-md rounded-2xl border border-glass-border p-6 hover:border-gold/30 hover:shadow-[0_0_30px_rgba(201,168,76,0.08)] transition-all duration-400 overflow-hidden h-full cursor-pointer"
                >
                  <div className="sweep-effect" />
                  <div className="w-12 h-12 rounded-xl bg-gold/[0.07] border border-gold/20 flex items-center justify-center mb-4 group-hover:bg-gold/15 group-hover:border-gold/40 transition-all duration-300">
                    <IconComp className="w-5 h-5 text-gold" />
                  </div>
                  <h3 className="text-sm font-bold text-signal-white group-hover:text-gold transition-colors duration-300">
                    {item.name}
                  </h3>
                  <p className="text-[12px] text-mist mt-1.5 leading-relaxed font-light">
                    {item.desc}
                  </p>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
