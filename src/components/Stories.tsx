"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const stories = [
  {
    org: "Chennai Medical Foundation",
    industry: "Healthcare",
    quote:
      "SS Info TVe transformed our hospital's visibility across Tamil Nadu. Within weeks of our television feature, patient inquiries from tier-2 cities increased by 40%.",
    person: "Dr. K. Ramachandran",
    role: "Managing Director",
  },
  {
    org: "Kumaraguru College of Technology",
    industry: "Education",
    quote:
      "The production quality was outstanding. Our institution gained statewide recognition and applications for admissions saw a significant rise after the broadcast.",
    person: "Prof. S. Venkatesh",
    role: "Principal",
  },
  {
    org: "Lakshmi Mills Company",
    industry: "Manufacturing",
    quote:
      "Being featured on multiple television networks gave our brand credibility that years of advertising could not achieve. SS Info TVe understands corporate storytelling.",
    person: "R. Doraiswamy",
    role: "Chairman",
  },
];

export default function Stories() {
  return (
    <section id="stories" className="relative section-spacing bg-obsidian overflow-hidden">
      {/* Background ambient */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-gold/[0.04] rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-[1280px] mx-auto px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-[1px] bg-gold/50" />
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
              Success Stories
            </span>
            <div className="w-8 h-[1px] bg-gold/50" />
          </div>
          <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl md:text-5xl font-bold mb-5">
            Voices Of <span className="text-gold-gradient">Trust</span>
          </h2>
          <p className="text-mist text-[15px] sm:text-[17px] leading-relaxed">
            Hear from the organizations who trusted SS Info TVe to bring their story to television audiences across Tamil Nadu.
          </p>
        </motion.div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stories.map((story, idx) => (
            <motion.div
              key={story.org}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.12 }}
              viewport={{ once: true, margin: "-60px" }}
              className="group relative bg-charcoal/50 backdrop-blur-md rounded-2xl border border-glass-border p-8 hover:border-gold/25 hover:shadow-[0_0_30px_rgba(201,168,76,0.08)] transition-all duration-400 overflow-hidden flex flex-col"
            >
              <div className="sweep-effect" />

              {/* Industry Tag */}
              <span className="inline-block text-[9px] font-bold uppercase tracking-widest text-gold bg-gold/10 border border-gold/20 px-3 py-1 rounded-full mb-6 w-fit">
                {story.industry}
              </span>

              {/* Quote Icon */}
              <Quote className="w-8 h-8 text-gold/20 mb-4 flex-shrink-0" />

              {/* Quote Text */}
              <p className="text-[14px] text-signal-white/90 leading-relaxed italic flex-grow mb-6">
                &ldquo;{story.quote}&rdquo;
              </p>

              {/* Attribution */}
              <div className="border-t border-glass-border pt-4 mt-auto">
                <p className="text-sm font-bold text-signal-white">{story.person}</p>
                <p className="text-[11px] text-mist mt-0.5">{story.role}, {story.org}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
