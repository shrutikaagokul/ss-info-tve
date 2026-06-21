"use client";

import { motion, Variants } from "framer-motion";
import { Tv, Megaphone, Award, Video, ArrowRight } from "lucide-react";
import Link from "next/link";

/* ═══════════════════════════════════════════
   PREMIUM CORE SERVICES SECTION COMPONENT
   ═══════════════════════════════════════════ */

const services = [
  {
    icon: Tv,
    title: "Television Features",
    description:
      "Professional television interviews, success stories, corporate showcases, educational features, healthcare spotlights, and documentary-style productions broadcast across leading Tamil Nadu television networks.",
  },
  {
    icon: Megaphone,
    title: "Digital Media Promotion",
    description:
      "YouTube promotions, Instagram Reels marketing, social media campaigns, digital storytelling, and audience engagement strategies that expand your reach beyond television and connect with today’s digital audiences.",
  },
  {
    icon: Award,
    title: "Brand Positioning",
    description:
      "Build credibility, strengthen reputation, and establish industry leadership through strategic media exposure, professional storytelling, and trusted television visibility.",
  },
  {
    icon: Video,
    title: "End-to-End Production",
    description:
      "From planning and scripting to filming, editing, broadcasting, and digital distribution, our team manages the complete production journey from concept to audience.",
  },
];

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function WhatWeDo() {
  return (
    <section className="relative py-20 sm:py-24 bg-charcoal/20 overflow-hidden border-b border-glass-border/30">
      {/* Visual background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-gold/[0.025] rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-[1280px] mx-auto px-6 lg:px-8 relative z-10">
        {/* ── Section Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-[1px] bg-gold/50" />
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
              OUR SERVICES
            </span>
            <div className="w-8 h-[1px] bg-gold/50" />
          </div>

          <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl md:text-5xl font-bold mb-6 text-signal-white">
            Television & <span className="text-gold-gradient">Digital Media Solutions</span>
          </h2>

          <p className="text-mist text-sm sm:text-base leading-relaxed font-light">
            We help businesses, educational institutions, hospitals, industries, and organizations build credibility, visibility, and audience trust through professional television broadcasting, digital media promotion, and strategic brand storytelling.
          </p>
        </motion.div>

        {/* ── Services Cards Grid ── */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto mb-20"
        >
          {services.map((svc, idx) => {
            const Icon = svc.icon;
            return (
              <motion.div
                key={idx}
                variants={cardVariants}
                whileHover={{ y: -6, transition: { duration: 0.3, ease: "easeOut" } }}
                className="group relative bg-charcoal/40 backdrop-blur-xl border border-glass-border/70 rounded-2xl p-8 hover:border-gold/45 hover:shadow-[0_15px_30px_-10px_rgba(201,168,76,0.14)] hover:shadow-gold/5 transition-all duration-500 overflow-hidden"
              >
                {/* Subtle gold glow overlay in card */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(201,168,76,0.02),transparent_60%)] pointer-events-none" />
                <div className="sweep-effect" />

                <div className="relative z-10">
                  {/* Icon */}
                  <div className="w-12 h-12 rounded-xl bg-gold/[0.07] border border-gold/20 flex items-center justify-center mb-6 group-hover:bg-gold/15 group-hover:border-gold/40 transition-all duration-300">
                    <Icon className="w-6 h-6 text-gold" />
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-bold text-signal-white group-hover:text-gold transition-colors duration-300 mb-3">
                    {svc.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-mist leading-relaxed font-light">
                    {svc.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* ── Bottom CTA Block ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          viewport={{ once: true }}
          className="text-center max-w-xl mx-auto pt-4 border-t border-glass-border/30"
        >
          <h4 className="text-lg sm:text-xl font-bold font-[family-name:var(--font-playfair)] text-signal-white mb-2">
            Ready to Showcase Your Brand?
          </h4>
          <p className="text-xs sm:text-sm text-mist font-light leading-relaxed mb-6">
            Partner with Tamil Nadu’s trusted television and digital media promotion company and reach audiences through powerful storytelling.
          </p>

          <motion.a
            href="#cta"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="group inline-flex items-center justify-center gap-2.5 px-8 py-3.5 bg-gold-gradient text-obsidian text-xs font-bold uppercase tracking-widest rounded-xl hover:shadow-[0_0_25px_rgba(201,168,76,0.25)] transition-all duration-300"
          >
            Get Featured Today
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
