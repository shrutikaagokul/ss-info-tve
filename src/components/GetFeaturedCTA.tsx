"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  Phone,
  MessageCircle,
  Mail,
  MapPin,
  ArrowRight,
} from "lucide-react";

/* ═══════════════════════════════════════════
   PREMIUM CONTACT ACTION BUTTON COMPONENT
   ═══════════════════════════════════════════ */
interface ActionButtonProps {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  subLabel: string;
  href: string;
  colorClass: string;
}

function ActionButton({
  icon: Icon,
  label,
  subLabel,
  href,
  colorClass,
}: ActionButtonProps) {
  const isMailOrTel = href.startsWith("mailto:") || href.startsWith("tel:");
  return (
    <div className="flex flex-col items-center gap-3">
      <motion.a
        href={href}
        target={!isMailOrTel ? "_blank" : undefined}
        rel={!isMailOrTel ? "noopener noreferrer" : undefined}
        whileHover={{ scale: 1.1, y: -4 }}
        whileTap={{ scale: 0.95 }}
        className="w-20 h-20 rounded-full bg-charcoal/50 backdrop-blur-2xl border border-glass-border/80 flex items-center justify-center cursor-pointer shadow-[0_0_25px_rgba(0,0,0,0.5)] hover:border-gold/60 hover:shadow-[0_0_35px_rgba(201,168,76,0.22)] transition-all duration-300"
      >
        <Icon className={`w-7 h-7 ${colorClass}`} />
      </motion.a>
      <span className="text-[11.5px] text-signal-white font-extrabold uppercase tracking-widest text-center">
        {subLabel}
      </span>
    </div>
  );
}

/* ═══════════════════════════════════════════
   MAIN SECTION COMPONENT
   ═══════════════════════════════════════════ */
