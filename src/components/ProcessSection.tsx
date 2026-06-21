"use client";

import React, { useRef, useState, useEffect, useMemo } from "react";
import { motion, useInView, Variants } from "framer-motion";
import { Award } from "lucide-react";

const steps = [
  {
    num: "01",
    title: "Consultation",
    desc: "We define your objectives, capture key milestones, and map out the core story you want Tamil Nadu to see.",
  },
  {
    num: "02",
    title: "Content Strategy",
    desc: "Our team structures the story, outlines interview scripts, and prepares messaging to maximize impact.",
  },
  {
    num: "03",
    title: "Professional Production",
    desc: "Professional on-site filming, interviews, and visual production executed by SS Info TVe’s experienced in-house media team using broadcast-grade equipment.",
    highlight: "Filmed by SS Info TVe’s In-House Media Crew",
  },
  {
    num: "04",
    title: "Professional Editing & Post-Production",
    desc: "Expert editing, visual refinement, and professional sound design by SS Info TVe's production team.",
    highlight: "Edited by SS Info TVe’s Professional Post-Production Team",
  },
  {
    num: "05",
    title: "Channel Coordination & Scheduling",
    desc: "Scheduling, network coordination, and programming approvals with leading television channels.",
  },
  {
    num: "06",
    title: "Television Broadcast",
    desc: "Your customized feature is broadcast statewide in prime slots across premium TV networks.",
  },
  {
    num: "07",
    title: "Digital Amplification & Audience Reach",
    desc: "Extend television reach through social clips, digital distribution, and online visibility campaigns.",
  },
];

/* ═══════════════════════════════════════════
   MEMOIZED CHILD COMPONENTS FOR PERFORMANCE
   ═══════════════════════════════════════════ */

const SectionHeader = React.memo(() => (
  <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6">
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      viewport={{ once: true }}
      className="max-w-2xl"
    >
      <div className="flex items-center gap-3 mb-4">
        <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
          Our Process
        </span>
        <div className="w-12 h-[1px] bg-gold/50" />
      </div>
      <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
        From Story To <span className="text-gold-gradient">Screen</span>
      </h2>
      <p className="text-mist text-[15px] sm:text-[17px] leading-relaxed">
        Every successful television feature begins with a story worth telling. Our team manages the complete journey from strategic planning and professional production to statewide television broadcast and audience visibility.
      </p>
    </motion.div>

    {/* Floating Credibility Badge */}
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      viewport={{ once: true }}
      className="flex-shrink-0"
    >
      <div className="relative group p-4 rounded-2xl border border-gold/25 bg-gold/5 backdrop-blur-md shadow-lg shadow-gold/5 flex items-center gap-3 overflow-hidden">
        <div className="sweep-effect" />
        <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center border border-gold/25">
          <Award className="w-5 h-5 text-gold" />
        </div>
        <div>
          <p className="text-xl font-bold text-gold tracking-tight leading-none">3000+</p>
          <p className="text-[10px] uppercase font-semibold text-mist tracking-wider mt-1">Episodes Produced</p>
        </div>
      </div>
    </motion.div>
  </div>
));

SectionHeader.displayName = "SectionHeader";

const TimelineCard = React.memo(({ step, isLeft }: { step: typeof steps[0]; isLeft: boolean }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`flex ${isLeft ? "justify-end pr-10" : "justify-start pl-10"}`}
      style={{ willChange: "transform, opacity" }}
    >
      <div className="w-full max-w-[400px] bg-obsidian/45 backdrop-blur-md rounded-2xl border border-glass-border p-6 hover:border-gold/30 hover:shadow-[0_0_25px_rgba(201,168,76,0.08)] transition-all duration-300 relative overflow-hidden group cursor-default transform-gpu">
        <div className="sweep-effect" />
        <span className="text-[10px] font-mono font-bold text-gold tracking-widest uppercase">Step {step.num}</span>
        <h3 className="text-base font-bold text-signal-white mt-1 group-hover:text-gold transition-colors duration-300">
          {step.title}
        </h3>
        <p className="text-[14px] text-mist mt-2 leading-relaxed max-w-[360px]">
          {step.desc}
        </p>

        {step.highlight && (
          <div className="mt-3 p-1.5 rounded bg-gold/15 border border-gold/25 text-[8px] text-gold font-bold text-center uppercase tracking-wider leading-none">
            {step.highlight}
          </div>
        )}

        {/* Watermarked Number */}
        <span className="absolute right-4 bottom-[-8px] text-7xl font-bold font-mono text-gold/[0.02] select-none pointer-events-none group-hover:text-gold/[0.05] transition-colors duration-300">
          {step.num}
        </span>
      </div>
    </motion.div>
  );
});

