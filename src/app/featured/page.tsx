"use client";

import { useState, useEffect, useRef } from "react";
import { Play, X, Tv, ArrowRight, Heart, GraduationCap, Factory, Building2, Trophy, ChevronLeft, ChevronRight, Leaf, Sparkles, Utensils, Rocket } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { industries, getVideosByIndustry } from "@/lib/data";
import ContentCarousel from "@/components/shared/ContentCarousel";

/* ═══════════════════════════════════════════
   PREMIUM DATA DEFINITIONS
   ═══════════════════════════════════════════ */

// Easily replaceable image mapping system for Wall of Fame
const wallOfFameImages = [
  { image: "/assets/fame-1.jpg" },
  { image: "/assets/fame-2.jpg" },
  { image: "/assets/fame-3.jpg" },
  { image: "/assets/fame-4.jpg" },
  { image: "/assets/fame-5.jpg" },
  { image: "/assets/fame-6.jpg" },
  { image: "/assets/fame-7.jpg" },
  { image: "/assets/fame-8.jpg" },
  { image: "/assets/fame-9.jpg" },
  { image: "/assets/fame-10.jpg" },
  { image: "/assets/fame-11.jpg" },
  { image: "/assets/fame-12.jpg" },
  { image: "/assets/fame-13.jpg" },
  { image: "/assets/fame-14.png" },
  { image: "/assets/fame-15.png" }
];

// Helper to extract YouTube video ID
function getYouTubeId(url: string): string | null {
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
  const match = url.match(regExp);
  return match && match[2].length === 11 ? match[2] : null;
}

