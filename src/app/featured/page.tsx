"use client";

import { useState } from "react";
import { Play, Calendar, X, Sparkles, Tv, ArrowRight, Quote, Trophy, Eye, Heart, GraduationCap, Factory, Building2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import ContentCarousel from "@/components/shared/ContentCarousel";

/* ═══════════════════════════════════════════
   PREMIUM DATA DEFINITIONS
   ═══════════════════════════════════════════ */

const featuredBroadcasts = [
  {
    id: "fb1",
    org: "Apollo Hospitals",
    network: "Sun TV",
    industry: "Healthcare",
    title: "Special Healthcare Feature",
    thumbnail: "/assets/gallery-hospital.png",
    youtubeUrl: "https://www.youtube.com/@ssinfotv",
  },
  {
    id: "fb2",
    org: "SRM University",
    network: "Puthiya Thalaimurai",
    industry: "Education",
    title: "Campus Infrastructure & Excellence Showcase",
    thumbnail: "/assets/gallery-campus.png",
    youtubeUrl: "https://www.youtube.com/@ssinfotv",
  },
  {
    id: "fb3",
    org: "TVS Industries",
    network: "Kalaignar TV",
    industry: "Manufacturing",
    title: "Corporate Growth Story",
    thumbnail: "/assets/gallery-production.png",
    youtubeUrl: "https://www.youtube.com/@ssinfotv",
  },
  {
    id: "fb4",
    org: "Casagrand",
    network: "News18 Tamil Nadu",
    industry: "Real Estate",
    title: "Premium Property Launch feature",
    thumbnail: "/assets/gallery-event.png",
    youtubeUrl: "https://www.youtube.com/@ssinfotv",
  },
];

const featuredOrganizations = [
  {
    org: "Apollo Hospitals",
    industry: "Healthcare",
    network: "Sun TV",
    image: "/assets/gallery-hospital.png",
    quote: "SS Info TVe helped us reach a wider audience across Tamil Nadu.",
  },
  {
    org: "SRM University",
    industry: "Education",
    network: "Puthiya Thalaimurai",
    image: "/assets/gallery-campus.png",
    quote: "Our institution gained massive statewide recognition and applications saw a significant rise after the broadcast.",
  },
  {
    org: "TVS Industries",
    industry: "Manufacturing",
    network: "Kalaignar TV",
    image: "/assets/gallery-production.png",
    quote: "Being featured on multiple television networks gave our brand credibility that traditional advertising could not match.",
  },
  {
    org: "Casagrand",
    industry: "Real Estate",
    network: "News18 Tamil Nadu",
    image: "/assets/gallery-event.png",
    quote: "The television coverage reached millions of potential homebuyers, tripling our project inquiries within the first month.",
  },
];

const milestones = [
  {
    year: "2004",
    title: "Company Founded",
    description: "SS Info TVe was established in Chennai with a vision to help organizations gain high-impact television visibility.",
  },
  {
    year: "2012",
    title: "Major TV Partnership Milestones",
    description: "Solidified direct distribution partnerships with leading satellite television networks across Tamil Nadu.",
  },
  {
    year: "2019",
    title: "Growth Milestones",
    description: "Expanded our production capabilities, achieving a milestone of 3,000+ custom client broadcast episodes.",
  },
  {
    year: "2024",
    title: "Industry Recognition Events",
    description: "Recognized as a premier television promotion agency with 5,000+ organizations featured statewide.",
  },
];

const recognitionGallery = [
  {
    id: "rec1",
    title: "Annual Media Awards",
    category: "Award Ceremonies",
    description: "Celebrating television excellence and media promotion achievements inside state-level industry events.",
    aspect: "aspect-[3/4]",
  },
  {
    id: "rec2",
    title: "VIP / Chief Guest Visits",
    category: "Chief Guest Visits",
    description: "Special studio tours and dialogue sessions conducted by high-profile government figures and dignitaries.",
    aspect: "aspect-[4/3] md:col-span-2",
  },
  {
    id: "rec3",
    title: "Partner Felicitations",
    category: "Felicitations",
    description: "Plaques and honorary awards presented by major Tamil satellite networks (Sun TV, Zee Tamil, Thanthi TV).",
    aspect: "aspect-[1/1]",
  },
  {
    id: "rec4",
    title: "Broadcast Media Recognition",
    category: "Media Recognitions",
    description: "Editorial press coverage and broadcast feature profiles highlighting our production standards.",
    aspect: "aspect-[4/3]",
  },
  {
    id: "rec5",
    title: "Prominent Stage Moments",
    category: "Stage Moments",
    description: "Key keynote addresses and media panels co-hosted by the SS Info TVe leadership team.",
    aspect: "aspect-[3/4]",
  },
  {
    id: "rec6",
    title: "Key Client Achievements",
    category: "Client Achievements",
    description: "Felicitation moments celebrating our partners' outstanding market impact after television broadcasts.",
    aspect: "aspect-[4/3] md:col-span-2",
  },
  {
    id: "rec7",
    title: "Television Industry Events",
    category: "Television Industry Events",
    description: "Networking summits and broadcaster panel discussions exploring the future of media promotion.",
    aspect: "aspect-[1/1]",
  },
];

/* ═══════════════════════════════════════════
   MAIN COMPONENT
   ═══════════════════════════════════════════ */

export default function FeaturedPage() {
  const [activeItem, setActiveItem] = useState<typeof recognitionGallery[0] | null>(null);

  const getIndustryIcon = (industry: string) => {
    switch (industry.toLowerCase()) {
      case "healthcare":
        return <Heart className="w-4 h-4 text-rose-400" />;
      case "education":
        return <GraduationCap className="w-4 h-4 text-sky-400" />;
      case "manufacturing":
        return <Factory className="w-4 h-4 text-amber-400" />;
      case "real estate":
        return <Building2 className="w-4 h-4 text-emerald-400" />;
      default:
        return <Trophy className="w-4 h-4 text-gold" />;
    }
  };

  return (
    <div className="bg-obsidian min-h-screen text-signal-white overflow-hidden">
      
      {/* ── SECTION 1 — HERO ── */}
      <section className="relative pt-36 pb-20 overflow-hidden bg-gradient-to-b from-charcoal/40 to-obsidian border-b border-glass-border/30">
        {/* Subtle cinematic background treatment */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(201,168,76,0.06)_0%,transparent_65%)] pointer-events-none" />
        <div className="absolute top-12 left-1/4 w-[400px] h-[400px] bg-gold/[0.02] rounded-full blur-[120px] pointer-events-none animate-pulse duration-[8000ms]" />
        
        {/* Subtle Signal Lines */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.015] pointer-events-none" preserveAspectRatio="none" viewBox="0 0 100 100">
          <line x1="0" y1="30" x2="100" y2="30" stroke="#C9A84C" strokeWidth="0.05" />
          <line x1="0" y1="70" x2="100" y2="70" stroke="#C9A84C" strokeWidth="0.05" />
        </svg>

        <div className="max-w-[1280px] mx-auto px-6 lg:px-8 text-center relative z-10">
          {/* Breadcrumbs */}
          <div className="flex items-center justify-center gap-2 mb-6 text-[10px] sm:text-xs font-bold uppercase tracking-wider text-mist/60">
            <Link href="/" className="hover:text-gold transition-colors">Home</Link>
            <span className="text-gold/40">•</span>
            <span className="text-gold">Featured</span>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-gold/10 border border-gold/30 rounded-full mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
              <span className="text-[10px] text-gold font-extrabold uppercase tracking-widest">
                Television Showcase
              </span>
            </div>

            <h1 className="font-[family-name:var(--font-playfair)] text-4xl sm:text-5xl md:text-6xl font-bold mb-6 text-signal-white">
              Featured <span className="text-gold-gradient">On TV</span>
            </h1>
            
            <p className="text-mist text-sm sm:text-base md:text-lg max-w-3xl mx-auto leading-relaxed font-light">
              Explore real TV broadcasts, organization spotlights, interviews, and media features produced by SS Info TVe across leading TV networks in Tamil Nadu.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── SECTION 2 — FEATURED BROADCASTS (Primary Showcase) ── */}
      <section className="py-24 bg-charcoal/20 relative border-b border-glass-border/30">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Premium Television Productions</span>
              <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl font-bold mt-3">
                Cinematic <span className="text-gold-gradient">Broadcasts</span>
              </h2>
            </div>
            <p className="text-mist text-xs sm:text-sm max-w-md font-light leading-relaxed">
              Click a showcase broadcast to watch the official segment aired across leading TV channels, featuring organizational profiles and interviews.
            </p>
          </div>

          {/* Large Cinematic Carousel */}
          <ContentCarousel itemWidth={430}>
            {featuredBroadcasts.map((vid) => (
              <a
                href={vid.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                key={vid.id}
                className="group relative block bg-obsidian rounded-2xl overflow-hidden border border-glass-border hover:border-gold/30 hover:shadow-[0_0_40px_rgba(201,168,76,0.1)] transition-all duration-500 aspect-[16/10] flex flex-col justify-end"
              >
                {/* Simulated Thumbnail Frame using Premium Image Aspect Fill */}
                <div className="absolute inset-0 z-0">
                  <Image
                    src={vid.thumbnail}
                    alt={vid.org}
                    fill
                    className="object-cover group-hover:scale-[1.04] transition-transform duration-700 brightness-[0.45] group-hover:brightness-[0.35]"
                    sizes="430px"
                  />
                </div>

                {/* Shimmer / Scanline Glass Effect */}
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/40 to-transparent z-10" />
                <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[size:100%_4px,6px_100%] pointer-events-none z-10 opacity-20" />

                {/* Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center z-20">
                  <motion.div
                    whileHover={{ scale: 1.15 }}
                    className="w-14 h-14 rounded-full bg-gold-gradient flex items-center justify-center shadow-[0_0_30px_rgba(201,168,76,0.4)] transition-all duration-300"
                  >
                    <Play className="w-6 h-6 text-obsidian fill-obsidian ml-1" />
                  </motion.div>
                </div>

                {/* Meta details Overlay */}
                <div className="relative z-20 p-6 sm:p-8">
                  <div className="flex items-center gap-2.5 mb-3">
                    <span className="inline-flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-gold/15 border border-gold/35 text-gold backdrop-blur-md">
                      {getIndustryIcon(vid.industry)}
                      {vid.industry}
                    </span>
                    <span className="text-[10px] text-gold/90 font-extrabold uppercase tracking-widest flex items-center gap-1 bg-obsidian/75 px-2 py-0.5 rounded border border-glass-border/40">
                      <Tv className="w-3 h-3 text-gold" /> {vid.network}
                    </span>
                  </div>
                  
                  <h4 className="text-lg font-bold text-signal-white group-hover:text-gold transition-colors duration-300 line-clamp-1 font-[family-name:var(--font-playfair)]">
                    {vid.org}
                  </h4>
                  <p className="text-xs text-mist/80 mt-1 line-clamp-1">
                    {vid.title}
                  </p>
                </div>
              </a>
            ))}
          </ContentCarousel>
        </div>
      </section>

      {/* ── SECTION 3 — FEATURED ORGANIZATIONS (Credibility & Testimonial) ── */}
      <section className="py-24 bg-obsidian relative border-b border-glass-border/30">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Social Proof & Impact</span>
            <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl font-bold text-signal-white mt-3">
              Voices of <span className="text-gold-gradient">Growth</span>
            </h2>
            <p className="text-mist text-xs sm:text-sm mt-3 leading-relaxed font-light">
              See how prominent medical centers, universities, and industrial houses achieved massive public visibility.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {featuredOrganizations.map((org, index) => (
              <div
                key={index}
                className="group relative bg-charcoal/40 backdrop-blur-md border border-glass-border rounded-2xl overflow-hidden p-6 sm:p-8 hover:border-gold/30 hover:shadow-[0_0_30px_rgba(201,168,76,0.06)] transition-all duration-400 flex flex-col sm:flex-row gap-6 items-center"
              >
                <div className="sweep-effect" />

                {/* Organization Photo Frame */}
                <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden flex-shrink-0 border border-glass-border/80">
                  <Image
                    src={org.image}
                    alt={org.org}
                    fill
                    className="object-cover brightness-[0.7] group-hover:brightness-90 transition-all duration-500"
                    sizes="112px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                </div>

                {/* Content */}
                <div className="flex-grow text-center sm:text-left">
                  <div className="flex items-center justify-center sm:justify-start gap-2 mb-2 flex-wrap">
                    <span className="text-[10px] text-gold font-bold uppercase tracking-wider">
                      {org.org}
                    </span>
                    <span className="text-mist/40 text-[9px]">•</span>
                    <span className="text-[9px] text-mist/80 uppercase tracking-widest font-semibold">
                      {org.industry}
                    </span>
                    <span className="text-mist/40 text-[9px]">•</span>
                    <span className="text-[9px] text-gold/80 font-bold uppercase tracking-widest">
                      {org.network}
                    </span>
                  </div>

                  <Quote className="w-5 h-5 text-gold/20 mb-2 mx-auto sm:mx-0" />
                  <p className="text-[13px] text-mist leading-relaxed italic font-light">
                    &ldquo;{org.quote}&rdquo;
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 4 — WALL OF RECOGNITION (Awards, Milestones & Gallery) ── */}
      <section className="py-24 bg-charcoal/15 relative">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-20">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Honors & Milestones</span>
            <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl font-bold text-signal-white mt-3">
              Wall of <span className="text-gold-gradient">Recognition</span>
            </h2>
            <p className="text-mist text-xs sm:text-sm mt-3 leading-relaxed font-light">
              A comprehensive chronicle of our honors, satellite partnerships, and public felicitations across Tamil Nadu.
            </p>
          </div>

          {/* Company Milestone Timeline */}
          <div className="relative mb-24 max-w-4xl mx-auto">
            {/* Center connector line */}
            <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-gold/50 via-gold/15 to-transparent hidden md:block" />

            <div className="space-y-12 md:space-y-16">
              {milestones.map((ms, index) => {
                const isEven = index % 2 === 0;
                return (
                  <div
                    key={index}
                    className={`flex flex-col md:flex-row items-center gap-6 md:gap-12 relative ${
                      isEven ? "md:flex-row-reverse" : ""
                    }`}
                  >
                    {/* Glowing Node Marker */}
                    <div className="absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-obsidian border-2 border-gold flex items-center justify-center shadow-[0_0_15px_rgba(201,168,76,0.6)] z-10 hidden md:flex">
                      <div className="w-1.5 h-1.5 rounded-full bg-gold" />
                    </div>

                    {/* Left/Right Container */}
                    <div className="w-full md:w-1/2 flex justify-center md:justify-end px-4">
                      <div className={`w-full max-w-md bg-charcoal/40 backdrop-blur-md border border-glass-border/80 p-6 rounded-2xl hover:border-gold/25 transition-all text-center md:text-right ${
                        isEven ? "md:text-left" : ""
                      }`}>
                        <span className="text-xl sm:text-2xl font-black text-gold-gradient font-[family-name:var(--font-playfair)]">
                          {ms.year}
                        </span>
                        <h4 className="text-sm sm:text-base font-bold text-signal-white mt-1.5 mb-2">
                          {ms.title}
                        </h4>
                        <p className="text-xs text-mist leading-relaxed font-light">
                          {ms.description}
                        </p>
                      </div>
                    </div>

                    {/* Spacer for other side */}
                    <div className="hidden md:block w-1/2" />
                  </div>
                );
              })}
            </div>
          </div>

          {/* Premium Masonry Gallery (Placeholders) */}
          <h3 className="text-center text-xs font-semibold uppercase tracking-[0.25em] text-gold mb-10">
            ★ Visual Archive & Ceremonies
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {recognitionGallery.map((ev) => (
              <div
                key={ev.id}
                onClick={() => setActiveItem(ev)}
                className={`group relative cursor-pointer overflow-hidden rounded-2xl border border-glass-border/90 bg-obsidian/45 flex flex-col justify-end p-6 hover:-translate-y-1 hover:border-gold/30 hover:shadow-[0_10px_30px_rgba(201,168,76,0.08)] transition-all duration-300 ${ev.aspect}`}
              >
                {/* Overlay Shimmer Grid */}
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/60 to-charcoal/20 z-10" />
                
                {/* Dynamic abstract visual placeholder representation */}
                <div className="absolute inset-0 flex items-center justify-center bg-charcoal/20 z-0">
                  <div className="w-16 h-16 rounded-full bg-gold/[0.03] border border-gold/10 flex items-center justify-center text-gold/30 group-hover:scale-110 group-hover:text-gold/50 transition-all duration-500">
                    <Sparkles className="w-6 h-6" />
                  </div>
                </div>

                <div className="relative z-20">
                  <span className="text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-gold/15 border border-gold/30 text-gold mb-2 inline-block">
                    {ev.category}
                  </span>
                  
                  <h4 className="text-sm sm:text-base font-bold text-signal-white group-hover:text-gold transition-colors duration-300">
                    {ev.title}
                  </h4>
                  
                  <p className="text-[11px] text-mist/75 mt-1.5 leading-relaxed line-clamp-2">
                    {ev.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ── SECTION 5 — FINAL CTA ── */}
      <section className="py-24 relative overflow-hidden bg-gradient-to-t from-charcoal/30 to-obsidian border-t border-glass-border/30">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-[radial-gradient(ellipse_at_bottom,rgba(201,168,76,0.045)_0%,transparent_70%)] pointer-events-none" />

        <div className="max-w-[1280px] mx-auto px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto flex flex-col items-center"
          >
            <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-signal-white">
              Ready To Be Seen <span className="text-gold-gradient">Across Tamil Nadu?</span>
            </h2>
            
            <p className="text-mist text-sm sm:text-base max-w-lg mb-8 leading-relaxed font-light">
              Join thousands of organizations that have partnered with SS Info TVe to gain visibility, credibility, and statewide audience reach through premium TV features.
            </p>

            <Link
              href="/contact"
              className="group inline-flex items-center justify-center gap-2.5 px-10 py-4 bg-gold-gradient text-obsidian text-[13px] font-bold uppercase tracking-widest rounded-xl hover:shadow-xl hover:shadow-gold/20 hover:scale-[1.02] transition-all duration-300"
            >
              Get Featured <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Fullscreen Visual Archive Viewer Modal */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-obsidian/95 backdrop-blur-md flex items-center justify-center p-6"
          >
            {/* Modal backdrop closer click handler */}
            <div className="absolute inset-0 cursor-zoom-out" onClick={() => setActiveItem(null)} />
            
            <button
              onClick={() => setActiveItem(null)}
              className="absolute top-6 right-6 w-12 h-12 rounded-full bg-charcoal/80 border border-gold/25 flex items-center justify-center text-gold hover:bg-gold/10 hover:border-gold hover:scale-105 transition-all z-10"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
            
            <motion.div
              initial={{ scale: 0.94, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.94, y: 15 }}
              className="max-w-xl w-full bg-charcoal border border-glass-border p-8 rounded-3xl text-center flex flex-col items-center z-10 relative shadow-2xl"
            >
              <div className="w-14 h-14 rounded-full bg-gold/[0.05] border border-gold/15 flex items-center justify-center text-gold mb-6">
                <Sparkles className="w-6 h-6" />
              </div>
              
              <span className="text-[10px] font-bold uppercase tracking-widest text-gold bg-gold/10 px-3 py-1 rounded-full border border-gold/20 mb-3">
                {activeItem.category}
              </span>
              
              <h3 className="font-[family-name:var(--font-playfair)] text-xl sm:text-2xl font-bold text-signal-white mb-4">
                {activeItem.title}
              </h3>
              
              <p className="text-mist text-sm leading-relaxed max-w-md mb-8 font-light">
                {activeItem.description}
              </p>
              
              <button
                onClick={() => setActiveItem(null)}
                className="px-8 py-3 bg-gold-gradient text-obsidian text-xs font-bold uppercase tracking-wider rounded-xl hover:shadow-lg hover:shadow-gold/20 transition-all duration-300"
              >
                Close Archive View
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      
    </div>
  );
}
