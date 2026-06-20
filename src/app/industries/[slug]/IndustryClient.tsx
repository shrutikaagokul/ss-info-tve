"use client";

import { useState, useEffect } from "react";
import PageHero from "@/components/shared/PageHero";
import IndustryNav from "@/components/shared/IndustryNav";
import { getVideosByIndustry, Industry } from "@/lib/data";
import Link from "next/link";
import { Play, ArrowRight, CheckCircle2 } from "lucide-react";
import * as Icons from "lucide-react";

// Helper to extract YouTube video ID
function getYouTubeId(url: string): string | null {
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
  const match = url.match(regExp);
  return match && match[2].length === 11 ? match[2] : null;
}

// ── Standard Video Card (no "Featured Video" badge, elevated on hover) ──
function YouTubeVideoCard({ vid, categoryName }: { vid: any; categoryName: string }) {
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
      {/* Thumbnail with zoom on hover */}
      <div className="relative aspect-video w-full overflow-hidden bg-obsidian">
        {thumbnail ? (
          <img
            src={thumbnail}
            alt={title}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Icons.Video className="w-12 h-12 text-gold/30 group-hover:scale-110 transition-transform duration-500" />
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
            <span className="inline-flex items-center text-[9px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded bg-gold/10 border border-gold/25 text-gold">
              {categoryName}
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

export default function IndustryClient({ industry }: { industry: Industry }) {
  const relatedVideos = getVideosByIndustry(industry.name);
  const IconComponent = (Icons as any)[industry.icon] || Icons.HelpCircle;

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Industries", href: "/industries" },
    { label: industry.name, href: `/industries/${industry.slug}` },
  ];

  const backgroundImages: Record<string, string> = {
    healthcare: "/assets/gallery-hospital.png",
    education: "/assets/gallery-campus.png",
    agriculture: "/assets/gallery-production.png",
    industry: "/assets/gallery-production.png",
    "real-estate": "/assets/gallery-event.png",
    beauty: "/assets/gallery-event.png",
    hospitality: "/assets/gallery-broadcast.png",
    "startups-entrepreneurs": "/assets/gallery-interview.png",
  };
  const bgImg = backgroundImages[industry.slug] || "/assets/hero-bg.png";

  const whatWeFeatureMap: Record<string, string[]> = {
    healthcare: ["Hospital Excellence", "Advanced Treatments", "Healthcare Innovations", "Patient Success Stories"],
    education: ["Campus Excellence", "Academic Achievements", "Student Success Stories", "Institutional Innovations"],
    agriculture: ["Rural Success Stories", "Agri Entrepreneurs", "Modern Farming Innovations", "Agribusiness Spotlights"],
    industry: ["Manufacturing Excellence", "Engineering Innovations", "Industrial Growth Stories", "Production Facilities"],
    "real-estate": ["Property Developments", "Interior Design Projects", "Builder Success Stories", "Premium Residential & Commercial Spaces"],
    beauty: ["Beauty Brands", "Salon Success Stories", "Bridal Experts", "Personal Care Innovations"],
    hospitality: ["Hotels & Resorts", "Catering Excellence", "Event Success Stories", "Tourism Highlights"],
    "startups-entrepreneurs": ["Founder Journeys", "Startup Success Stories", "Business Innovations", "Emerging Brands"],
  };

  const features = whatWeFeatureMap[industry.slug] || [
    "Industry Success Stories", "Sector Achievements", "Business Spotlights", "Television Exposure",
  ];

  return (
    <div className="bg-obsidian min-h-screen">
      {/* Hero Section */}
      <PageHero
        label="Sector Visibility"
        title={industry.name}
        highlight="Showcase"
        subtitle="Featured television stories, industry highlights, and success journeys broadcast across Tamil Nadu."
        breadcrumbs={breadcrumbs}
        bgImage={bgImg}
      />

      {/* Industry Navigation Bar */}
      <IndustryNav />

      {/* Featured Broadcasts & Video Showcase */}
      {relatedVideos.length > 0 && (
        <section id="videos-section" className="py-16 sm:py-20 bg-obsidian relative scroll-mt-24">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-8 h-[1px] bg-gold" />
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Television Features</span>
            </div>
            <h3 className="font-[family-name:var(--font-playfair)] text-2xl sm:text-3xl lg:text-4xl font-bold text-signal-white mb-10">
              Featured Broadcasts & <span className="text-gold-gradient">Video Features</span>
            </h3>

            {/* Video Showcase Grid (Uniform cards with equal heights and responsive layouts) */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedVideos.map((vid) => (
                <YouTubeVideoCard key={vid.id} vid={vid} categoryName={industry.name} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* What We Feature */}
      <section className="py-16 sm:py-20 bg-charcoal border-y border-glass-border/30 relative">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="flex items-center justify-center gap-3 mb-2">
              <IconComponent className="w-5 h-5 text-gold" />
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Broadcast Categories</span>
            </div>
            <h3 className="font-[family-name:var(--font-playfair)] text-2xl sm:text-3xl font-bold text-signal-white">
              What We <span className="text-gold-gradient">Feature</span>
            </h3>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {features.map((feature, idx) => (
              <div
                key={idx}
                className="bg-obsidian/50 border border-glass-border p-5 rounded-xl flex items-center gap-3.5 hover:border-gold/30 transition-all duration-300 hover:shadow-[0_0_20px_rgba(201,168,76,0.05)]"
              >
                <div className="w-8 h-8 rounded-lg bg-gold/10 flex items-center justify-center text-gold flex-shrink-0">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <span className="text-xs sm:text-sm font-semibold text-signal-white leading-tight">
                  {feature}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 sm:py-20 bg-gradient-to-r from-gold/10 to-transparent relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(201,168,76,0.02)_0%,transparent_75%)] pointer-events-none" />
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 flex flex-col md:flex-row items-center justify-between gap-8 relative z-10">
          <div className="max-w-2xl">
            <h3 className="text-2xl sm:text-3xl font-[family-name:var(--font-playfair)] font-bold text-signal-white">
              Ready to Get Featured on Tamil Nadu&apos;s Leading TV Networks?
            </h3>
            <p className="text-mist text-sm mt-3 leading-relaxed font-light">
              Showcase your business, institution, project, or success story to audiences across Tamil Nadu through trusted television media exposure.
            </p>
          </div>
          <Link
            href="/contact"
            className="flex items-center gap-2.5 px-10 py-4 bg-gold-gradient text-obsidian text-xs font-bold uppercase tracking-wider rounded-xl hover:shadow-xl hover:shadow-gold/25 transition-all duration-300 hover:scale-[1.02] flex-shrink-0"
          >
            Get Featured Now
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
