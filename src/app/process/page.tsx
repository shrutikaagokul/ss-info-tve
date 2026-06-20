"use client";

import { useState } from "react";
import PageHero from "@/components/shared/PageHero";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, CheckCircle2, ChevronDown, Clock, Shield, Award, Sparkles, Tv, ArrowRight, Zap, Film, FilmIcon, Radio, Share2, HelpCircle } from "lucide-react";
import Link from "next/link";

// Updated 7-step journey content
const journeySteps = [
  {
    num: "01",
    title: "Discovery & Consultation",
    desc: "We begin by understanding your organization, achievements, and visibility goals. Our team identifies the strongest story angles, target audience, and television opportunities to maximize statewide impact.",
    icon: Calendar,
  },
  {
    num: "02",
    title: "Content Planning & Story Development",
    desc: "Our editorial team transforms your journey into a compelling television narrative. We structure interviews, prepare key talking points, and develop a professional content strategy tailored to your brand.",
    icon: Sparkles,
  },
  {
    num: "03",
    title: "Professional Production",
    desc: "Professional on-site filming is conducted using broadcast-grade cameras, lighting, and audio equipment. Our experienced in-house media crew captures interviews, facilities, achievements, and brand highlights with television-quality production standards.",
    icon: Film,
    highlight: "Filmed by SS Info TVe’s In-House Media Crew",
  },
  {
    num: "04",
    title: "Professional Editing & Post-Production",
    desc: "Our post-production team refines every detail through expert editing, visual enhancement, graphics integration, and audio mastering to create a polished television-ready feature.",
    icon: Award,
    highlight: "Edited by SS Info TVe’s Professional Post-Production Team",
  },
  {
    num: "05",
    title: "Channel Coordination & Scheduling",
    desc: "We handle network communication, broadcast scheduling, compliance requirements, and programming approvals with leading television channels across Tamil Nadu.",
    icon: Radio,
  },
  {
    num: "06",
    title: "Television Broadcast",
    desc: "Your customized feature is aired on premium television networks, reaching audiences across Tamil Nadu and delivering large-scale visibility for your organization.",
    icon: Tv,
    highlight: "Broadcast Across Leading Tamil Nadu Television Networks",
  },
  {
    num: "07",
    title: "Digital Amplification & Audience Reach",
    desc: "Following the television broadcast, we extend your visibility through digital assets, social media distribution, promotional clips, and long-term brand amplification strategies.",
    icon: Share2,
    highlight: "Maximize Reach Beyond Television",
  },
];

const faqs = [
  {
    question: "How long does the complete television production process take?",
    answer: "Typically, the process takes 3 to 4 weeks from the initial discovery consultation to the final television broadcast. This includes scripting, planning, on-site filming, editing, channel approvals, and broadcast scheduling.",
  },
  {
    question: "Does my organization need to prepare scripts or speakers?",
    answer: "Our media team prepares complete interview drafts, talk tracks, and segment scripts. We conduct preparatory briefings with your speakers to ensure they are comfortable and articulate on camera.",
  },
  {
    question: "Which television channels will broadcast our story?",
    answer: "We partner with Tamil Nadu's leading networks—including Sun TV, Vijay TV, Jaya TV, Kalaignar TV, and more. The specific channel is selected based on your industry, target audience, and campaign objectives.",
  },
  {
    question: "Can we use the broadcast footage on our own digital channels?",
    answer: "Yes. After the television broadcast, we deliver high-definition digital master files of your feature. You own the digital rights to host the video on your website, social media, and client campaigns.",
  },
  {
    question: "Is the production filmed on-site at our location?",
    answer: "Yes, our professional film crew travels directly to your facilities (hospitals, university campuses, manufacturing plants, offices) to film interviews, operational footage, and local highlights.",
  },
];

