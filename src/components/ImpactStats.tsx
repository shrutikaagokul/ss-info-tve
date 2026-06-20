"use client";

import { motion } from "framer-motion";
import { useCountUp, useInView } from "@/lib/hooks";
import {
  Users,
  Tv,
  Calendar,
  MapPin,
  Award,
  Globe,
} from "lucide-react";
import Image from "next/image";

const stats = [
  { target: 3500, suffix: "+", label: "Clients Served", icon: Users, desc: "Across Tamil Nadu" },
  { target: 3000, suffix: "+", label: "Television Episodes", icon: Tv, desc: "Produced and broadcasted" },
  { target: 38, suffix: "", label: "Districts Reached", icon: MapPin, desc: "Full statewide coverage" },
  { target: 20, suffix: "+", label: "Years in Industry", icon: Calendar, desc: "Of trusted broadcast service" },
  { target: 111, suffix: "K+", label: "Digital Community", icon: Globe, desc: "YouTube subscribers and viewers" },
  { target: 100, suffix: "%", label: "Prime Time Slots", icon: Award, desc: "Maximum viewer engagement" },
];

function StatCard({
  target,
  suffix,
  label,
  icon: Icon,
  desc,
  index,
}: {
  target: number;
  suffix: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  desc: string;
  index: number;
}) {
  const { count, ref } = useCountUp(target, 2000);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      viewport={{ once: true, margin: "-50px" }}
      className="group relative glass rounded-2xl p-6 sm:p-8 hover:border-gold/30 transition-all duration-500 hover:gold-glow"
    >
      {/* Icon */}
      <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center mb-5 group-hover:bg-gold/20 transition-colors duration-300">
        <Icon className="w-6 h-6 text-gold" />
      </div>

      {/* Number */}
      <div className="text-4xl sm:text-5xl font-bold text-gold-gradient font-[family-name:var(--font-dm-sans)] tracking-tight">
        {count.toLocaleString()}
        {suffix}
      </div>

      {/* Label */}
      <div className="text-sm font-semibold text-signal-white mt-2 uppercase tracking-wider">
        {label}
      </div>

      {/* Description */}
      <div className="text-xs text-mist mt-1">{desc}</div>

      {/* Hover gold border glow */}
      <div className="absolute inset-0 rounded-2xl border border-transparent group-hover:border-gold/20 transition-all duration-500 pointer-events-none" />
    </motion.div>
  );
}

export default function ImpactStats() {
  const { ref: sectionRef, isInView } = useInView(0.1);

  return (
    <section
      id="impact"
      ref={sectionRef}
      className="relative section-spacing overflow-hidden"
    >
      {/* Background texture */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/assets/dark-texture.png"
          alt=""
          fill
          className="object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-obsidian/70" />
      </div>

      <div className="relative z-10 max-w-[1280px] mx-auto px-6 lg:px-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-[1px] bg-gold" />
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
              Our Impact
            </span>
            <div className="w-8 h-[1px] bg-gold" />
          </div>
          <h2 className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Numbers That Speak{" "}
            <span className="text-gold-gradient">Authority</span>
          </h2>
          <p className="text-mist text-base sm:text-lg max-w-2xl mx-auto">
            Two decades of transforming organizations into television success stories across Tamil Nadu
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {stats.map((stat, index) => (
            <StatCard key={stat.label} {...stat} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
