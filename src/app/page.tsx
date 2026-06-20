"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import IntroReveal from "@/components/IntroReveal";
import Hero from "@/components/Hero";
import ImpactStats from "@/components/ImpactStats";
import GetFeaturedCTA from "@/components/GetFeaturedCTA";
import SectionPreview from "@/components/shared/SectionPreview";
import ContentCarousel from "@/components/shared/ContentCarousel";
import Link from "next/link";
import Image from "next/image";
import * as Icons from "lucide-react";
import { Play, ArrowRight } from "lucide-react";

// Import data from centralized store
import { industries, networks, stories, videos } from "@/lib/data";

export default function Home() {
  const [startTransition, setStartTransition] = useState(false);
  const [introCompleted, setIntroCompleted] = useState(false);

  useEffect(() => {
    // Check if intro has already been played in this session to skip wait if navigating back
    const completed = sessionStorage.getItem("intro_started") === "true";
    if (completed) {
      setStartTransition(true);
      setIntroCompleted(true);
    }
  }, []);

  return (
    <>
      {/* Cinematic Intro Reveal Overlay */}
      {!introCompleted && (
        <IntroReveal
          startTransition={startTransition}
          onStartTransition={() => setStartTransition(true)}
          onComplete={() => setIntroCompleted(true)}
        />
      )}

      {/* Main Page Layout */}
      <div
        className="relative min-h-screen bg-obsidian text-signal-white"
        style={{ pointerEvents: startTransition ? "auto" : "none" }}
      >
        <main>
          {/* 1. Hero */}
          <Hero startTransition={startTransition} />

          {/* 2. Industries Gateway */}
          <SectionPreview
            label="Industries We Serve"
            title="Television Visibility Across"
            highlight="Every Sector"
            description="From healthcare and education to manufacturing and hospitality, explore how we help organizations across Tamil Nadu gain statewide television recognition."
            viewAllHref="/industries"
            viewAllLabel="All Industries"
            className="bg-charcoal"
          >
            <ContentCarousel itemWidth={300}>
              {industries.map((ind) => {
                const IconComponent = (Icons as any)[ind.icon] || Icons.HelpCircle;
                return (
                  <Link
                    href={`/industries/${ind.slug}`}
                    key={ind.slug}
                    className="group relative block bg-obsidian/50 backdrop-blur-md rounded-2xl border border-glass-border p-6 hover:border-gold/30 hover:shadow-[0_0_30px_rgba(201,168,76,0.08)] transition-all duration-400 overflow-hidden h-60"
                  >
                    <div className="sweep-effect" />
                    <div className="w-12 h-12 rounded-xl bg-gold/[0.07] border border-gold/20 flex items-center justify-center mb-6 group-hover:bg-gold/15 group-hover:border-gold/40 transition-all duration-300">
                      <IconComponent className="w-6 h-6 text-gold" />
                    </div>
                    <h3 className="text-base font-bold text-signal-white group-hover:text-gold transition-colors duration-300">
                      {ind.name}
                    </h3>
                    <p className="text-[13px] text-mist mt-2.5 leading-relaxed line-clamp-3">
                      {ind.description}
                    </p>
                    <div className="absolute bottom-6 left-6 flex items-center gap-1.5 text-xs font-bold text-gold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      Explore Page <ArrowRight className="w-3 h-3" />
                    </div>
                  </Link>
                );
              })}
            </ContentCarousel>
          </SectionPreview>

          {/* 3. Networks Gateway */}
          <SectionPreview
            label="Our Broadcast Network"
            title="Trusted By Tamil Nadu's"
            highlight="Leading TV Channels"
            description="For over two decades, we have partnered with the state's premier television networks to deliver maximum reach and brand recall."
            viewAllHref="/networks"
            viewAllLabel="All Networks"
            className="bg-obsidian"
          >
            <ContentCarousel itemWidth={260}>
              {networks.map((net) => {
                return (
                  <Link
                    href="/networks"
                    key={net.slug}
                    className="group relative block bg-charcoal/50 backdrop-blur-md rounded-2xl border border-glass-border p-8 flex flex-col items-center justify-center text-center hover:border-gold/30 hover:shadow-[0_0_30px_rgba(201,168,76,0.08)] transition-all duration-400 aspect-square"
                  >
                    <div className="sweep-effect" />
                    <div className="w-16 h-16 rounded-full bg-gold/[0.05] border border-gold/10 flex items-center justify-center text-gold group-hover:scale-110 transition-transform duration-300">
                      <Icons.Tv className="w-8 h-8" />
                    </div>
                    <h3 className="text-sm font-bold text-signal-white group-hover:text-gold transition-colors duration-300 mt-4 tracking-wider uppercase">
                      {net.name}
                    </h3>
                    <p className="text-[11px] text-mist mt-1">
                      {net.audienceReach}
                    </p>
                  </Link>
                );
              })}
            </ContentCarousel>
          </SectionPreview>

          {/* 4. Impact Statistics */}
          <ImpactStats />

          {/* 5. Featured Broadcasts Gateway */}
          <SectionPreview
            label="Featured Broadcasts"
            title="Featured"
            highlight="On TV"
            description="Explore real broadcasts, organizational spotlights, and premium media features aired across leading TV networks in Tamil Nadu."
            viewAllHref="/featured"
            viewAllLabel="Featured Showcase"
            className="bg-charcoal"
          >
            <ContentCarousel itemWidth={360}>
              {videos.slice(0, 6).map((vid) => {
                return (
                  <a
                    href={vid.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    key={vid.id}
                    className="group relative block rounded-2xl overflow-hidden cursor-pointer bg-obsidian border border-glass-border"
                  >
                    <div className="relative aspect-video overflow-hidden">
                      <div className="absolute inset-0 bg-gold/[0.02] mix-blend-overlay z-10" />
                      <div className="w-full h-full bg-charcoal relative flex items-center justify-center">
                        <Icons.Video className="w-12 h-12 text-gold/30 group-hover:scale-110 transition-transform duration-500" />
                        <div className="absolute bottom-2 right-2 bg-obsidian/80 px-2 py-0.5 rounded text-[10px] text-gold font-bold">
                          {vid.year}
                        </div>
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/45 to-transparent opacity-80" />
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
                        <div className="w-12 h-12 rounded-full bg-gold/90 flex items-center justify-center shadow-xl shadow-gold/30 hover:scale-110 transition-transform">
                          <Play className="w-5 h-5 text-obsidian fill-obsidian ml-0.5" />
                        </div>
                      </div>
                    </div>
                    <div className="p-5 relative z-20">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-gold/10 border border-gold/20 text-gold">
                          {vid.industry}
                        </span>
                        <span className="text-[10px] text-mist font-medium">
                          on {vid.network}
                        </span>
                      </div>
                      <h3 className="text-sm font-bold text-signal-white group-hover:text-gold transition-colors duration-300 line-clamp-1">
                        {vid.title}
                      </h3>
                      <p className="text-[11px] text-mist mt-1">
                        {vid.org}
                      </p>
                    </div>
                  </a>
                );
              })}
            </ContentCarousel>
          </SectionPreview>

          {/* 6. Success Stories Gateway */}
          <SectionPreview
            label="Featured"
            title="Voices Of Real"
            highlight="Trust & Growth"
            description="Explore our complete library of detailed case studies, broadcast results, and partner organization experiences."
            viewAllHref="/featured"
            viewAllLabel="View Featured"
            className="bg-obsidian"
          >
            <ContentCarousel itemWidth={380}>
              {stories.map((story) => {
                return (
                  <Link
                    href="/featured"
                    key={story.slug}
                    className="group relative block bg-charcoal/50 backdrop-blur-md rounded-2xl border border-glass-border p-8 hover:border-gold/25 hover:shadow-[0_0_30px_rgba(201,168,76,0.08)] transition-all duration-400 overflow-hidden flex flex-col h-[340px]"
                  >
                    <div className="sweep-effect" />
                    <span className="inline-block text-[9px] font-bold uppercase tracking-widest text-gold bg-gold/10 border border-gold/20 px-3 py-1 rounded-full mb-6 w-fit">
                      {story.industry}
                    </span>
                    <Icons.Quote className="w-8 h-8 text-gold/20 mb-4 flex-shrink-0" />
                    <p className="text-[13px] text-signal-white/90 leading-relaxed italic flex-grow mb-6 line-clamp-4">
                      &ldquo;{story.quote}&rdquo;
                    </p>
                    <div className="border-t border-glass-border pt-4 mt-auto">
                      <p className="text-xs font-bold text-signal-white group-hover:text-gold transition-colors">
                        {story.person}
                      </p>
                      <p className="text-[10px] text-mist mt-0.5">
                        {story.role}, {story.org}
                      </p>
                    </div>
                  </Link>
                );
              })}
            </ContentCarousel>
          </SectionPreview>

          {/* 7. About/Leadership Short Gateway */}
          <section className="relative py-20 bg-charcoal overflow-hidden border-t border-glass-border/20">
            <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-8 h-[1px] bg-gold" />
                    <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
                      About SS Info TVe
                    </span>
                  </div>
                  <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl md:text-5xl font-bold text-signal-white leading-tight mb-6">
                    Two Decades of <br />
                    <span className="text-gold-gradient">Television Excellence</span>
                  </h2>
                  <p className="text-mist text-base leading-relaxed mb-6">
                    Since 2004, SS Info TVe has been Tamil Nadu's leading partner in television media promotion. We help brands, educational institutions, hospitals, and corporate organizations tell their stories to millions of television viewers statewide.
                  </p>
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2 px-8 py-3 bg-gold-gradient text-obsidian font-bold rounded-full hover:shadow-lg hover:shadow-gold/25 transition-all duration-300 text-sm"
                  >
                    Read Our Journey
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
                <div className="flex flex-col gap-6">
                  {/* Portrait Image Area */}
                  <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-glass-border bg-obsidian shadow-2xl shadow-black/40 group">
                    <Image
                      src="/assets/founder-portrait-final.jpg"
                      alt="Gokul B - Founder & Managing Director"
                      fill
                      className="object-cover object-top filter grayscale group-hover:grayscale-0 transition-all duration-700 ease-out scale-100 group-hover:scale-105"
                      sizes="(max-width: 1024px) 100vw, 500px"
                    />
                    {/* Editorial border/vignette overlays */}
                    <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent opacity-80 pointer-events-none" />
                    
                    {/* Magazine Name overlay */}
                    <div className="absolute bottom-4 left-6">
                      <p className="text-2xl font-bold font-[family-name:var(--font-playfair)] text-signal-white tracking-wide">
                        Gokul B
                      </p>
                    </div>
                  </div>

                  {/* Profile Details (Editorial Magazine Style) */}
                  <div className="border-t border-gold/30 pt-5">
                    <p className="text-xs font-mono font-bold text-gold uppercase tracking-[0.25em]">
                      Founder & Managing Director
                    </p>
                    
                    <ul className="mt-4 space-y-2">
                      {[
                        "20+ Years in Television Media Promotion",
                        "3000+ Episodes Produced",
                        "Statewide Television Network Partnerships",
                      ].map((item, index) => (
                        <li key={index} className="flex items-center gap-3 text-xs text-mist leading-relaxed font-semibold">
                          <span className="w-1.5 h-1.5 rounded-full bg-gold flex-shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 8. Get Featured CTA (Inquiry Form) */}
          <GetFeaturedCTA />
        </main>
      </div>
    </>
  );
}