export default function ProcessPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Process", href: "/process" },
  ];

  return (
    <div className="bg-obsidian min-h-screen text-signal-white">
      <PageHero
        label="Ecosystem Flow"
        title="From Story"
        highlight="To Screen"
        subtitle="Learn how we transform your brand narrative into a high-impact, state-wide television feature broadcasted to millions."
        breadcrumbs={breadcrumbs}
      />

      {/* Alternating Wavy Timeline Timeline Section */}
      <section className="py-24 bg-charcoal relative overflow-hidden">
        {/* Background ambient spotlight lighting */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gold/5 rounded-full blur-[130px] pointer-events-none" />

        <div className="max-w-[1280px] mx-auto px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Our Process Flow</span>
            <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl font-bold text-signal-white mt-3">
              The Seven-Step <span className="text-gold-gradient">River Journey</span>
            </h2>
            <p className="text-mist text-xs leading-relaxed mt-4">
              Every feature moves through our meticulous stages to ensure maximum production quality and network broadcast alignment.
            </p>
          </div>

          {/* Desktop alternating river view */}
          <div className="hidden lg:block relative space-y-0">
            {journeySteps.map((step, idx) => {
              const isLeft = idx % 2 === 0;
              const IconComp = step.icon;

              // Alternating wave path SVG coordinates
              const pathD = isLeft
                ? "M 50 0 C 20 30, 20 70, 50 100"
                : "M 50 0 C 80 30, 80 70, 50 100";
              const midX = isLeft ? 27.5 : 72.5;

              return (
                <div key={step.num} className="grid grid-cols-[1fr_100px_1fr] items-center min-h-[220px] relative">
                  
                  {/* Left column card */}
                  {isLeft ? (
                    <motion.div
                      initial={{ opacity: 0, x: -40 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.6, ease: "easeOut" }}
                      className="flex justify-end pr-10"
                    >
                      <div className="w-full max-w-[420px] bg-obsidian/45 backdrop-blur-md rounded-2xl border border-glass-border p-6 hover:border-gold/30 hover:shadow-[0_0_25px_rgba(201,168,76,0.08)] transition-all duration-300 relative overflow-hidden group cursor-default">
                        <div className="sweep-effect" />
                        <span className="text-[10px] font-mono font-bold text-gold tracking-widest uppercase">Step {step.num}</span>
                        <h3 className="text-base font-bold text-signal-white mt-1 group-hover:text-gold transition-colors duration-300">
                          {step.title}
                        </h3>
                        <p className="text-xs text-mist mt-2 leading-relaxed">
                          {step.desc}
                        </p>

                        {step.highlight && (
                          <div className="mt-3 p-1.5 rounded bg-gold/10 border border-gold/25 text-[8.5px] text-gold font-bold text-center uppercase tracking-wider leading-none">
                            {step.highlight}
                          </div>
                        )}

                        <span className="absolute right-4 bottom-[-8px] text-7xl font-bold font-mono text-gold/[0.02] select-none pointer-events-none group-hover:text-gold/[0.05] transition-colors duration-300">
                          {step.num}
                        </span>
                      </div>
                    </motion.div>
                  ) : (
                    <div />
                  )}

                  {/* Middle timeline column segment with river path */}
                  <div className="h-full w-full relative flex items-center justify-center min-h-[220px]">
                    <svg className="absolute inset-0 w-full h-full" fill="none" viewBox="0 0 100 100" preserveAspectRatio="none">
                      <path d={pathD} stroke="rgba(201, 168, 76, 0.15)" strokeWidth="2" />
                      <motion.path
                        d={pathD}
                        stroke="#C9A84C"
                        strokeWidth="2.5"
                        strokeDasharray="10 30"
                        initial={{ strokeDashoffset: 40 }}
                        animate={{ strokeDashoffset: -40 }}
                        transition={{
                          duration: 3,
                          ease: "linear",
                          repeat: Infinity,
                        }}
                      />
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

                    <div
                      style={{ left: `${midX}%`, top: "50%" }}
                      className="absolute -translate-x-1/2 -translate-y-1/2 z-10 w-10 h-10 flex items-center justify-center group"
                    >
                      <div className="absolute w-10 h-10 rounded-full border border-gold/30 bg-obsidian/95 scale-90 group-hover:scale-110 transition-transform duration-300 flex items-center justify-center text-gold">
                        <IconComp className="w-4 h-4" />
                      </div>
                      <div className="absolute w-8 h-8 rounded-full border border-gold/40 animate-ping opacity-20 pointer-events-none" />
                    </div>
                  </div>

                  {/* Right column card */}
                  {!isLeft ? (
                    <motion.div
                      initial={{ opacity: 0, x: 40 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.6, ease: "easeOut" }}
                      className="flex justify-start pl-10"
                    >
                      <div className="w-full max-w-[420px] bg-obsidian/45 backdrop-blur-md rounded-2xl border border-glass-border p-6 hover:border-gold/30 hover:shadow-[0_0_25px_rgba(201,168,76,0.08)] transition-all duration-300 relative overflow-hidden group cursor-default">
                        <div className="sweep-effect" />
                        <span className="text-[10px] font-mono font-bold text-gold tracking-widest uppercase">Step {step.num}</span>
                        <h3 className="text-base font-bold text-signal-white mt-1 group-hover:text-gold transition-colors duration-300">
                          {step.title}
                        </h3>
                        <p className="text-xs text-mist mt-2 leading-relaxed">
                          {step.desc}
                        </p>

                        {step.highlight && (
                          <div className="mt-3 p-1.5 rounded bg-gold/10 border border-gold/25 text-[8.5px] text-gold font-bold text-center uppercase tracking-wider leading-none">
                            {step.highlight}
                          </div>
                        )}

                        <span className="absolute right-4 bottom-[-8px] text-7xl font-bold font-mono text-gold/[0.02] select-none pointer-events-none group-hover:text-gold/[0.05] transition-colors duration-300">
                          {step.num}
                        </span>
                      </div>
                    </motion.div>
                  ) : (
                    <div />
                  )}

                </div>
              );
            })}
          </div>

          {/* Mobile / Tablet vertical list */}
          <div className="block lg:hidden space-y-6 pl-6 border-l border-glass-border/60 ml-2">
            {journeySteps.map((step) => {
              const IconComp = step.icon;
              return (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="relative p-6 bg-obsidian/45 border border-glass-border rounded-2xl"
                >
                  <div className="absolute left-[-42px] top-6 w-8 h-8 rounded-full bg-charcoal border border-gold flex items-center justify-center text-gold">
                    <IconComp className="w-3.5 h-3.5" />
                  </div>
                  
                  <span className="text-[10px] font-mono font-bold text-gold tracking-widest uppercase">Step {step.num}</span>
                  <h3 className="text-sm font-bold text-signal-white mt-1">
                    {step.title}
                  </h3>
                  <p className="text-xs text-mist mt-2 leading-relaxed">
                    {step.desc}
                  </p>

                  {step.highlight && (
                    <div className="mt-3 p-1.5 rounded bg-gold/10 border border-gold/25 text-[8px] text-gold font-bold text-center uppercase tracking-wider leading-none">
                      {step.highlight}
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Trust & Quality Indicators */}
      <section className="py-16 bg-obsidian border-y border-glass-border">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex gap-4 p-6 bg-charcoal/20 border border-glass-border/60 rounded-2xl">
              <Clock className="w-8 h-8 text-gold flex-shrink-0" />
              <div>
                <h4 className="text-sm font-bold text-signal-white">Punctual Broadcasts</h4>
                <p className="text-[11px] text-mist mt-1 leading-relaxed">Adherence to exact satellite program slots and calendar commitments.</p>
              </div>
            </div>
            <div className="flex gap-4 p-6 bg-charcoal/20 border border-glass-border/60 rounded-2xl">
              <CheckCircle2 className="w-8 h-8 text-gold flex-shrink-0" />
              <div>
                <h4 className="text-sm font-bold text-signal-white">In-House Production</h4>
                <p className="text-[11px] text-mist mt-1 leading-relaxed">We do not outsource. Scriptwriting, production, and filming are managed internally.</p>
              </div>
            </div>
            <div className="flex gap-4 p-6 bg-charcoal/20 border border-glass-border/60 rounded-2xl">
              <Shield className="w-8 h-8 text-gold flex-shrink-0" />
              <div>
                <h4 className="text-sm font-bold text-signal-white">Compliance Checked</h4>
                <p className="text-[11px] text-mist mt-1 leading-relaxed">Rigorous checks ensure compliance with all television network standards.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="py-20 bg-charcoal relative">
        <div className="max-w-[800px] mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">FAQ</span>
            <h2 className="font-[family-name:var(--font-playfair)] text-3xl font-bold text-signal-white mt-3">
              Frequently Asked <span className="text-gold-gradient">Questions</span>
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="bg-obsidian border border-glass-border rounded-2xl overflow-hidden transition-all duration-300"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                  >
                    <span className="text-sm font-bold text-signal-white pr-4">{faq.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-gold transition-transform duration-300 flex-shrink-0 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <div className="px-6 pb-6 text-xs text-mist leading-relaxed border-t border-glass-border/40 pt-4">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-gold-deep/10 to-transparent border-t border-glass-border">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl font-bold text-signal-white font-[family-name:var(--font-playfair)]">
              Ready to feature your story?
            </h3>
            <p className="text-mist text-xs mt-1">Connect with our coordination specialists for a direct consultation.</p>
          </div>
          <Link
            href="/contact"
            className="flex items-center gap-2 px-8 py-3 bg-gold-gradient text-obsidian text-xs font-bold uppercase tracking-wider rounded-full hover:shadow-lg hover:shadow-gold/25 transition-all duration-300 hover:scale-105"
          >
            Get Featured Now
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
