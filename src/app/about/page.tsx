"use client";

import { useState } from "react";
import PageHero from "@/components/shared/PageHero";
import Leadership from "@/components/Leadership";
import { milestones, recognitionEvents } from "@/lib/data";
import { Award, Clock, Users, ShieldAlert, X, Sparkles, Trophy, Calendar } from "lucide-react";
import Image from "next/image";

export default function AboutPage() {
  const [activeImage, setActiveImage] = useState<string | null>(null);
  const [activeTitle, setActiveTitle] = useState("");
  const [activeDesc, setActiveDesc] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
  ];

  const categories = ["All", "Awards", "Chief Guest Visits", "Milestones", "Felicitations", "Client Achievements"];

  const filteredEvents =
    selectedCategory === "All"
      ? recognitionEvents
      : recognitionEvents.filter((ev) => ev.category.toLowerCase() === selectedCategory.toLowerCase());

  return (
    <div className="bg-obsidian min-h-screen text-signal-white">
      {/* Page Hero */}
      <PageHero
        label="Our Company"
        title="About SS Info"
        highlight="TVe"
        subtitle="Tamil Nadu's premier television media promotion partner, helping organizations tell their stories to millions of viewers since 2004."
        breadcrumbs={breadcrumbs}
      />

      {/* Leadership Profile Section */}
      <Leadership />

      {/* Timeline & Stats Section */}
      <section className="py-20 bg-charcoal border-t border-glass-border/20 relative">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Milestones</span>
            <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl font-bold text-signal-white mt-3">
              Our Journey of <span className="text-gold-gradient">Growth</span>
            </h2>
            <p className="text-mist text-sm mt-3">From foundation to the leader of television media promotion in Tamil Nadu.</p>
          </div>

          {/* Timeline Scroll */}
          <div className="relative border-l border-gold/30 ml-4 md:ml-32 space-y-12">
            {milestones.map((milestone, idx) => (
              <div key={idx} className="relative pl-8 md:pl-12 group">
                {/* Year tag left on large screens */}
                <div className="hidden md:block absolute right-full mr-12 text-right top-0.5">
                  <span className="text-xl font-extrabold text-gold font-[family-name:var(--font-playfair)]">
                    {milestone.year}
                  </span>
                </div>

                {/* Bullet */}
                <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-obsidian border-2 border-gold group-hover:bg-gold transition-colors duration-300 shadow-md shadow-gold/20" />

                {/* Mobile Year Badge */}
                <span className="md:hidden inline-block text-xs font-extrabold text-gold bg-gold/10 px-2 py-0.5 rounded border border-gold/20 mb-2">
                  {milestone.year}
                </span>

                <h3 className="text-lg font-bold text-signal-white group-hover:text-gold transition-colors duration-300">
                  {milestone.title}
                </h3>
                <p className="text-sm text-mist mt-2.5 leading-relaxed max-w-3xl">
                  {milestone.description}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
}
