"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

interface SectionPreviewProps {
  label: string;
  title: string;
  highlight?: string;
  description: string;
  viewAllHref?: string;
  viewAllLabel?: string;
  children: React.ReactNode;
  id?: string;
  className?: string;
}

export default function SectionPreview({
  label,
  title,
  highlight,
  description,
  viewAllHref,
  viewAllLabel = "Explore More",
  children,
  id,
  className = "bg-obsidian",
}: SectionPreviewProps) {
  return (
    <section id={id} className={`relative section-spacing overflow-hidden ${className}`}>
      {/* Accent spotlight glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-[radial-gradient(ellipse_at_top,rgba(201,168,76,0.04)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 relative z-10">
        
        {/* Header Area */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 lg:mb-16">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 mb-4"
            >
              <div className="w-8 h-[1px] bg-gold" />
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
                {label}
              </span>
              <div className="w-8 h-[1px] bg-gold" />
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              viewport={{ once: true }}
              className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl md:text-5xl font-bold text-signal-white leading-tight mb-4"
            >
              {title} {highlight && <span className="text-gold-gradient">{highlight}</span>}
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-mist text-base sm:text-lg leading-relaxed"
            >
              {description}
            </motion.p>
          </div>

          {viewAllHref && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="flex-shrink-0"
            >
              <Link
                href={viewAllHref}
                className="inline-flex items-center gap-2 px-6 py-3 border border-gold/30 text-gold font-medium rounded-full hover:bg-gold/10 hover:border-gold transition-all duration-300 text-sm group"
              >
                {viewAllLabel}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          )}
        </div>

        {/* Content Area */}
        <div className="relative">
          {children}
        </div>

      </div>
    </section>
  );
}
