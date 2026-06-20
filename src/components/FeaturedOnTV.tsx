"use client";

import { motion } from "framer-motion";
import { Play, ExternalLink } from "lucide-react";
import Image from "next/image";

const featured = [
  {
    org: "Apollo Hospitals",
    industry: "Healthcare",
    channel: "Sun TV",
    image: "/assets/gallery-hospital.png",
    desc: "A comprehensive feature on world-class healthcare infrastructure and patient care excellence.",
    large: true,
  },
  {
    org: "SRM University",
    industry: "Education",
    channel: "Puthiya Thalaimurai",
    image: "/assets/gallery-campus.png",
    desc: "Showcasing academic excellence and state-of-the-art campus facilities.",
    large: true,
  },
  {
    org: "TVS Industries",
    industry: "Industry",
    channel: "Thanthi TV",
    image: "/assets/gallery-production.png",
    desc: "Behind the scenes of industrial innovation and manufacturing leadership.",
    large: true,
  },
  {
    org: "Casagrand Builders",
    industry: "Real Estate",
    channel: "KTV",
    image: "/assets/gallery-event.png",
    desc: "Premium property showcase reaching millions of potential homebuyers.",
    large: false,
  },
  {
    org: "Kumaran Hospital",
    industry: "Healthcare",
    channel: "Jaya TV",
    image: "/assets/gallery-interview.png",
    desc: "Expert doctor interviews and advanced treatment facility features.",
    large: false,
  },
  {
    org: "VIT University",
    industry: "Education",
    channel: "News7 Tamil",
    image: "/assets/gallery-broadcast.png",
    desc: "Campus life, placements, and research achievements broadcast statewide.",
    large: false,
  },
  {
    org: "TechnoSoft Solutions",
    industry: "Startups & Entrepreneurs",
    channel: "Zee Tamil",
    image: "/assets/gallery-production.png",
    desc: "Startup success story aired across major Tamil television networks.",
    large: false,
  },
];

const industryColors: Record<string, string> = {
  Healthcare: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
  Education: "bg-blue-500/15 text-blue-400 border-blue-500/30",
  Industry: "bg-amber-500/15 text-amber-400 border-amber-500/30",
  "Real Estate": "bg-purple-500/15 text-purple-400 border-purple-500/30",
  "Startups & Entrepreneurs": "bg-cyan-500/15 text-cyan-400 border-cyan-500/30",
  Agriculture: "bg-lime-500/15 text-lime-400 border-lime-500/30",
  Beauty: "bg-pink-500/15 text-pink-400 border-pink-500/30",
  Hospitality: "bg-rose-500/15 text-rose-400 border-rose-500/30",
};

export default function FeaturedOnTV() {
  return (
    <section id="featured" className="relative section-spacing bg-obsidian">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-[1px] bg-gold" />
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
              Our Work
            </span>
            <div className="w-8 h-[1px] bg-gold" />
          </div>
          <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Featured On{" "}
            <span className="text-gold-gradient">Television</span>
          </h2>
          <p className="text-mist text-base sm:text-lg max-w-2xl mx-auto">
            Real organizations. Real broadcasts. Real results. See how we&apos;ve helped leading
            institutions gain television visibility.
          </p>
        </motion.div>

        {/* Top Row — 3 Large Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-5">
          {featured
            .filter((f) => f.large)
            .map((item, i) => (
              <motion.div
                key={item.org}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                viewport={{ once: true, margin: "-50px" }}
                className="group relative rounded-2xl overflow-hidden cursor-pointer"
              >
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={item.image}
                    alt={`${item.org} featured on ${item.channel}`}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/40 to-transparent" />

                  {/* Play Button */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-16 h-16 rounded-full bg-gold/90 flex items-center justify-center shadow-xl shadow-gold/30 hover:scale-110 transition-transform">
                      <Play className="w-7 h-7 text-obsidian fill-obsidian ml-1" />
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <div className="flex items-center gap-2 mb-2">
                    <span
                      className={`text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full border ${
                        industryColors[item.industry] || "bg-gold/15 text-gold border-gold/30"
                      }`}
                    >
                      {item.industry}
                    </span>
                    <span className="text-[10px] text-mist">
                      on <span className="text-signal-white font-medium">{item.channel}</span>
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-signal-white mb-1 group-hover:text-gold transition-colors">
                    {item.org}
                  </h3>
                  <p className="text-xs text-mist line-clamp-2">{item.desc}</p>
                </div>
              </motion.div>
            ))}
        </div>

        {/* Bottom Row — 4 Smaller Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {featured
            .filter((f) => !f.large)
            .map((item, i) => (
              <motion.div
                key={item.org}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true, margin: "-30px" }}
                className="group glass rounded-xl overflow-hidden hover:border-gold/30 transition-all duration-300 cursor-pointer"
              >
                {/* Image */}
                <div className="relative aspect-video overflow-hidden">
                  <Image
                    src={item.image}
                    alt={`${item.org} featured on ${item.channel}`}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal to-transparent" />

                  {/* Play */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-10 h-10 rounded-full bg-gold/90 flex items-center justify-center">
                      <Play className="w-4 h-4 text-obsidian fill-obsidian ml-0.5" />
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-4">
                  <span
                    className={`text-[9px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full border ${
                      industryColors[item.industry] || "bg-gold/15 text-gold border-gold/30"
                    }`}
                  >
                    {item.industry}
                  </span>
                  <h3 className="text-sm font-bold text-signal-white mt-2 group-hover:text-gold transition-colors">
                    {item.org}
                  </h3>
                  <p className="text-[11px] text-mist mt-1">
                    Featured on{" "}
                    <span className="text-signal-white">{item.channel}</span>
                  </p>
                </div>
              </motion.div>
            ))}
        </div>

        {/* View All CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <a
            href="/featured"
            className="inline-flex items-center gap-2 px-8 py-3 border border-gold/30 text-gold font-medium rounded-full hover:bg-gold/10 hover:border-gold transition-all duration-300 text-sm group"
          >
            View All Featured Organizations
            <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
