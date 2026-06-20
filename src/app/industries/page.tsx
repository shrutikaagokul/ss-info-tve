"use client";

import { useState, useEffect } from "react";
import PageHero from "@/components/shared/PageHero";
import Link from "next/link";
import * as Icons from "lucide-react";
import { ArrowRight, Play } from "lucide-react";
import { industries, getVideosByIndustry } from "@/lib/data";

// Helper to extract YouTube video ID
function getYouTubeId(url: string): string | null {
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
  const match = url.match(regExp);
  return match && match[2].length === 11 ? match[2] : null;
}

// ── Editorial Section Component (with oEmbed dynamic title fetching) ──
function EditorialIndustrySection({ ind, idx }: { ind: any; idx: number }) {
  const IconComponent = (Icons as any)[ind.icon] || Icons.HelpCircle;
  const relatedVideos = getVideosByIndustry(ind.name);
  const videoCount = relatedVideos.length;
  const featuredVideo = videoCount > 0 ? relatedVideos[0] : null;
  const isEven = idx % 2 === 0;

  const videoId = featuredVideo ? getYouTubeId(featuredVideo.youtubeUrl) : null;
  const fallbackTitle = featuredVideo?.title || "Featured Broadcast";
  const fallbackThumbnail = videoId ? `https://img.youtube.com/vi/${videoId}/hqdefault.jpg` : "";
  const fallbackChannelName = featuredVideo?.network || "SS Info TVe";

  const [videoTitle, setVideoTitle] = useState(fallbackTitle);
  const [thumbnail, setThumbnail] = useState(fallbackThumbnail);
  const [channelName, setChannelName] = useState(fallbackChannelName);

  useEffect(() => {
    if (!videoId) return;
    const fetchMetadata = async () => {
      try {
        const response = await fetch(
          `https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${videoId}&format=json`
        );
        if (response.ok) {
          const data = await response.json();
          if (data.title) setVideoTitle(data.title);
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
    <div className="relative py-8 overflow-hidden group/section">
      {/* Large faded background watermark typography */}
      <div className={`absolute top-0 text-[10vw] font-black text-signal-white/[0.015] select-none pointer-events-none uppercase tracking-[0.1em] font-[family-name:var(--font-playfair)] leading-none ${
        isEven ? "right-10 text-right" : "left-10 text-left"
      }`}>
        {ind.name}
      </div>

      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Visual Media Column (Alternating position, hover zoom, and play button linking to the featured video) */}
          <div className={`lg:col-span-6 relative overflow-hidden rounded-2xl border border-glass-border/60 bg-charcoal/20 group/media transition-all duration-500 hover:border-gold/30 hover:shadow-[0_0_40px_rgba(201,168,76,0.1)] ${
            isEven ? "" : "lg:order-2"
          }`}>
            <a 
              href={featuredVideo ? featuredVideo.youtubeUrl : `/industries/${ind.slug}`}
              target={featuredVideo ? "_blank" : undefined}
              rel={featuredVideo ? "noopener noreferrer" : undefined}
            >
              <div className="relative aspect-video w-full overflow-hidden">
                <img
                  src={ind.image}
                  alt={`${ind.name} Featured Media Showcase`}
                  className="w-full h-full object-cover scale-[1.01] group-hover/media:scale-[1.05] transition-transform duration-700 brightness-[0.7] group-hover/media:brightness-[0.8]"
                />
                {/* Vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian/90 via-transparent to-transparent pointer-events-none" />
                
                {/* Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-gold/90 flex items-center justify-center shadow-lg shadow-gold/20 group-hover/media:bg-gold group-hover/media:scale-110 transition-all duration-300">
                    <Play className="w-6 h-6 text-obsidian fill-obsidian ml-0.5" />
                  </div>
                </div>
              </div>
            </a>
          </div>

          {/* Content Column (Gold lines, icon, title, description, badge counts, and dynamic featured broadcast card) */}
          <div className={`lg:col-span-6 flex flex-col justify-center ${
            isEven ? "" : "lg:order-1"
          }`}>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-gold/10 border border-gold/25 flex items-center justify-center text-gold group-hover/section:bg-gold/15 group-hover/section:border-gold/40 transition-colors duration-300">
                <IconComponent className="w-5 h-5" />
              </div>
              <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.25em] text-gold">{ind.tagline || "Television Coverage"}</span>
            </div>

            <h3 className="font-[family-name:var(--font-playfair)] text-2xl sm:text-3xl lg:text-4xl font-bold text-signal-white mb-4 group-hover/section:text-gold transition-colors duration-300">
              {ind.name}
            </h3>

            {/* Gold Accent Line */}
            <div className="h-[2px] w-16 bg-gradient-to-r from-gold to-transparent mb-6 transition-all duration-500 group-hover/section:w-28" />

            <p className="text-mist text-sm sm:text-base leading-relaxed mb-6 font-light max-w-xl">
              {ind.longDescription}
            </p>

            {/* Dynamic Featured Broadcast Preview Card */}
            {featuredVideo && (
              <a
                href={featuredVideo.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mb-8 p-4 rounded-xl bg-charcoal/50 border border-glass-border/30 hover:border-gold/30 hover:bg-gold/[0.04] transition-all duration-300 flex items-center gap-4 max-w-xl group/fb"
              >
                {thumbnail ? (
                  <div className="relative w-20 aspect-video rounded-lg overflow-hidden flex-shrink-0 bg-obsidian border border-glass-border/45">
                    <img
                      src={thumbnail}
                      alt={videoTitle}
                      className="w-full h-full object-cover group-hover/fb:scale-[1.05] transition-transform duration-500"
                    />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover/fb:bg-black/15 transition-colors duration-300">
                      <Play className="w-3.5 h-3.5 text-gold fill-gold" />
                    </div>
                    {featuredVideo.duration && (
                      <span className="absolute bottom-1 right-1 px-1 py-0.2 text-[8px] font-bold bg-obsidian/90 text-signal-white rounded">
                        {featuredVideo.duration}
                      </span>
                    )}
                  </div>
                ) : (
                  <div className="w-9 h-9 rounded-lg bg-gold/10 flex items-center justify-center text-gold flex-shrink-0 group-hover/fb:bg-gold group-hover/fb:text-obsidian transition-all duration-300">
                    <Play className="w-4 h-4 fill-current ml-0.5" />
                  </div>
                )}
                
                <div className="flex-grow min-w-0">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <span className="text-[8px] font-extrabold uppercase tracking-widest text-gold bg-gold/10 px-2 py-0.5 rounded border border-gold/20">Featured Video</span>
                    <span className="text-[9px] text-mist/50">•</span>
                    <span className="text-[9px] text-mist/60 font-bold uppercase tracking-wider">{channelName}</span>
                  </div>
                  <h4 className="text-xs font-bold text-signal-white/90 leading-snug line-clamp-2 group-hover/fb:text-gold transition-colors duration-200">
                    {videoTitle}
                  </h4>
                </div>
              </a>
            )}

            {/* Info & CTA Panel */}
            <div className="flex flex-wrap items-center gap-6 sm:gap-10">
              <div className="flex flex-col border-r border-glass-border/30 pr-6 sm:pr-10">
                <span className="text-xl sm:text-2xl font-black text-gold tracking-tight">{videoCount}+ Features</span>
                <span className="text-[9px] uppercase tracking-wider text-mist/60 font-bold mt-0.5">Television Broadcasts</span>
              </div>

              <Link
                href={`/industries/${ind.slug}`}
                className="inline-flex items-center gap-2 px-6 py-3 bg-gold-gradient text-obsidian text-xs font-bold uppercase tracking-wider rounded-xl hover:shadow-xl hover:shadow-gold/25 transition-all duration-300 hover:scale-[1.02]"
              >
                Explore Showcase
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}

export default function IndustriesPage() {
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Industries", href: "/industries" },
  ];

  return (
    <div className="bg-obsidian min-h-screen">
      <PageHero
        label="Industries"
        title="Industries"
        highlight="We Feature"
        subtitle="Explore how we tailor high-fidelity television features and promotional broadcasts across multiple sectors to build authority and credibility."
        breadcrumbs={breadcrumbs}
      />

      <section className="py-12 lg:py-16 relative overflow-hidden bg-obsidian">
        {/* Decorative backdrop */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gold/[0.015] rounded-full blur-[160px] pointer-events-none" />

        <div className="flex flex-col gap-24 sm:gap-32">
          {industries.map((ind, idx) => (
            <EditorialIndustrySection 
              key={ind.slug} 
              ind={ind} 
              idx={idx} 
            />
          ))}
        </div>
      </section>
    </div>
  );
}