TimelineCard.displayName = "TimelineCard";

const MobileTimelineCard = React.memo(({ step }: { step: typeof steps[0] }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5 }}
      className="bg-obsidian/45 backdrop-blur-md rounded-xl border border-glass-border p-5 hover:border-gold/25 hover:shadow-[0_0_15px_rgba(201,168,76,0.05)] transition-all duration-300 relative overflow-hidden group transform-gpu"
      style={{ willChange: "transform, opacity" }}
    >
      <div className="sweep-effect" />
      <span className="text-[9px] font-mono font-bold text-gold tracking-widest uppercase">Step {step.num}</span>
      <h3 className="text-sm font-bold text-signal-white mt-0.5 group-hover:text-gold transition-colors">
        {step.title}
      </h3>
      <p className="text-[14px] text-mist mt-1.5 leading-relaxed">
        {step.desc}
      </p>

      {step.highlight && (
        <div className="mt-2.5 p-1 rounded bg-gold/15 border border-gold/20 text-[8px] text-gold font-bold text-center uppercase tracking-wider leading-none">
          {step.highlight}
        </div>
      )}

      {/* Watermarked Number */}
      <span className="absolute right-3 bottom-[-6px] text-5xl font-bold font-mono text-gold/[0.015] select-none pointer-events-none">
        {step.num}
      </span>
    </motion.div>
  );
});

MobileTimelineCard.displayName = "MobileTimelineCard";

/* ═══════════════════════════════════════════
   MAIN PROCESS COMPONENT
   ═══════════════════════════════════════════ */

