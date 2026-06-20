"use client";

import { useState, useEffect, useRef } from "react";
import { Play, X, Tv, ArrowRight, Quote, Heart, GraduationCap, Factory, Building2, Trophy, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import ContentCarousel from "@/components/shared/ContentCarousel";

/* ═══════════════════════════════════════════
   PREMIUM DATA DEFINITIONS
   ═══════════════════════════════════════════ */

// Easily replaceable image mapping system for Wall of Fame
const wallOfFameImages = [
  { image: "/assets/gallery-event.png", title: "Media Excellence Awards" },
  { image: "/assets/gallery-broadcast.png", title: "Chief Guest Interaction Spotlights" },
  { image: "/assets/gallery-interview.png", title: "State Broadcast Summit Panels" },
  { image: "/assets/gallery-production.png", title: "Television Partner Felicitations" },
  { image: "/assets/gallery-campus.png", title: "Regional Educational Features" },
  { image: "/assets/gallery-hospital.png", title: "Apollo Healthcare Launch Segments" },
  { image: "/assets/gallery-event.png", title: "Corporate Media Achievement Events" },
  { image: "/assets/gallery-broadcast.png", title: "Leading Brand Spotlight Broadcasts" },
  { image: "/assets/gallery-interview.png", title: "Distinguished VIP Visits" },
  { image: "/assets/gallery-production.png", title: "SS Info TVe Production Launches" }
];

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

/* ═══════════════════════════════════════════
   MAIN COMPONENT
   ═══════════════════════════════════════════ */

export default function FeaturedPage() {
  const [centerIndex, setCenterIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const autoplayRef = useRef<NodeJS.Timeout | null>(null);

  // Handle mobile check
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 640);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Autoplay Logic
  useEffect(() => {
    if (lightboxOpen) return;
    
    autoplayRef.current = setInterval(() => {
      setCenterIndex((prev) => (prev + 1) % wallOfFameImages.length);
    }, 4000);

    return () => {
      if (autoplayRef.current) clearInterval(autoplayRef.current);
    };
  }, [lightboxOpen]);

  // Keyboard navigation for Lightbox
  useEffect(() => {
    if (!lightboxOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxOpen, centerIndex]);

  const handleNext = () => {
    setCenterIndex((prev) => (prev + 1) % wallOfFameImages.length);
  };

  const handlePrev = () => {
    setCenterIndex((prev) => (prev - 1 + wallOfFameImages.length) % wallOfFameImages.length);
  };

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

  // 3D Carousel Offset Math
  const getOffset = (idx: number) => {
    let offset = idx - centerIndex;
    const len = wallOfFameImages.length;
    if (offset > len / 2) offset -= len;
    if (offset < -len / 2) offset += len;
    return offset;
  };

  const getVariants = (offset: number) => {
    const xTranslation = isMobile ? 35 : 55; // Percentage offset
    
    switch (offset) {
      case 0:
        return { 
          x: "0%", 
          scale: 1, 
          zIndex: 30, 
          opacity: 1, 
          rotateY: 0, 
          pointerEvents: "auto" as const 
        };
      case -1:
        return { 
          x: `-${xTranslation}%`, 
          scale: 0.8, 
          zIndex: 20, 
          opacity: 0.5, 
          rotateY: 25, 
          pointerEvents: "auto" as const 
        };
      case 1:
        return { 
          x: `${xTranslation}%`, 
          scale: 0.8, 
          zIndex: 20, 
          opacity: 0.5, 
          rotateY: -25, 
          pointerEvents: "auto" as const 
        };
      case -2:
        return { 
          x: `-${xTranslation * 1.7}%`, 
          scale: 0.6, 
          zIndex: 10, 
          opacity: 0.2, 
          rotateY: 45, 
          pointerEvents: "auto" as const 
        };
      case 2:
        return { 
          x: `${xTranslation * 1.7}%`, 
          scale: 0.6, 
          zIndex: 10, 
          opacity: 0.2, 
          rotateY: -45, 
          pointerEvents: "auto" as const 
        };
      default:
        return { 
          x: "0%", 
          scale: 0.4, 
          zIndex: 0, 
          opacity: 0, 
          rotateY: 0, 
          pointerEvents: "none" as const 
        };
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

      {/* ── SECTION 4 — WALL OF FAME (3D Image Carousel & Lightbox) ── */}
      <section className="py-24 bg-charcoal/15 relative border-b border-glass-border/30">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8 relative">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Visual Credibility</span>
            <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl font-bold text-signal-white mt-3">
              Wall of <span className="text-gold-gradient">Fame</span>
            </h2>
            <p className="text-mist text-xs sm:text-sm mt-3 leading-relaxed font-light">
              Explore key moments, stage appearances, and network recognitions demonstrating our media presence. Click any active card to view fullscreen.
            </p>
          </div>

          {/* 3D Carousel Container */}
          <div 
            className="relative h-[250px] sm:h-[400px] flex items-center justify-center overflow-visible mb-10 w-full"
            style={{ perspective: 1200, transformStyle: "preserve-3d" }}
          >
            {wallOfFameImages.map((item, idx) => {
              const offset = getOffset(idx);
              const isCenter = offset === 0;

              return (
                <motion.div
                  key={idx}
                  style={{ transformStyle: "preserve-3d" }}
                  animate={getVariants(offset)}
                  transition={{ type: "spring", stiffness: 220, damping: 26 }}
                  onClick={() => {
                    if (isCenter) {
                      setLightboxOpen(true);
                    } else {
                      setCenterIndex(idx);
                    }
                  }}
                  className={`absolute w-[240px] sm:w-[450px] aspect-[4/3] rounded-2xl overflow-hidden border border-glass-border bg-obsidian cursor-pointer shadow-2xl transition-shadow duration-300 ${
                    isCenter ? "shadow-gold/15 hover:shadow-gold/25" : "shadow-black/60 pointer-events-auto"
                  }`}
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 240px, 450px"
                  />
                  {/* Subtle Dark Vignette & Gold Title Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-6" />
                  
                  {isCenter && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="absolute bottom-4 left-6 right-6 text-center z-10 pointer-events-none"
                    >
                      <h4 className="font-[family-name:var(--font-playfair)] text-sm sm:text-base font-bold text-signal-white">
                        {item.title}
                      </h4>
                    </motion.div>
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* Carousel Controls & Indicators */}
          <div className="flex flex-col items-center gap-6 mt-12 relative z-20">
            {/* Arrows */}
            <div className="flex items-center gap-4">
              <button
                onClick={handlePrev}
                className="w-10 h-10 rounded-full bg-obsidian border border-glass-border flex items-center justify-center text-gold hover:text-signal-white hover:border-gold/50 transition-all duration-300 cursor-pointer shadow-lg hover:shadow-gold/15"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={handleNext}
                className="w-10 h-10 rounded-full bg-obsidian border border-glass-border flex items-center justify-center text-gold hover:text-signal-white hover:border-gold/50 transition-all duration-300 cursor-pointer shadow-lg hover:shadow-gold/15"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Indicators */}
            <div className="flex items-center gap-1.5">
              {wallOfFameImages.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCenterIndex(idx)}
                  className={`h-1.5 rounded-full transition-all duration-350 cursor-pointer ${
                    centerIndex === idx ? "w-6 bg-gold" : "w-1.5 bg-glass-border hover:bg-gold/40"
                  }`}
                />
              ))}
            </div>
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
              Join 3,500+ organizations that have partnered with SS Info TVe to gain visibility, credibility, and statewide audience reach through premium TV features.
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

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-6"
          >
            {/* Modal backdrop closer click handler */}
            <div className="absolute inset-0 cursor-zoom-out" onClick={() => setLightboxOpen(false)} />
            
            <button
              onClick={() => setLightboxOpen(false)}
              className="absolute top-6 right-6 w-12 h-12 rounded-full bg-charcoal/80 border border-gold/25 flex items-center justify-center text-gold hover:bg-gold/10 hover:border-gold hover:scale-105 transition-all z-10 cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
            
            <motion.div
              initial={{ scale: 0.94, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.94, y: 15 }}
              className="relative max-w-4xl w-full aspect-[4/3] bg-charcoal border border-glass-border rounded-3xl overflow-hidden z-10 shadow-2xl flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={wallOfFameImages[centerIndex].image}
                alt={wallOfFameImages[centerIndex].title}
                fill
                className="object-contain"
                priority
                sizes="(max-width: 1024px) 100vw, 900px"
              />

              {/* Lightbox Controls overlay */}
              <button
                onClick={handlePrev}
                className="absolute left-6 w-12 h-12 rounded-full bg-black/60 border border-glass-border flex items-center justify-center text-signal-white hover:text-gold hover:bg-black/90 hover:border-gold/30 hover:scale-105 transition-all duration-200 z-20 cursor-pointer"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <button
                onClick={handleNext}
                className="absolute right-6 w-12 h-12 rounded-full bg-black/60 border border-glass-border flex items-center justify-center text-signal-white hover:text-gold hover:bg-black/90 hover:border-gold/30 hover:scale-105 transition-all duration-200 z-20 cursor-pointer"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              {/* Bottom label */}
              <div className="absolute bottom-6 left-6 right-6 text-center z-20 bg-black/50 backdrop-blur-sm p-4 rounded-xl max-w-md mx-auto border border-glass-border/30">
                <h4 className="font-[family-name:var(--font-playfair)] text-sm sm:text-base font-bold text-signal-white">
                  {wallOfFameImages[centerIndex].title}
                </h4>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      
    </div>
  );
}
