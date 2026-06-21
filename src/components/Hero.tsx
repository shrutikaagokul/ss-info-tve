"use client";

import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const stats = [
  { value: "3500+", label: "Clients Featured" },
  { value: "3000+", label: "Episodes Produced" },
  { value: "20+", label: "Years Experience" },
];

export default function Hero({ startTransition = true }: { startTransition?: boolean }) {
  return (
    <section id="hero" className="relative min-h-screen flex flex-col overflow-hidden bg-obsidian pt-32">
      {/* Background Layer (Studio and massive semi-transparent crest overlay) */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/assets/hero-bg.png"
          alt="Television studio production"
          fill
          className="object-cover opacity-60"
          priority
          quality={90}
        />

        {/* Large Semi-transparent Shield Crest in background */}
        <div className="absolute inset-0 flex items-center justify-center lg:justify-end lg:pr-10 pointer-events-none overflow-hidden">
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
            animate={startTransition ? { opacity: 0.07, scale: 1, rotate: 0 } : { opacity: 0, scale: 0.8, rotate: -5 }}
            transition={{ duration: 1.8, ease: "easeOut", delay: 0.6 }}
            className="relative w-[450px] h-[450px] sm:w-[650px] sm:h-[650px] md:w-[800px] md:h-[800px]"
          >
            <Image
              src="/assets/logo.jpg"
              alt="Shield Crest Backdrop"
              fill
              className="object-contain"
            />
          </motion.div>
        </div>

        {/* Multi-layer premium gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/90 to-obsidian/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-obsidian/50" />
        {/* Subtle noise grain */}
        <div className="absolute inset-0 opacity-[0.02] bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48ZmlsdGVyIGlkPSJub2lzZSI+PGZlVHVyYnVsZW5jZSBiYXNlRnJlcXVlbmN5PSIwLjkiIG51bU9jdGF2ZXM9IjQiIHN0aXRjaFRpbGVzPSJzdGl0Y2giIHR5cGU9ImZyYWN0YWxOb2lzZSIvPjwvZmlsdGVyPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWx0ZXI9InVybCgjbm9pc2UpIi8+PC9zdmc+')]" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex-1 flex items-center">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 w-full py-32 lg:py-0">
          <div className="max-w-3xl">
            {/* Brand Presentation & Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={startTransition ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex items-center gap-3 mb-6"
            >
              <div className="w-8 h-[1px] bg-gold" />
              <span className="text-sm font-bold uppercase tracking-[0.3em] text-gold-gradient font-[family-name:var(--font-playfair)]">
                SS Info TVe
              </span>
              <span className="text-xs uppercase tracking-[0.2em] text-mist hidden sm:inline">
                | Television & Digital Media Promotion
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={startTransition ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="font-[family-name:var(--font-playfair)] text-4xl sm:text-5xl md:text-6xl lg:text-6xl font-extrabold leading-[1.15] tracking-tight mb-6"
            >
              Showcasing Excellence
              <br />
              <span className="text-gold-gradient">Through Television</span>
              <br />
              & Digital Media
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={startTransition ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.7, delay: 0.55 }}
              className="text-base sm:text-lg text-mist leading-relaxed max-w-xl mb-10"
            >
              Helping businesses, educational institutions, hospitals, industries, and
              organizations build credibility and visibility through professional
              television features and promotional broadcasting.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={startTransition ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="flex flex-col sm:flex-row gap-4 mb-16"
            >
              <a
                href="#cta"
                className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-gold-gradient text-obsidian font-bold uppercase tracking-wider rounded-full hover:shadow-xl hover:shadow-gold/25 transition-all duration-300 hover:scale-105 text-sm sm:text-base"
              >
                Get Featured
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <Link
                href="/featured"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-gold/40 text-gold font-bold uppercase tracking-wider rounded-full hover:bg-gold/10 hover:border-gold transition-all duration-300 text-sm sm:text-base"
              >
                Explore Our Work
              </Link>
            </motion.div>

            {/* Stats Row */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={startTransition ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.7, delay: 0.9 }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-4 lg:gap-6"
            >
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={startTransition ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ delay: 1 + i * 0.1, duration: 0.5 }}
                  className="glass rounded-xl px-5 py-4 hover:border-gold/30 transition-all duration-300 group"
                >
                  <div className="text-2xl sm:text-3xl font-bold text-gold-gradient font-[family-name:var(--font-dm-sans)]">
                    {stat.value}
                  </div>
                  <div className="text-xs text-mist mt-1 uppercase tracking-wider font-semibold">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