function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: false, margin: "200px" });

  const [isMounted, setIsMounted] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const mediaQuery = window.matchMedia("(min-width: 1024px)");
    setIsDesktop(mediaQuery.matches);
    const handler = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mediaQuery.addEventListener("change", handler);
    return () => mediaQuery.removeEventListener("change", handler);
  }, []);

  const animateDesktop = isMounted && isDesktop && isInView;
  const animateMobile = isMounted && !isDesktop && isInView;

  // Memoize Desktop Timeline list of React elements to avoid rebuilding on every render
  const desktopTimeline = useMemo(() => {
    return steps.map((step, idx) => {
      const isLeft = idx % 2 === 0;
      // Alternating wave coordinates
      const pathD = isLeft
        ? "M 50 0 C 20 30, 20 70, 50 100"
        : "M 50 0 C 80 30, 80 70, 50 100";
      const midX = isLeft ? 27.5 : 72.5;

      return (
        <div key={step.num} className="grid grid-cols-[1fr_100px_1fr] items-center min-h-[160px] relative">
          {/* Left card */}
          {isLeft ? (
            <TimelineCard step={step} isLeft={true} />
          ) : (
            <div />
          )}

          {/* Middle timeline column segment */}
          <div className="h-full w-full relative flex items-center justify-center min-h-[160px]">
            <svg 
              className="absolute inset-0 w-full h-full transform-gpu" 
              style={{ willChange: "transform" }}
              fill="none" 
              viewBox="0 0 100 100" 
              preserveAspectRatio="none"
            >
              {/* Wavy background path */}
              <path d={pathD} stroke="rgba(201, 168, 76, 0.15)" strokeWidth="2" />
              {/* Wavy pulsing path */}
              <motion.path
                d={pathD}
                stroke="#C9A84C"
                strokeWidth="2.5"
                strokeDasharray="10 30"
                initial={{ strokeDashoffset: 40 }}
                animate={animateDesktop ? { strokeDashoffset: -40 } : { strokeDashoffset: 40 }}
                transition={animateDesktop ? {
                  duration: 3,
                  ease: "linear",
                  repeat: Infinity,
                } : undefined}
              />
              {/* Connector line */}
              <line
                x1={isLeft ? 0 : 100}
                y1="50"
                x2={midX}
                y2="50"
                stroke="rgba(201, 168, 76, 0.25)"
                strokeWidth="1.5"
                strokeDasharray="3 3"
              />
            </svg>

            {/* Wavy milestone dot positioned at the curve vertex */}
            <div
              style={{ left: `${midX}%`, top: "50%" }}
              className="absolute -translate-x-1/2 -translate-y-1/2 z-10 w-8 h-8 flex items-center justify-center group"
            >
              <div className="absolute w-8 h-8 rounded-full border border-gold/30 bg-obsidian/90 scale-90 group-hover:scale-110 transition-transform duration-300 transform-gpu" />
              <div className="absolute w-3 h-3 rounded-full bg-gold shadow-[0_0_8px_#C9A84C]" />
              <div className={`absolute w-6 h-6 rounded-full border border-gold/40 opacity-20 pointer-events-none ${animateDesktop ? "animate-ping" : ""}`} />
            </div>
          </div>

          {/* Right card */}
          {!isLeft ? (
            <TimelineCard step={step} isLeft={false} />
          ) : (
            <div />
          )}
        </div>
      );
    });
  }, [animateDesktop]);

  // Memoize Mobile Timeline list of React elements to avoid rebuilding on every render
  const mobileTimeline = useMemo(() => {
    return steps.map((step, idx) => {
      const isLeft = idx % 2 === 0;
      // Alternating curve on left margin
      const mobilePathD = isLeft
        ? "M 20 0 C 5 30, 5 70, 20 100"
        : "M 20 0 C 35 30, 35 70, 20 100";
      const mobileMidX = isLeft ? 10 : 30;

      return (
        <div key={step.num} className="relative min-h-[130px]">
          {/* Wavy left-edge SVG timeline segments */}
          <div className="absolute left-[-32px] top-0 bottom-0 w-10 h-[calc(100%+32px)]">
            <svg 
              className="w-full h-full transform-gpu" 
              style={{ willChange: "transform" }}
              fill="none" 
              viewBox="0 0 40 100" 
              preserveAspectRatio="none"
            >
              {/* Background line segment */}
              <path d={mobilePathD} stroke="rgba(201, 168, 76, 0.15)" strokeWidth="2" />
              {/* Pulsing line segment */}
              <motion.path
                d={mobilePathD}
                stroke="#C9A84C"
                strokeWidth="2.5"
                strokeDasharray="8 24"
                initial={{ strokeDashoffset: 32 }}
                animate={animateMobile ? { strokeDashoffset: -32 } : { strokeDashoffset: 32 }}
                transition={animateMobile ? { duration: 3, ease: "linear", repeat: Infinity } : undefined}
              />
            </svg>
            {/* Milestone Node */}
            <div
              style={{ left: `${mobileMidX}px`, top: "50%" }}
              className="absolute -translate-x-1/2 -translate-y-1/2 z-10 w-6 h-6 flex items-center justify-center"
            >
              <div className="absolute w-6 h-6 rounded-full border border-gold/30 bg-obsidian transform-gpu" />
              <div className="absolute w-2 h-2 rounded-full bg-gold shadow-[0_0_6px_#C9A84C]" />
            </div>
          </div>

          {/* Card content */}
          <MobileTimelineCard step={step} />
        </div>
      );
    });
  }, [animateMobile]);

  return (
    <section ref={sectionRef} id="process" className="relative py-24 bg-obsidian overflow-hidden border-t border-glass-border/30">
      {/* Background ambient spotlight lighting */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gold/5 rounded-full blur-[130px] pointer-events-none transform-gpu will-change-[transform]" />

      <div className="max-w-[1280px] mx-auto px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <SectionHeader />

        {/* Desktop timeline flow (alternating wavy line) */}
        <div className="hidden lg:block relative space-y-0">
          {desktopTimeline}
        </div>

        {/* Mobile / Tablet timeline flow (left aligned wavy curve) */}
        <div className="block lg:hidden relative space-y-8 pl-8 ml-2">
          {mobileTimeline}
        </div>
      </div>
    </section>
  );
}

export default React.memo(ProcessSection);
