"use client";

import PageHero from "@/components/shared/PageHero";
import Leadership from "@/components/Leadership";
import { Award, Clock, Target, Rocket, Shield } from "lucide-react";
import { motion } from "framer-motion";

const journeyPhases = [
  {
    phase: "Phase 1",
    timeframe: "Founding Era",
    title: "Company Establishment & Vision",
    description: "The founding period of SS Info TVe with the initial vision of bridging regional organizations and mainstream television broadcasting.",
    icon: Target
  },
  {
    phase: "Phase 2",
    timeframe: "Early Growth",
    title: "Service Expansion & Core Formats",
    description: "The early years of expansion, developing corporate profile formats, client relationship systems, and establishing early broadcast processes.",
    icon: Rocket
  },
  {
    phase: "Phase 3",
    timeframe: "Media Integration",
    title: "Television Network Partnerships",
    description: "Integrating directly with leading television networks across Tamil Nadu to secure consistent broadcast slotting and wider coverage.",
    icon: Clock
  },
  {
    phase: "Phase 4",
    timeframe: "Scaling Milestones",
    title: "Major Achievements & Broadcasters",
    description: "Milestones in broadcasting volume, production standards, and establishing widespread credibility across medical, education, and corporate sectors.",
    icon: Award
  },
  {
    phase: "Phase 5",
    timeframe: "Present Day",
    title: "Statewide Positioning & Future Focus",
    description: "Our current leadership position in television media promotions, delivering statewide reach and high-end broadcast productions.",
    icon: Shield
  }
];

export default function AboutPage() {
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
  ];

  return (
    <div className="bg-obsidian min-h-screen text-signal-white">
      {/* Page Hero */}
      <PageHero
        label="Our Company"
        title="About SS Info"
        highlight="TVe"
        subtitle="Tamil Nadu's premier television media promotion partner, helping organizations tell their stories to millions of viewers."
        breadcrumbs={breadcrumbs}
      />

      {/* Leadership Profile Section */}
      <Leadership />

      {/* Company Journey Storytelling Section (Framework Only) */}
      <section className="py-24 bg-charcoal border-t border-glass-border/20 relative overflow-hidden">
        {/* Backdrop gold spotlight */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-[radial-gradient(ellipse_at_top,rgba(201,168,76,0.03)_0%,transparent_70%)] pointer-events-none" />

        <div className="max-w-[1000px] mx-auto px-6 lg:px-8 relative z-10">
          
          <div className="text-center max-w-2xl mx-auto mb-20">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Chronology</span>
            <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl font-bold text-signal-white mt-3">
              Company <span className="text-gold-gradient">Journey</span>
            </h2>
            <p className="text-mist text-xs sm:text-sm mt-3 font-light">
              A placeholder framework showing the key milestones and evolution phases of SS Info TVe. Real content and dates will be updated here later.
            </p>
          </div>

          {/* Elegant Storytelling / Timeline Layout */}
          <div className="relative">
            {/* Center connector line for desktop */}
            <div className="absolute left-[30px] md:left-1/2 -translate-x-1/2 top-0 bottom-0 w-[1.5px] bg-gradient-to-b from-gold/45 via-gold/15 to-transparent" />

            <div className="space-y-12 md:space-y-16">
              {journeyPhases.map((phase, idx) => {
                const isEven = idx % 2 === 0;
                const IconComponent = phase.icon;

                return (
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.7, delay: idx * 0.1 }}
                    key={phase.phase}
                    className={`flex flex-col md:flex-row items-stretch relative ${
                      isEven ? "md:flex-row-reverse" : ""
                    }`}
                  >
                    {/* Glowing timeline node */}
                    <div className="absolute left-[30px] md:left-1/2 -translate-x-1/2 top-2 w-10 h-10 rounded-full bg-obsidian border border-gold/45 flex items-center justify-center shadow-[0_0_15px_rgba(201,168,76,0.35)] z-10">
                      <IconComponent className="w-4 h-4 text-gold" />
                    </div>

                    {/* Content Card container */}
                    <div className="w-full md:w-1/2 pl-16 md:pl-0 md:px-12 flex items-center">
                      <div className={`w-full bg-obsidian/60 border border-glass-border/60 p-6 sm:p-8 rounded-2xl hover:border-gold/30 hover:shadow-[0_0_30px_rgba(201,168,76,0.06)] transition-all duration-300 text-left ${
                        isEven ? "md:text-left" : "md:text-right"
                      }`}>
                        {/* Phase label */}
                        <div className={`flex items-center gap-2 mb-2 ${
                          isEven ? "justify-start" : "justify-start md:justify-end"
                        }`}>
                          <span className="text-[10px] font-bold uppercase tracking-widest text-gold bg-gold/10 border border-gold/25 px-2.5 py-0.5 rounded">
                            {phase.phase}
                          </span>
                          <span className="text-xs text-mist font-semibold">
                            {phase.timeframe}
                          </span>
                        </div>

                        {/* Title */}
                        <h3 className="font-[family-name:var(--font-playfair)] text-lg sm:text-xl font-bold text-signal-white mb-3">
                          {phase.title}
                        </h3>

                        {/* Description */}
                        <p className="text-xs sm:text-sm text-mist leading-relaxed font-light">
                          {phase.description}
                        </p>
                      </div>
                    </div>

                    {/* Spacer for layout spacing on other side */}
                    <div className="hidden md:block w-1/2" />
                  </motion.div>
                );
              })}
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
