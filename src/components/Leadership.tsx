"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const achievements = [
  { value: "20+", label: "Years Experience" },
  { value: "3000+", label: "Episodes Produced" },
  { value: "5000+", label: "Organizations Featured" },
  { value: "15+", label: "TV Network Partnerships" },
  { value: "111K+", label: "Digital Community" },
];

export default function Leadership() {
  return (
    <section id="leadership" className="relative py-28 lg:py-36 bg-obsidian overflow-hidden">
      {/* === Cinematic background layers === */}

      {/* Large watermark text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <span className="text-[10vw] lg:text-[8vw] font-extrabold uppercase tracking-[0.15em] text-signal-white/[0.015] whitespace-nowrap font-[family-name:var(--font-playfair)]">
          20 Years Of Television Excellence
        </span>
      </div>

      {/* Spotlight glow behind portrait */}
      <div className="absolute top-1/4 left-[20%] w-[400px] h-[600px] bg-gold/[0.06] rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-[15%] w-[350px] h-[350px] bg-gold/[0.04] rounded-full blur-[120px] pointer-events-none" />

      {/* Faint diagonal broadcast signal lines */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.025] pointer-events-none" preserveAspectRatio="none" viewBox="0 0 100 100">
        {[10, 25, 40, 55, 70, 85].map((y) => (
          <line key={y} x1="0" y1={y} x2="100" y2={y - 8} stroke="#C9A84C" strokeWidth="0.15" />
        ))}
      </svg>

      <div className="max-w-[1280px] mx-auto px-6 lg:px-8 relative z-10">
        {/* Section Label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex items-center gap-3 mb-12 lg:mb-16"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
            Leadership
          </span>
          <div className="w-12 h-[1px] bg-gold/50" />
        </motion.div>

        {/* === Editorial Two-Column Layout === */}
        <div className="grid grid-cols-1 lg:grid-cols-[480px_1fr] gap-12 lg:gap-20 items-start">
          {/* LEFT — Portrait */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="relative w-full max-w-[480px] mx-auto lg:mx-0"
          >
            {/* Gold decorative frame accents */}
            <div className="absolute -top-3 -left-3 w-20 h-20 border-t-2 border-l-2 border-gold/40 rounded-tl-2xl pointer-events-none z-20" />
            <div className="absolute -bottom-3 -right-3 w-20 h-20 border-b-2 border-r-2 border-gold/40 rounded-br-2xl pointer-events-none z-20" />

            {/* Image container */}
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-glass-border shadow-2xl shadow-black/60">
              <Image
                src="/assets/founder-portrait-final.jpg"
                alt="Founder & Managing Director, SS Info TVe"
                fill
                className="object-cover object-top"
                sizes="(max-width: 1024px) 100vw, 480px"
              />
              {/* Subtle vignette overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-obsidian/20 pointer-events-none" />

              {/* Bottom name overlay */}

              <div className="absolute bottom-0 left-0 right-0 p-6 z-10">
                <h3 className="text-2xl font-bold text-signal-white font-[family-name:var(--font-playfair)]">
                  Gokul B
                </h3>

                <p className="text-lg font-semibold text-gold mt-1 font-[family-name:var(--font-playfair)]">
                  Founder & Managing Director
                </p>

                <p className="text-xs uppercase tracking-[0.25em] text-mist mt-2">
                  SS INFO TVE
                </p>
              </div>
            </div>

            {/* Ambient gold glow behind the portrait */}
            <div className="absolute -inset-8 bg-gold/[0.03] rounded-3xl blur-3xl pointer-events-none -z-10" />
          </motion.div>

          {/* RIGHT — Editorial Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
            viewport={{ once: true }}
            className="flex flex-col"
          >
            {/* Headline */}
            <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl lg:text-[2.8rem] font-bold leading-tight mb-8">
              Building Television Visibility{" "}
              <span className="text-gold-gradient">For Over Two Decades</span>
            </h2>

            {/* Professional Narrative */}
            <div className="space-y-5 mb-10">
              <p className="text-[15px] sm:text-base text-mist leading-relaxed">
                With over two decades of dedicated experience in television media, the vision behind SS Info TVe was born from a singular belief: every organization, regardless of size, deserves the opportunity to tell its story on a platform that reaches millions.
              </p>
              <p className="text-[15px] sm:text-base text-mist leading-relaxed">
                What began as a passion for broadcast storytelling has grown into one of Tamil Nadu&apos;s most trusted television media promotion platforms — with partnerships spanning 15+ leading television networks and a legacy of over 3,000 produced episodes.
              </p>
              <p className="text-[15px] sm:text-base text-mist leading-relaxed">
                Through years of building trusted relationships with television channels, production teams, and organizations across every industry, SS Info TVe has helped more than 5,000 institutions gain statewide television visibility — transforming their stories into credible, broadcast-quality features that resonate with audiences across Tamil Nadu.
              </p>
            </div>

            {/* Achievement Highlights */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-12">
              {achievements.map((a, idx) => (
                <motion.div
                  key={a.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.3 + idx * 0.08 }}
                  viewport={{ once: true }}
                  className="group bg-charcoal/40 backdrop-blur-md rounded-xl border border-glass-border p-4 text-center hover:border-gold/30 hover:shadow-[0_0_20px_rgba(201,168,76,0.06)] transition-all duration-300"
                >
                  <p className="text-xl lg:text-2xl font-bold text-gold font-[family-name:var(--font-stat)] tracking-tight leading-none">
                    {a.value}
                  </p>
                  <p className="text-[9px] uppercase tracking-wider text-mist font-semibold mt-2 leading-tight">
                    {a.label}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Signature Quote */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="relative pl-6 border-l-2 border-gold/40"
            >
              <p className="text-lg sm:text-xl font-[family-name:var(--font-playfair)] text-signal-white/90 italic leading-relaxed">
                &ldquo;Every organization has a story worth telling. Our mission is to ensure the right audience sees it.&rdquo;
              </p>
              <div className="mt-4 flex items-center gap-3">
                <div className="w-8 h-[1px] bg-gold/50" />
                <span className="text-[10px] uppercase tracking-widest text-gold font-semibold">
                  Gokul B • Founder & Managing Director
                </span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
