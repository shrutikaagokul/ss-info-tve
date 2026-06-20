"use client";

import PageHero from "@/components/shared/PageHero";
import { getStoriesByIndustry, getVideosByIndustry, Industry } from "@/lib/data";
import Link from "next/link";
import { Play, ArrowRight, CheckCircle2 } from "lucide-react";
import * as Icons from "lucide-react";

export default function IndustryClient({ industry }: { industry: Industry }) {
  const relatedStories = getStoriesByIndustry(industry.name);
  const relatedVideos = getVideosByIndustry(industry.name);
  const IconComponent = (Icons as any)[industry.icon] || Icons.HelpCircle;

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Industries", href: "/industries" },
    { label: industry.name, href: `/industries/${industry.slug}` },
  ];

  return (
    <div className="bg-obsidian min-h-screen">
      <PageHero
        label="Sector Visibility"
        title={industry.name}
        highlight="Showcase"
        subtitle={industry.tagline}
        breadcrumbs={breadcrumbs}
      />

      {/* Sector Overview Section */}
      <section className="py-20 bg-charcoal relative">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3 mb-4">
                <IconComponent className="w-6 h-6 text-gold" />
                <span className="text-xs font-semibold uppercase tracking-wider text-gold">Overview</span>
              </div>
              <h2 className="font-[family-name:var(--font-playfair)] text-2xl sm:text-3xl md:text-4xl font-bold text-signal-white mb-6">
                Tailored Television Features for <span className="text-gold-gradient">{industry.name}</span>
              </h2>
              <p className="text-mist text-base leading-relaxed mb-8">
                {industry.longDescription}
              </p>

              {/* Related Organizations Tag Cloud */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-widest text-gold mb-4">Featured Organizations</h4>
                <div className="flex flex-wrap gap-2.5">
                  {industry.featuredOrgs.map((org) => (
                    <span
                      key={org}
                      className="px-4 py-2 rounded-lg bg-obsidian border border-glass-border text-xs font-medium text-signal-white"
                    >
                      {org}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Performance Stats Cards */}
            <div className="lg:col-span-5 grid grid-cols-1 gap-4">
              {industry.stats.map((stat, idx) => (
                <div
                  key={idx}
                  className="bg-obsidian/60 border border-glass-border p-6 rounded-2xl flex items-center justify-between hover:border-gold/20 transition-all duration-300"
                >
                  <div>
                    <p className="text-mist text-xs uppercase tracking-wider font-semibold">{stat.label}</p>
                    <p className="text-2xl sm:text-3xl font-extrabold text-gold-gradient font-[family-name:var(--font-playfair)] mt-1">
                      {stat.value}
                    </p>
                  </div>
                  <CheckCircle2 className="w-6 h-6 text-gold/30" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Video Gallery Section */}
      {relatedVideos.length > 0 && (
        <section className="py-20 bg-obsidian relative">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
            <h3 className="font-[family-name:var(--font-playfair)] text-2xl sm:text-3xl font-bold text-signal-white mb-10">
              Featured Broadcasts & <span className="text-gold-gradient">Video Features</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedVideos.map((vid) => (
                <a
                  href={vid.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  key={vid.id}
                  className="group relative block rounded-2xl overflow-hidden bg-charcoal border border-glass-border"
                >
                  <div className="relative aspect-video overflow-hidden">
                    <div className="w-full h-full bg-obsidian flex items-center justify-center">
                      <Icons.Video className="w-12 h-12 text-gold/30 group-hover:scale-110 transition-transform duration-500" />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/45 to-transparent opacity-80" />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="w-12 h-12 rounded-full bg-gold/90 flex items-center justify-center shadow-xl shadow-gold/30 hover:scale-110 transition-transform">
                        <Play className="w-5 h-5 text-obsidian fill-obsidian ml-0.5" />
                      </div>
                    </div>
                  </div>
                  <div className="p-5">
                    <span className="text-[10px] text-gold font-bold uppercase tracking-wider">{vid.network}</span>
                    <h4 className="text-sm font-bold text-signal-white mt-1 group-hover:text-gold transition-colors duration-300">
                      {vid.title}
                    </h4>
                    <p className="text-xs text-mist mt-1">{vid.org}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Success Stories Section */}
      {relatedStories.length > 0 && (
        <section className="py-20 bg-charcoal relative">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
            <h3 className="font-[family-name:var(--font-playfair)] text-2xl sm:text-3xl font-bold text-signal-white mb-10">
              Partnership <span className="text-gold-gradient">Success Stories</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedStories.map((story) => (
                <Link
                  href="/featured"
                  key={story.slug}
                  className="group relative block bg-obsidian/50 rounded-2xl border border-glass-border p-8 hover:border-gold/25 transition-all duration-300"
                >
                  <Icons.Quote className="w-8 h-8 text-gold/20 mb-4" />
                  <p className="text-sm text-signal-white/90 leading-relaxed italic mb-6">
                    &ldquo;{story.quote}&rdquo;
                  </p>
                  <div className="border-t border-glass-border pt-4">
                    <p className="text-xs font-bold text-signal-white group-hover:text-gold transition-colors">{story.person}</p>
                    <p className="text-[10px] text-mist mt-0.5">{story.role}, {story.org}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Dynamic CTA Banner */}
      <section className="py-16 bg-gradient-to-r from-gold-deep/10 to-transparent border-t border-glass-border">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-xl sm:text-2xl font-bold text-signal-white">Ready to elevate your organization's visibility?</h3>
            <p className="text-mist text-sm mt-1">Get featured on Tamil Nadu's leading television networks.</p>
          </div>
          <Link
            href="/contact"
            className="flex items-center gap-2 px-8 py-3 bg-gold-gradient text-obsidian text-sm font-bold uppercase tracking-wider rounded-full hover:shadow-lg hover:shadow-gold/25 transition-all duration-300 hover:scale-105"
          >
            Get Featured Now
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
