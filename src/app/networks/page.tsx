"use client";

import PageHero from "@/components/shared/PageHero";
import { networks } from "@/lib/data";
import { channels } from "@/components/BroadcastPartnership";
import { Calendar, Globe2, Sparkles, Tv, Play, Video as VideoIcon, HeartHandshake, ShieldCheck, Zap, Award } from "lucide-react";
import BroadcastReach from "@/components/NetworkShowcase";

export default function NetworksPage() {
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Networks", href: "/networks" },
  ];

  // Programmatically isolate News 7 Tamil as the primary partner
  const primaryPartner = networks.find((n) => n.slug === "news7-tamil");
  const remainingPartners = networks.filter((n) => n.slug !== "news7-tamil");

  return (
    <div className="bg-obsidian min-h-screen text-signal-white">
      <PageHero
        label="Networks"
        title="Broadcast Partner"
        highlight="Ecosystem"
        breadcrumbs={breadcrumbs}
        subtitle="We partner directly with Tamil Nadu's leading satellite and cable television networks to broadcast your story to millions of households."
      />

      {/* Network Partners Section */}
      <section className="py-24 relative overflow-hidden">
        {/* Backdrop spotlight */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-[radial-gradient(ellipse_at_top,rgba(201,168,76,0.04)_0%,transparent_70%)] pointer-events-none" />

        <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Broadcast Reach</span>
            <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl font-bold mt-3">
              Official television <span className="text-gold-gradient">Networks</span>
            </h2>
            <p className="text-mist text-xs sm:text-sm mt-4 leading-relaxed font-light">
              Broadcast partnerships spanning news, entertainment, public service, lifestyle, and regional television networks across Tamil Nadu.
            </p>
          </div>

          {/* 1. CURRENT BROADCAST PARTNER (News 7 Tamil) */}
          {primaryPartner && (
            <div className="max-w-4xl mx-auto mb-24">
              <div className="group relative bg-charcoal/40 backdrop-blur-md rounded-3xl p-8 sm:p-12 border border-gold/30 hover:border-gold/50 hover:shadow-[0_0_50px_rgba(201,168,76,0.12)] transition-all duration-500 overflow-hidden flex flex-col md:flex-row items-center gap-10">
                <div className="sweep-effect" />
                
                {/* SVG Logo Container */}
                <div className="w-36 h-36 flex-shrink-0 flex items-center justify-center bg-obsidian/80 rounded-2xl border border-glass-border group-hover:border-gold/30 transition-all duration-500 shadow-inner relative">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(201,168,76,0.1)_0%,transparent_60%)] pointer-events-none" />
                  <div className="text-gold relative z-10 group-hover:scale-105 transition-transform duration-500">
                    {channels.find((c) => c.id === primaryPartner.slug)?.svg || <Tv className="w-12 h-12" />}
                  </div>
                </div>

                {/* Content */}
                <div className="flex-grow text-center md:text-left">
                  <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-gold/15 border border-gold/35 rounded-full mb-5">
                    <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
                    <span className="text-[10px] text-gold font-extrabold uppercase tracking-widest">
                      CURRENT BROADCAST PARTNER
                    </span>
                  </div>

                  <h3 className="font-[family-name:var(--font-playfair)] text-3xl font-bold text-signal-white mb-4 group-hover:text-gold transition-colors">
                    {primaryPartner.name}
                  </h3>

                  <p className="text-xs sm:text-sm text-mist leading-relaxed font-light mb-6">
                    {primaryPartner.overview}
                  </p>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-5 border-t border-glass-border/60">
                    <div>
                      <span className="text-[9px] font-bold text-gold uppercase tracking-wider block">Network Type</span>
                      <span className="text-[11.5px] text-signal-white font-semibold mt-0.5 block">{primaryPartner.audienceReach}</span>
                    </div>
                    <div>
                      <span className="text-[9px] font-bold text-gold uppercase tracking-wider block">Language</span>
                      <span className="text-[11.5px] text-signal-white font-semibold mt-0.5 block">{primaryPartner.language}</span>
                    </div>
                    <div>
                      <span className="text-[9px] font-bold text-gold uppercase tracking-wider block">Founded Year</span>
                      <span className="text-[11.5px] text-signal-white font-semibold mt-0.5 block">{primaryPartner.founded}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 2. OUR TELEVISION NETWORK PARTNERS */}
          <div>
            <h3 className="text-center font-[family-name:var(--font-playfair)] text-2xl font-bold text-signal-white mb-12 tracking-wide">
              Our Television Network Partners
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {remainingPartners.map((net) => {
                const matchingChannel = channels.find((c) => c.id === net.slug);
                return (
                  <div
                    key={net.slug}
                    className="group relative bg-charcoal/45 backdrop-blur-md rounded-2xl border border-glass-border p-8 flex flex-col justify-between hover:border-gold/30 hover:shadow-[0_0_30px_rgba(201,168,76,0.06)] transition-all duration-400 min-h-[340px]"
                  >
                    <div className="sweep-effect" />
                    
                    {/* Top section: Logo & Name */}
                    <div className="flex items-center justify-between gap-4 pb-6 border-b border-glass-border/60">
                      <div className="text-mist group-hover:text-gold transition-colors duration-300 w-24 h-12 flex items-center">
                        {matchingChannel ? matchingChannel.svg : <Tv className="w-8 h-8" />}
                      </div>
                      <div className="text-right">
                        <h3 className="text-xs font-extrabold text-signal-white group-hover:text-gold transition-colors duration-300 tracking-wider uppercase">
                          {net.name}
                        </h3>
                        <p className="text-[10px] text-gold font-bold uppercase tracking-wider mt-0.5">
                          {net.audienceReach}
                        </p>
                      </div>
                    </div>

                    {/* Mid section: Description/Overview */}
                    <p className="text-xs text-mist leading-relaxed my-6 flex-grow line-clamp-3 font-light">
                      {net.overview}
                    </p>

                    {/* Bottom section: Channel details */}
                    <div className="space-y-4 pt-4 border-t border-glass-border/60">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="flex items-center gap-2 text-[10.5px] text-mist font-light">
                          <Calendar className="w-3.5 h-3.5 text-gold/60" />
                          <span>Founded: {net.founded}</span>
                        </div>
                        <div className="flex items-center gap-2 text-[10.5px] text-mist font-light">
                          <Globe2 className="w-3.5 h-3.5 text-gold/60" />
                          <span>Lang: {net.language}</span>
                        </div>
                      </div>

                      <div>
                        <span className="text-[9px] font-bold uppercase tracking-widest text-gold block mb-2">Featured Segments</span>
                        <div className="flex flex-wrap gap-1.5">
                          {net.featuredPrograms.map((prog) => (
                            <span
                              key={prog}
                              className="px-2.5 py-1 rounded-md bg-obsidian border border-glass-border text-[9.5px] font-medium text-signal-white"
                            >
                              {prog}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </section>

      {/* Partnership Information Section */}
      <section className="py-20 bg-charcoal border-y border-glass-border/30 relative">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Direct Coordination</span>
              <h2 className="font-[family-name:var(--font-playfair)] text-3xl font-bold text-signal-white mt-3">
                Why Partners Trust <span className="text-gold-gradient">SS Info TVe</span>
              </h2>
              <p className="text-mist text-xs leading-relaxed mt-4 font-light">
                We bridge the gap between regional organizations and satellite TV giants. Through direct network alliances, prime-time segment approvals, and rigorous compliance checks, we guarantee seamless statewide broadcasts.
              </p>
              
              <div className="space-y-4 mt-8">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center text-gold flex-shrink-0">
                    <HeartHandshake className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-signal-white">All-Inclusive Coordination</h4>
                    <p className="text-[11.5px] text-mist mt-1 font-light">We handle script compliance, channel scheduling, broadcast slots, and digital duplication files.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center text-gold flex-shrink-0">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-signal-white">Official Media Compliant</h4>
                    <p className="text-[11.5px] text-mist mt-1 font-light">Every production meets editorial guidelines and standards set by public satellite TV compliance bodies.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="p-6 bg-obsidian border border-glass-border rounded-2xl flex flex-col justify-between h-44">
                <Tv className="w-6 h-6 text-gold" />
                <div>
                  <h4 className="text-xs font-bold text-signal-white">Satellite Transmission</h4>
                  <p className="text-[10px] text-mist mt-1 font-light">Broadcasting through standard INSAT channels to guarantee HD signal output.</p>
                </div>
              </div>
              <div className="p-6 bg-obsidian border border-glass-border rounded-2xl flex flex-col justify-between h-44">
                <Zap className="w-6 h-6 text-gold" />
                <div>
                  <h4 className="text-xs font-bold text-signal-white">Instant Digitization</h4>
                  <p className="text-[10px] text-mist mt-1 font-light">HD post-broadcast master copies are generated within 24 hours of telecast.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Broadcast Reach Metrics Section */}
      <BroadcastReach />
    </div>
  );
}
