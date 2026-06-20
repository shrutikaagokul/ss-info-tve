"use client";

import { motion } from "framer-motion";
import { Award, Tv } from "lucide-react";
import ChannelLogo from "@/components/shared/ChannelLogo";

// Standardized list of television partners
export const channels = [
  {
    name: "News 7 Tamil",
    id: "news7-tamil",
    type: "News Network",
    description: "SS Info TVe currently collaborates with News 7 Tamil to deliver television visibility and statewide audience reach.",
  },
  {
    name: "Puthuyugam TV",
    id: "puthuyugam-tv",
    type: "Entertainment Network",
  },
  {
    name: "Makkal TV",
    id: "makkal-tv",
    type: "Public Service Broadcaster",
  },
  {
    name: "Thanthi TV",
    id: "thanthi-tv",
    type: "News Network",
  },
  {
    name: "Jaya Plus",
    id: "jaya-plus",
    type: "News Network",
  },
  {
    name: "Podhigai TV",
    id: "podhigai-tv",
    type: "Public Service Broadcaster",
  },
  {
    name: "Raj Digital Plus",
    id: "raj-digital-plus",
    type: "Entertainment Network",
  },
  {
    name: "Sathiyam TV",
    id: "sathiyam-tv",
    type: "News Network",
  },
  {
    name: "Tamilan TV",
    id: "tamilan-tv",
    type: "Regional Network",
  },
  {
    name: "Murasu TV",
    id: "murasu-tv",
    type: "Entertainment Network",
  },
  {
    name: "Chithiram TV",
    id: "chithiram-tv",
    type: "Entertainment Network",
  },
];

export default function BroadcastPartnership() {
  const primaryPartner = channels[0];
  const remainingPartners = channels.slice(1);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.05 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as any },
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

            {/* Left: Huge Logo inside identical premium container */}
            <div className="relative w-32 h-32 flex-shrink-0 flex items-center justify-center bg-obsidian/75 rounded-2xl border border-glass-border group-hover:border-gold/35 group-hover:scale-105 transition-all duration-500 shadow-inner overflow-hidden">
              <ChannelLogo slug={primaryPartner.id} name={primaryPartner.name} />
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
                className="group relative bg-charcoal/30 backdrop-blur-sm rounded-2xl p-4 flex flex-col items-center justify-center border border-glass-border hover:border-gold/25 transition-all duration-500 cursor-pointer overflow-hidden aspect-[4/3] shadow-lg shadow-black/10"
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(201,168,76,0)_0%,transparent_70%)] group-hover:bg-[radial-gradient(circle_at_center,rgba(201,168,76,0.1)_0%,transparent_60%)] transition-all duration-500 pointer-events-none" />

                {/* Logo Container */}
                <div className="relative z-10 w-28 h-16 flex items-center justify-center group-hover:scale-105 transition-transform duration-500">
                  <ChannelLogo slug={channel.id} name={channel.name} />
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
