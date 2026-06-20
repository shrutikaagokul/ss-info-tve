"use client";

import { motion } from "framer-motion";
import Link from "next/link";

interface PageHeroProps {
  label: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  breadcrumbs?: { label: string; href: string }[];
  bgImage?: string;
}

export default function PageHero({ label, title, highlight, subtitle, breadcrumbs, bgImage }: PageHeroProps) {
  return (
    <section className="relative pt-40 pb-20 lg:pt-48 lg:pb-28 bg-obsidian overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[radial-gradient(ellipse_at_top,rgba(201,168,76,0.06)_0%,transparent_70%)] pointer-events-none" />
        {bgImage && (
          <>
            <div 
              className="absolute inset-0 bg-cover bg-center select-none pointer-events-none opacity-15 filter blur-[3px]"
              style={{ backgroundImage: `url(${bgImage})` }}
            />
            {/* Smooth mask to obsidian bottom */}
            <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-black/85 to-black/90 pointer-events-none" />
          </>
        )}
        <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
      </div>

      {/* Watermark text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <span className="text-[12vw] font-extrabold uppercase tracking-[0.1em] text-signal-white/[0.015] whitespace-nowrap font-[family-name:var(--font-playfair)]">
          {label}
        </span>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 relative z-10">
        {/* Breadcrumbs */}
        {breadcrumbs && (
          <motion.nav
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2 mb-8 text-xs text-mist"
          >
            {breadcrumbs.map((crumb, idx) => (
              <span key={crumb.href} className="flex items-center gap-2">
                {idx > 0 && <span className="text-gold/40">/</span>}
                <Link href={crumb.href} className="hover:text-gold transition-colors">
                  {crumb.label}
                </Link>
              </span>
            ))}
          </motion.nav>
        )}

        {/* Label */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3 mb-6"
        >
          <div className="w-8 h-[1px] bg-gold" />
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">{label}</span>
          <div className="w-8 h-[1px] bg-gold" />
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-[family-name:var(--font-playfair)] text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
        >
          {title}{" "}
          {highlight && <span className="text-gold-gradient">{highlight}</span>}
        </motion.h1>

        {/* Subtitle */}
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-mist text-base sm:text-lg leading-relaxed max-w-2xl"
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </section>
  );
}