// ── Cinematic Broadcast Card (one flagship video per industry, no Featured Video badge) ──
function CinematicBroadcastCard({ vid, industryName, getIndustryIcon }: { vid: any; industryName: string; getIndustryIcon: (ind: string) => React.ReactNode }) {
  const videoId = getYouTubeId(vid.youtubeUrl);
  const fallbackTitle = vid.title;
  const fallbackThumbnail = videoId
    ? `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`
    : vid.thumbnail;

  const [title, setTitle] = useState(fallbackTitle);
  const [thumbnail, setThumbnail] = useState(fallbackThumbnail);
  const [channelName, setChannelName] = useState(vid.network || "SS Info TVe");

  useEffect(() => {
    if (!videoId) return;
    const fetchMetadata = async () => {
      try {
        const response = await fetch(
          `https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${videoId}&format=json`
        );
        if (response.ok) {
          const data = await response.json();
          if (data.title) setTitle(data.title);
          if (data.thumbnail_url) setThumbnail(data.thumbnail_url);
          if (data.author_name) setChannelName(data.author_name);
        }
      } catch (err) {
        console.error("Error fetching oEmbed metadata:", err);
      }
    };
    fetchMetadata();
  }, [videoId]);

  return (
    <a
      href={vid.youtubeUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={title}
      className="group relative flex flex-col justify-between rounded-2xl overflow-hidden bg-charcoal/60 border border-glass-border hover:border-gold/45 hover:shadow-[0_15px_35px_-12px_rgba(201,168,76,0.15)] transition-all duration-400 w-full h-full"
    >
      {/* Thumbnail */}
      <div className="relative aspect-video w-full overflow-hidden bg-obsidian">
        {thumbnail ? (
          <img
            src={thumbnail}
            alt={title}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-700"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Tv className="w-12 h-12 text-gold/30 group-hover:scale-110 transition-transform duration-500" />
          </div>
        )}

        {/* Vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-transparent" />

        {/* Play Button Overlay */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="w-12 h-12 rounded-full bg-gold/90 flex items-center justify-center shadow-xl shadow-gold/30 group-hover:scale-110 transition-all duration-300">
            <Play className="w-5 h-5 text-obsidian fill-obsidian ml-0.5" />
          </div>
        </div>

        {/* Duration Badge */}
        {vid.duration && (
          <span className="absolute bottom-3 right-3 px-2 py-0.5 text-[9px] font-extrabold bg-obsidian/95 border border-glass-border/40 text-signal-white rounded backdrop-blur-sm tracking-wider">
            {vid.duration}
          </span>
        )}
      </div>

      {/* Card Content */}
      <div className="p-5 flex-grow flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="inline-flex items-center gap-1.5 text-[9px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded bg-gold/10 border border-gold/25 text-gold">
              {getIndustryIcon(industryName)}
              {industryName}
            </span>
            <span className="text-[9.5px] text-mist/60 font-semibold">•</span>
            <span className="text-[9.5px] text-mist/60 font-bold uppercase tracking-wider">
              {channelName}
            </span>
          </div>

          <h4 className="text-sm font-bold text-signal-white leading-snug group-hover:text-gold transition-colors duration-300 line-clamp-2">
            {title}
          </h4>
        </div>

        <p className="text-[11.5px] text-mist mt-3 font-light border-t border-glass-border/20 pt-3">
          {vid.org}
        </p>
      </div>
    </a>
  );
}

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
        return <Heart className="w-3.5 h-3.5 text-rose-400" />;
      case "education":
        return <GraduationCap className="w-3.5 h-3.5 text-sky-400" />;
      case "industry":
        return <Factory className="w-3.5 h-3.5 text-amber-400" />;
      case "real estate":
        return <Building2 className="w-3.5 h-3.5 text-emerald-400" />;
      case "agriculture":
        return <Leaf className="w-3.5 h-3.5 text-lime-400" />;
      case "beauty":
        return <Sparkles className="w-3.5 h-3.5 text-pink-400" />;
      case "hospitality":
        return <Utensils className="w-3.5 h-3.5 text-rose-400" />;
      case "startups & entrepreneurs":
      case "startups-entrepreneurs":
      case "startups":
        return <Rocket className="w-3.5 h-3.5 text-cyan-400" />;
      default:
        return <Trophy className="w-3.5 h-3.5 text-gold" />;
    }
  };

  // Extract one representative video from each of the 8 industries
  const cinematicBroadcasts = industries.map((ind) => {
    const related = getVideosByIndustry(ind.name);
    if (related.length > 0) {
      return {
        video: related[0],
        industryName: ind.name,
        industrySlug: ind.slug
      };
    }
    return null;
  }).filter((item): item is { video: any; industryName: string; industrySlug: string } => item !== null);

  // Add MeVqUz4ZcVA as an extra featured broadcast in the Cinematic Broadcasts carousel
  const startupsVideos = getVideosByIndustry("Startups & Entrepreneurs");
  const extraVideo = startupsVideos.find(v => v.youtubeUrl.includes("MeVqUz4ZcVA"));
  if (extraVideo && !cinematicBroadcasts.some(item => item.video.id === extraVideo.id)) {
    cinematicBroadcasts.push({
      video: extraVideo,
      industryName: "Startups & Entrepreneurs",
      industrySlug: "startups-entrepreneurs"
    });
  }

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
          filter: "brightness(1) blur(0px)",
        };
      case 1:
        return { 
          x: `${xTranslation}%`, 
          scale: 0.8, 
          zIndex: 20, 
          opacity: 0.6, 
          rotateY: -35,
          filter: "brightness(0.5) blur(1.5px)",
        };
      case -1:
        return { 
          x: `-${xTranslation}%`, 
          scale: 0.8, 
          zIndex: 20, 
          opacity: 0.6, 
          rotateY: 35,
          filter: "brightness(0.5) blur(1.5px)",
        };
      case 2:
        return { 
          x: `${xTranslation * 1.6}%`, 
          scale: 0.65, 
          zIndex: 10, 
          opacity: 0.3, 
          rotateY: -50,
          filter: "brightness(0.3) blur(3px)",
        };
      case -2:
        return { 
          x: `-${xTranslation * 1.6}%`, 
          scale: 0.65, 
          zIndex: 10, 
          opacity: 0.3, 
          rotateY: 50,
          filter: "brightness(0.3) blur(3px)",
        };
      default:
        return { 
          x: offset > 0 ? "150%" : "-150%", 
          scale: 0.5, 
          zIndex: 1, 
          opacity: 0,
          rotateY: offset > 0 ? -60 : 60,
          filter: "brightness(0) blur(5px)",
        };
    }
  };

  return (
    <div className="bg-obsidian min-h-screen text-signal-white overflow-hidden">
      
      {/* ── SECTION 1 — HERO SECTION (Page Title and Breadcrumbs) ── */}
      <section className="relative pt-40 pb-20 lg:pt-48 lg:pb-24 bg-obsidian overflow-hidden border-b border-glass-border/30">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[radial-gradient(ellipse_at_top,rgba(201,168,76,0.08)_0%,transparent_70%)] pointer-events-none" />
          <Image
            src="/assets/awards-bg.png"
            alt="Awards Spotlight visual backdrop"
            fill
            priority
            className="object-cover opacity-[0.07] select-none pointer-events-none mix-blend-screen"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-black/85 to-black/90 pointer-events-none" />
        </div>

        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
          <span className="text-[12vw] font-extrabold uppercase tracking-[0.12em] text-signal-white/[0.015] whitespace-nowrap font-[family-name:var(--font-playfair)]">
            PORTFOLIO
          </span>
        </div>

        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 text-center relative z-10">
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

      {/* ── SECTION 2 — CINEMATIC BROADCASTS (Horizontal Carousel) ── */}
      <section className="py-20 sm:py-24 bg-charcoal/20 relative border-b border-glass-border/30">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Representative Broadcasts</span>
              <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl font-bold mt-3">
                Cinematic <span className="text-gold-gradient">Broadcasts</span>
              </h2>
            </div>
            <p className="text-mist text-xs sm:text-sm max-w-md font-light leading-relaxed">
              Scroll through representative media features from each sector we promote, demonstrating the breadth and quality of our television production work.
            </p>
          </div>

          <ContentCarousel itemWidth={380}>
            {cinematicBroadcasts.map(({ video, industryName }) => (
              <CinematicBroadcastCard
                key={video.id}
                vid={video}
                industryName={industryName}
                getIndustryIcon={getIndustryIcon}
              />
            ))}
          </ContentCarousel>
        </div>
      </section>

      {/* ── SECTION 3 — WALL OF FAME (3D Image Carousel & Lightbox) ── */}
      <section className="py-20 sm:py-24 bg-charcoal/15 relative border-b border-glass-border/30">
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
                    alt="Wall of Fame Image"
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 240px, 450px"
                  />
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

      {/* ── SECTION 4 — GET FEATURED CTA ── */}
      <section className="py-20 sm:py-24 relative overflow-hidden bg-gradient-to-t from-charcoal/30 to-obsidian border-t border-glass-border/30">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-[radial-gradient(ellipse_at_bottom,rgba(201,168,76,0.045)_0%,transparent_75%)] pointer-events-none" />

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
                alt="Wall of Fame Fullscreen Image"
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
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      
    </div>
  );
}
