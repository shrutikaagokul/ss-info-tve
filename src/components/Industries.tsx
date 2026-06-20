"use client";

import { motion } from "framer-motion";
import {
  GraduationCap,
  Heart,
  Factory,
  Building2,
  Landmark,
  Utensils,
  Gem,
  Leaf,
} from "lucide-react";

const industries = [
  { name: "Education", icon: GraduationCap, desc: "Universities, schools, and academic institutions" },
  { name: "Healthcare", icon: Heart, desc: "Hospitals, clinics, and wellness organizations" },
  { name: "Manufacturing", icon: Factory, desc: "Industrial leaders and production facilities" },
  { name: "Real Estate", icon: Building2, desc: "Developers, builders, and property groups" },
  { name: "Government & NGO", icon: Landmark, desc: "Public institutions and social organizations" },
  { name: "Hospitality", icon: Utensils, desc: "Hotels, restaurants, and tourism enterprises" },
  { name: "Retail & Luxury", icon: Gem, desc: "Brands, showrooms, and retail chains" },
  { name: "Agriculture", icon: Leaf, desc: "Agribusiness, farms, and rural enterprises" },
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
            From healthcare and education to manufacturing and hospitality, we help organizations across Tamil Nadu gain statewide television recognition.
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
                className="group relative bg-obsidian/50 backdrop-blur-md rounded-2xl border border-glass-border p-6 hover:border-gold/30 hover:shadow-[0_0_30px_rgba(201,168,76,0.08)] transition-all duration-400 cursor-default overflow-hidden"
              >
                <div className="sweep-effect" />
                <div className="w-12 h-12 rounded-xl bg-gold/[0.07] border border-gold/20 flex items-center justify-center mb-4 group-hover:bg-gold/15 group-hover:border-gold/40 transition-all duration-300">
                  <IconComp className="w-5 h-5 text-gold" />
                </div>
                <h3 className="text-sm font-bold text-signal-white group-hover:text-gold transition-colors duration-300">
                  {item.name}
                </h3>
                <p className="text-[12px] text-mist mt-1.5 leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