export default function GetFeaturedCTA() {
  const waMessage = encodeURIComponent(
    "Hello SS Info TVe, I am interested in exploring television feature opportunities for my organization. I would appreciate more information about the process, coverage, and available options."
  );

  return (
    <section
      id="cta"
      className="relative pt-24 lg:pt-28 pb-12 lg:pb-14 bg-obsidian overflow-hidden"
    >
      {/* ── Visual effects background ── */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[950px] h-[950px] bg-gold/[0.035] rounded-full blur-[220px] pointer-events-none" />
      <div className="absolute bottom-0 right-[15%] w-[450px] h-[450px] bg-gold/[0.02] rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-10 left-[10%] w-[350px] h-[350px] bg-[#FF0000]/[0.015] rounded-full blur-[120px] pointer-events-none" />

      {/* Subtle Broadcast Signal Lines */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.012] pointer-events-none"
        preserveAspectRatio="none"
        viewBox="0 0 100 100"
      >
        {[10, 26, 42, 58, 74, 90].map((y) => (
          <line
            key={y}
            x1="0"
            y1={y}
            x2="100"
            y2={y - 5}
            stroke="#C9A84C"
            strokeWidth="0.08"
          />
        ))}
      </svg>

      {/* Top border ambient divider */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-gold/20 to-transparent" />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-8 relative z-10">
        {/* ── Section Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-10"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-10 h-[1px] bg-gold/50" />
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
              Get Featured
            </span>
            <div className="w-10 h-[1px] bg-gold/50" />
          </div>

          <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl md:text-5xl font-bold mb-5 relative">
            Let&apos;s Bring Your Story{" "}
            <span className="text-gold-gradient">To Television</span>
            {/* Subtle background glow element for headline */}
            <span className="absolute inset-0 bg-gold/5 blur-xl pointer-events-none -z-10" />
          </h2>

          <p className="text-mist text-[15px] sm:text-[16px] leading-relaxed">
            Join 3,500+ organizations that have trusted SS Info TVe to gain
            statewide television visibility. Whether you&apos;re a business,
            institution, hospital, educational organization, industry leader,
            or entrepreneur — our team is ready to help you gain statewide recognition.
          </p>
        </motion.div>

        {/* ── Credibility Pre-Header Badge ── */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex justify-center mb-10"
        >
          <a
            href="https://www.youtube.com/@ssinfotv"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex flex-col sm:flex-row items-center gap-6 px-8 py-5.5 bg-charcoal/40 backdrop-blur-xl border border-glass-border/65 rounded-2xl hover:border-gold/45 shadow-[0_0_20px_rgba(201,168,76,0.06)] hover:shadow-[0_0_30px_rgba(201,168,76,0.15)] transition-all duration-300"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-3 h-3 rounded-full bg-red-600 animate-pulse" />
              <span className="text-[15.5px] font-extrabold text-signal-white tracking-wide shadow-[0_0_10px_rgba(255,255,255,0.1)]">
                ▶ 111K+ Subscribers
              </span>
            </div>
            <div className="hidden sm:block w-[1px] h-5 bg-glass-border" />
            <div className="text-center sm:text-left flex flex-col sm:flex-row sm:items-center gap-2">
              <span className="text-[14px] text-mist font-semibold">
                SS Info TVe
              </span>
              <span className="hidden sm:inline text-gold font-bold text-sm">
                •
              </span>
              <span className="text-[13px] text-gold font-medium">
                Television Features | Interviews | Success Stories
              </span>
            </div>
            <div className="hidden sm:block w-[1px] h-5 bg-glass-border" />
            <span className="text-[13px] font-extrabold text-gold uppercase tracking-wider group-hover:translate-x-1 transition-transform duration-200 flex items-center gap-1.5">
              Watch Channel <ArrowRight className="w-4 h-4" />
            </span>
          </a>
        </motion.div>

        {/* ── Centerpiece CTA Container ── */}
        <div className="relative max-w-2xl mx-auto py-2">
          {/* Subtle Ambient Gold Lighting Behind Card */}
          <div className="absolute inset-[-15px] bg-gold/[0.025] rounded-[40px] blur-[30px] pointer-events-none -z-10" />

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true, margin: "-60px" }}
            className="w-full bg-charcoal/45 backdrop-blur-2xl rounded-3xl border border-glass-border/90 p-8 sm:p-10 lg:p-12 relative overflow-hidden shadow-2xl text-center flex flex-col items-center"
          >
            {/* Decorative shine */}
            <div className="sweep-effect" />

            <div className="relative z-10 flex flex-col items-center">
              {/* Premium Gold Trust Badge */}
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1 bg-gold/10 border border-gold/30 rounded-full mb-4 shadow-[0_0_10px_rgba(201,168,76,0.05)]">
                <span className="text-[10px] text-gold font-extrabold uppercase tracking-wider">
                  ★ Trusted by 3,500+ Organizations Across Tamil Nadu
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-signal-white font-[family-name:var(--font-playfair)] mb-3">
                Start Your Television Feature Journey
              </h3>

              <p className="text-[13.5px] text-mist leading-relaxed max-w-lg mx-auto mb-8">
                Tell us about your organization and our media production team will evaluate the best television visibility and channel coverage options for you.
              </p>

              <Link
                href="/contact?focus=inquiry-form"
                className="group inline-flex items-center justify-center gap-2.5 px-10 py-4 bg-gold-gradient text-obsidian text-[13px] font-bold uppercase tracking-widest rounded-xl hover:shadow-xl hover:shadow-gold/25 hover:scale-[1.02] transition-all duration-300"
              >
                Begin Inquiry <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </motion.div>
        </div>

        {/* ── Clean Center-Aligned Contact Actions below the Form ── */}
        <div className="mt-12 flex justify-center items-center gap-8 sm:gap-12 flex-wrap">
          <ActionButton
            icon={Phone}
            label="Call"
            subLabel="Call Now"
            href="tel:+919841563783"
            colorClass="text-gold"
          />
          <ActionButton
            icon={MessageCircle}
            label="WhatsApp"
            subLabel="WhatsApp"
            href={`https://wa.me/919841563783?text=${waMessage}`}
            colorClass="text-emerald-400"
          />
          <ActionButton
            icon={Mail}
            label="Email"
            subLabel="Email"
            href="mailto:director@ssinfotve.in"
            colorClass="text-sky-400"
          />
          <ActionButton
            icon={MapPin}
            label="Location"
            subLabel="Visit Office"
            href="https://www.google.com/maps/place/SS+Info+TVe/@13.1069251,80.2064986,17z/data=!3m1!4b1!4m6!3m5!1s0x3a52646bc84bed99:0xd2be5af9b715b710!8m2!3d13.1069251!4d80.2064986!16s%2Fg%2F11hckbfdc1?entry=ttu"
            colorClass="text-amber-400"
          />
        </div>

        {/* ── Careers Strip Component ── */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-12 max-w-2xl mx-auto text-center border-t border-glass-border/30 pt-6"
        >
          <p className="text-[12px] text-mist/60">
            Interested in joining SS Info TVe?{" "}
            <a
              href="/careers"
              className="text-gold font-bold hover:underline ml-1 inline-flex items-center gap-1 group"
            >
              View Career Opportunities{" "}
              <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform duration-200" />
            </a>
          </p>
        </motion.div>

        {/* ── Trust Micro-Conversion Pills ── */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="flex justify-center items-center gap-3 sm:gap-4 flex-wrap mt-10"
        >
          {["Response Within 24 Hours", "Free Consultation", "No Obligation Discussion"].map((text) => (
            <div
              key={text}
              className="px-3.5 py-1.5 rounded-full border border-glass-border/40 bg-charcoal/20 backdrop-blur-md flex items-center gap-2 shadow-[0_2px_10px_rgba(0,0,0,0.2)]"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
              <span className="text-[10.5px] text-mist/85 font-semibold tracking-wide uppercase">
                {text}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* ── Subtle Premium Divider at the boundary of section and footer ── */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-gold/30 to-transparent z-20" />
    </section>
  );
}
