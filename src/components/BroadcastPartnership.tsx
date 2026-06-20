"use client";

import { motion } from "framer-motion";
import { Award, Tv, Sparkles, MessageCircle } from "lucide-react";
import Link from "next/link";

// Custom recognizable TV logos drawn in high-fidelity monochrome SVGs
export const channels = [
  {
    name: "News 7 Tamil",
    id: "news7-tamil",
    type: "Broadcast Partner",
    description: "SS Info TVe currently collaborates with News 7 Tamil to deliver television visibility and statewide audience reach.",
    svg: (
      <svg viewBox="0 0 100 100" className="w-20 h-20 transition-all duration-300">
        <defs>
          <linearGradient id="gold-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F6E2B3" />
            <stop offset="50%" stopColor="#C9A84C" />
            <stop offset="100%" stopColor="#94772B" />
          </linearGradient>
        </defs>
        <circle cx="50" cy="50" r="38" fill="none" stroke="url(#gold-grad)" strokeWidth="2.5" />
        <circle cx="50" cy="50" r="32" fill="none" stroke="url(#gold-grad)" strokeWidth="0.75" strokeDasharray="2 2" />
        <path d="M 75 25 C 77 22 83 23 85 27 C 82 32 78 30 75 25 Z" fill="url(#gold-grad)" />
        <path d="M 33 34 L 67 34 L 43 72 L 53 72 L 73 38 L 73 28 L 33 28 Z" fill="url(#gold-grad)" />
      </svg>
    ),
  },
  {
    name: "Puthuyugam TV",
    id: "puthuyugam-tv",
    type: "Entertainment Network",
    svg: (
      <svg viewBox="0 0 100 100" className="w-16 h-16 transition-all duration-300">
        <circle cx="50" cy="50" r="38" fill="none" stroke="url(#gold-grad)" strokeWidth="2" />
        <path d="M 38 25 L 56 25 C 66 25 70 32 70 40 C 70 48 64 54 54 54 L 38 54 Z" fill="none" stroke="url(#gold-grad)" strokeWidth="2.5" />
        <line x1="38" y1="25" x2="38" y2="75" stroke="url(#gold-grad)" strokeWidth="3" strokeLinecap="round" />
        <path d="M 22 68 C 30 74 55 78 72 60" fill="none" stroke="url(#gold-grad)" strokeWidth="1.5" strokeDasharray="2 2" />
      </svg>
    ),
  },
  {
    name: "Makkal TV",
    id: "makkal-tv",
    type: "Public Service Broadcaster",
    svg: (
      <svg viewBox="0 0 100 100" className="w-16 h-16 transition-all duration-300">
        <circle cx="50" cy="50" r="38" fill="none" stroke="url(#gold-grad)" strokeWidth="1.5" />
        <path d="M 50 78 L 50 32" stroke="url(#gold-grad)" strokeWidth="2.5" />
        <path d="M 50 42 C 50 42 62 36 62 46 C 62 56 50 50 50 50 Z" fill="url(#gold-grad)" />
        <path d="M 50 50 C 50 50 38 44 38 54 C 38 64 50 58 50 58 Z" fill="url(#gold-grad)" />
        <path d="M 50 58 C 50 58 60 54 60 62 C 60 70 50 66 50 66 Z" fill="url(#gold-grad)" />
        <path d="M 38 80 L 62 80" stroke="url(#gold-grad)" strokeWidth="2" />
      </svg>
    ),
  },
  {
    name: "Thanthi TV",
    id: "thanthi-tv",
    type: "News Network",
    svg: (
      <svg viewBox="0 0 100 100" className="w-16 h-16 transition-all duration-300">
        <path d="M 50 15 L 20 28 L 20 62 C 20 78 42 85 50 87 C 58 85 80 78 80 62 L 80 28 Z" fill="none" stroke="url(#gold-grad)" strokeWidth="2.5" />
        <path d="M 28 35 L 72 35" stroke="url(#gold-grad)" strokeWidth="4" />
        <path d="M 28 47 L 72 47" stroke="url(#gold-grad)" strokeWidth="4" />
        <path d="M 28 59 L 72 59" stroke="url(#gold-grad)" strokeWidth="4" />
        <polygon points="50,22 58,35 50,48 42,35" fill="url(#gold-grad)" />
      </svg>
    ),
  },
  {
    name: "Jaya Plus",
    id: "jaya-plus",
    type: "News Network",
    svg: (
      <svg viewBox="0 0 100 100" className="w-16 h-16 transition-all duration-300">
        <path d="M 50 15 C 25 15 20 40 20 60 C 20 78 40 85 50 87 C 60 85 80 78 80 60 C 80 40 75 15 50 15 Z" fill="none" stroke="url(#gold-grad)" strokeWidth="2" />
        <path d="M 42 50 L 58 50 M 50 42 L 50 58" stroke="url(#gold-grad)" strokeWidth="4" strokeLinecap="round" />
        <circle cx="50" cy="50" r="16" fill="none" stroke="url(#gold-grad)" strokeWidth="1" strokeDasharray="2 2" />
      </svg>
    ),
  },
  {
    name: "Podhigai TV",
    id: "podhigai-tv",
    type: "Public Service Broadcaster",
    svg: (
      <svg viewBox="0 0 100 100" className="w-16 h-16 transition-all duration-300">
        <circle cx="50" cy="50" r="38" fill="none" stroke="url(#gold-grad)" strokeWidth="2" />
        <path d="M 18 50 C 30 30 70 30 82 50 C 70 70 30 70 18 50 Z" fill="none" stroke="url(#gold-grad)" strokeWidth="2" />
        <circle cx="50" cy="50" r="10" fill="url(#gold-grad)" />
      </svg>
    ),
  },
  {
    name: "Raj Digital Plus",
    id: "raj-digital-plus",
    type: "Entertainment Network",
    svg: (
      <svg viewBox="0 0 100 100" className="w-16 h-16 transition-all duration-300">
        <circle cx="50" cy="50" r="38" fill="none" stroke="url(#gold-grad)" strokeWidth="2" />
        <path d="M 35 30 L 52 30 C 60 30 65 34 65 41 C 65 48 58 50 50 50 L 65 70 M 45 50 L 45 70" fill="none" stroke="url(#gold-grad)" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="35" y1="30" x2="35" y2="70" stroke="url(#gold-grad)" strokeWidth="3" strokeLinecap="round" />
        <path d="M 70 45 L 80 45 M 75 40 L 75 50" stroke="url(#gold-grad)" strokeWidth="2" />
      </svg>
    ),
  },
  {
    name: "Sathiyam TV",
    id: "sathiyam-tv",
    type: "News Network",
    svg: (
      <svg viewBox="0 0 100 100" className="w-16 h-16 transition-all duration-300">
        <circle cx="50" cy="50" r="38" fill="none" stroke="url(#gold-grad)" strokeWidth="2" />
        <path d="M 50 18 L 50 82 M 18 50 L 82 50" stroke="url(#gold-grad)" strokeWidth="1.5" strokeDasharray="3 3" />
        <path d="M 60 38 C 55 33 45 33 42 38 C 39 43 45 47 50 49 C 56 51 61 54 58 61 C 55 68 45 68 40 62" fill="none" stroke="url(#gold-grad)" strokeWidth="3.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: "Tamilan TV",
    id: "tamilan-tv",
    type: "Regional Network",
    svg: (
      <svg viewBox="0 0 100 100" className="w-16 h-16 transition-all duration-300">
        <circle cx="50" cy="50" r="38" fill="none" stroke="url(#gold-grad)" strokeWidth="2" />
        <path d="M 28 32 L 72 32 M 50 32 L 50 72 M 38 72 L 62 72" stroke="url(#gold-grad)" strokeWidth="3" strokeLinecap="round" />
        <path d="M 38 45 L 62 45" stroke="url(#gold-grad)" strokeWidth="1.5" opacity="0.6" />
      </svg>
    ),
  },
  {
    name: "Murasu TV",
    id: "murasu-tv",
    type: "Entertainment Network",
    svg: (
      <svg viewBox="0 0 100 100" className="w-16 h-16 transition-all duration-300">
        <circle cx="50" cy="50" r="38" fill="none" stroke="url(#gold-grad)" strokeWidth="2" />
        <path d="M 30 35 L 70 35 L 60 65 L 40 65 Z" fill="none" stroke="url(#gold-grad)" strokeWidth="2.5" />
        <ellipse cx="50" cy="35" rx="20" ry="5" fill="url(#gold-grad)" />
        <ellipse cx="50" cy="65" rx="10" ry="3" fill="url(#gold-grad)" />
        <path d="M 30 35 L 50 65 L 70 35" stroke="url(#gold-grad)" strokeWidth="1" opacity="0.75" />
      </svg>
    ),
  },
  {
    name: "Chithiram TV",
    id: "chithiram-tv",
    type: "Entertainment Network",
    svg: (
      <svg viewBox="0 0 100 100" className="w-16 h-16 transition-all duration-300">
        <circle cx="50" cy="50" r="38" fill="none" stroke="url(#gold-grad)" strokeWidth="2" />
        <path d="M 50 50 C 35 40 30 60 50 50 Z" fill="url(#gold-grad)" opacity="0.8" />
        <path d="M 50 50 C 65 40 70 60 50 50 Z" fill="url(#gold-grad)" opacity="0.8" />
        <path d="M 50 50 C 40 30 60 30 50 50 Z" fill="url(#gold-grad)" opacity="0.6" />
        <path d="M 50 50 C 40 70 60 70 50 50 Z" fill="url(#gold-grad)" opacity="0.6" />
      </svg>
    ),
  },
];

export default function BroadcastPartnership() {
  const primaryPartner = channels[0];
  const remainingPartners = channels.slice(1);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as any },
    },
  };

  return (
    <section id="broadcast-network" className="relative section-spacing bg-obsidian overflow-hidden border-t border-glass-border/30">
      {/* Background spotlights & gradients */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] sm:w-[900px] h-[300px] bg-[radial-gradient(ellipse_at_top,rgba(201,168,76,0.08)_0%,transparent_70%)] pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[radial-gradient(circle_at_center,rgba(201,168,76,0.02)_0%,transparent_70%)] pointer-events-none" />
      </div>

      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-3 mb-4"
          >
            <div className="w-8 h-[1px] bg-gold" />
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
              OUR BROADCAST NETWORK
            </span>
            <div className="w-8 h-[1px] bg-gold" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            viewport={{ once: true }}
            className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl md:text-5xl font-bold mb-6 text-signal-white leading-tight"
          >
            Television Network <span className="text-gold-gradient">Partners</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-mist text-sm sm:text-base leading-relaxed max-w-2xl mx-auto font-light"
          >
            Broadcast partnerships spanning news, entertainment, public service, lifestyle, and regional television networks across Tamil Nadu.
          </motion.p>
        </div>

        {/* 1. News 7 Tamil - Current Broadcast Partner Hero Card */}
        <div className="max-w-4xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            viewport={{ once: true }}
            className="group relative bg-charcoal/40 backdrop-blur-md rounded-3xl p-8 sm:p-10 border border-gold/30 hover:border-gold/50 hover:shadow-[0_0_50px_rgba(201,168,76,0.15)] transition-all duration-500 overflow-hidden flex flex-col md:flex-row items-center gap-8"
          >
            <div className="sweep-effect" />

            {/* Left: Huge Logo with glowing background */}
            <div className="relative w-32 h-32 flex-shrink-0 flex items-center justify-center bg-obsidian/75 rounded-2xl border border-glass-border group-hover:border-gold/35 group-hover:scale-105 transition-all duration-500 shadow-inner">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(201,168,76,0.1)_0%,transparent_60%)] pointer-events-none" />
              <div className="relative z-10 text-gold group-hover:drop-shadow-[0_0_20px_rgba(201,168,76,0.5)] transition-all duration-500">
                {primaryPartner.svg}
              </div>
            </div>

            {/* Right: Partner Metadata & Copy */}
            <div className="flex-grow text-center md:text-left">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-gold/10 border border-gold/35 rounded-full mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
                <span className="text-[9px] text-gold font-extrabold uppercase tracking-widest">
                  CURRENT BROADCAST PARTNER
                </span>
              </div>

              <h3 className="font-[family-name:var(--font-playfair)] text-2xl sm:text-3xl font-bold text-signal-white mb-3 group-hover:text-gold transition-colors duration-300">
                {primaryPartner.name}
              </h3>

              <p className="text-xs sm:text-sm text-mist leading-relaxed font-light mb-5 max-w-xl">
                {primaryPartner.description}
              </p>

              <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
                <span className="text-[10px] text-gold font-extrabold uppercase tracking-widest bg-gold/15 px-2.5 py-1 rounded border border-gold/20">
                  {primaryPartner.type}
                </span>
                <span className="text-[10px] text-mist/75 font-mono">
                  Statewide Coverage • INSAT Transmissions
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* 2. Our Television Network Partners (Remaining Channels Grid) */}
        <div className="mt-20">
          <h3 className="text-center font-[family-name:var(--font-playfair)] text-xl font-bold text-signal-white mb-10 tracking-wide">
            Our Television Network Partners
          </h3>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5 max-w-6xl mx-auto"
          >
            {remainingPartners.map((channel) => (
              <motion.div
                key={channel.id}
                variants={cardVariants}
                whileHover={{ y: -5, transition: { duration: 0.3 } }}
                className="group relative bg-charcoal/30 backdrop-blur-sm rounded-2xl p-6 flex flex-col items-center justify-center border border-glass-border hover:border-gold/25 transition-all duration-500 cursor-pointer overflow-hidden aspect-[4/3] shadow-lg shadow-black/10"
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(201,168,76,0)_0%,transparent_70%)] group-hover:bg-[radial-gradient(circle_at_center,rgba(201,168,76,0.1)_0%,transparent_60%)] transition-all duration-500 pointer-events-none" />

                {/* Logo */}
                <div className="relative z-10 flex items-center justify-center group-hover:scale-105 transition-transform duration-500 text-mist/85 group-hover:text-gold">
                  {channel.svg}
                </div>

                {/* Details */}
                <span className="relative z-10 mt-3 text-[10px] font-bold tracking-[0.1em] uppercase text-mist/75 group-hover:text-gold transition-colors duration-300">
                  {channel.name}
                </span>

                <span className="relative z-10 mt-1 text-[8px] font-bold uppercase tracking-wider text-mist/40 group-hover:text-gold/60 transition-colors duration-300">
                  {channel.type}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Dynamic bottom cred trust note */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="flex items-center justify-center gap-3 mt-16 text-center text-[10px] text-mist/60 uppercase tracking-widest font-semibold"
        >
          <Award className="w-4 h-4 text-gold/60" />
          <span>Direct Statewide Broadcast Channels • Prime Slot Integrations</span>
        </motion.div>

      </div>
    </section>
  );
}
