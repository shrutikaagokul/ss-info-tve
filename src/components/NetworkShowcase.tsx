"use client";

import { motion } from "framer-motion";
import { Tv, Radio, Users, Share2, MapPin, Award } from "lucide-react";

const metrics = [
  {
    icon: MapPin,
    title: "Statewide Coverage",
    value: "38 Districts",
    description: "Broadcast coverage across all municipal hubs and regional areas in Tamil Nadu.",
  },
  {
    icon: Tv,
    title: "Broadcast Output",
    value: "3000+ Episodes",
    description: "Over three thousand episodes of high-impact promotional programming produced and broadcast.",
  },
  {
    icon: Users,
    title: "Audience Scale",
    value: "Millions Reached",
    description: "Secure maximum brand recall and visibility through high-viewership family and news slots.",
  },
  {
    icon: Award,
    title: "Client Features",
    value: "3500+ Profiles",
    description: "Helping institutions, retail brands, hospitals, and builders gain authority on statewide TV.",
  },
];


export default function BroadcastReach() {
  return (
    <section id="networks" className="relative section-spacing bg-charcoal overflow-hidden">
      {/* Top and Bottom Decorative Dividers */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-gold/20 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-gold/20 to-transparent" />

      {/* Decorative Radial glow */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[500px] h-[500px] bg-gold/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16 lg:mb-24">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 mb-4"
          >
            <div className="w-8 h-[1px] bg-gold" />
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
              Broadcast Reach & Distribution
            </span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            viewport={{ once: true }}
            className="font-[family-name:var(--font-playfair)] text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-signal-white leading-tight"
          >
            Securing Statewide Visibility, <br />
            <span className="text-gold-gradient">Unparalleled Authority.</span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-mist text-base sm:text-lg max-w-2xl"
          >
            We don’t just produce content—we deliver massive scale. Through strategic placement 
            on Tamil Nadu’s top networks, we position your organization in front of millions of households.
          </motion.p>
        </div>

        {/* Interactive Layout: Coverage Map + Metrics Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Visual Coverage Map (6 cols) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="lg:col-span-6 flex justify-center relative w-full"
          >
            <div className="relative w-full bg-obsidian/45 rounded-3xl border border-glass-border p-8 flex flex-col items-center justify-between overflow-hidden group hover:border-gold/20 transition-all duration-500 shadow-xl shadow-black/35">
              
              {/* Map visual area (takes up upper space) */}
              <div className="w-full flex items-center justify-center min-h-[380px] relative">
                {/* Premium Tamil Nadu map outline and broadcast network visualization */}
                <svg viewBox="40 10 270 410" className="w-full max-w-[340px] h-auto text-gold/30">
                  <defs>
                    <radialGradient id="mapGlow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#C9A84C" stopOpacity="0.12" />
                      <stop offset="100%" stopColor="#C9A84C" stopOpacity="0" />
                    </radialGradient>
                  </defs>

                  {/* Soft ambient gold glow behind the state outline */}
                  <circle cx="170" cy="220" r="130" fill="url(#mapGlow)" pointerEvents="none" />

                  {/* Shifting the entire map, lines, and nodes slightly left and downward for Chennai breathing room */}
                  <g transform="translate(-8, 12)">
                    {/* Thin gold Tamil Nadu state outline */}
                    <path
                      d="M 270,50
                         C 260,80 255,110 255,140
                         C 255,160 262,170 260,180
                         C 258,195 248,210 252,225
                         C 254,232 268,230 268,235
                         C 268,240 255,242 248,245
                         C 235,250 215,248 215,255
                         C 215,260 228,265 235,270
                         C 240,273 240,278 235,280
                         C 225,285 205,285 195,300
                         C 185,315 185,340 170,355
                         C 160,368 140,375 125,385
                         C 120,388 115,385 112,380
                         C 105,370 115,355 110,345
                         C 105,335 95,330 95,320
                         C 95,310 102,300 100,290
                         C 98,280 88,275 88,265
                         C 88,255 95,250 92,240
                         C 89,230 75,230 75,225
                         C 75,220 88,215 88,210
                         C 88,205 78,200 78,190
                         C 78,180 88,175 85,165
                         C 82,155 95,145 92,135
                         C 89,125 105,120 105,115
                         C 105,110 120,115 125,110
                         C 130,105 125,95 135,90
                         C 145,85 155,95 165,90
                         C 175,85 185,75 195,75
                         C 205,75 215,80 225,75
                         C 235,70 245,60 255,60
                         C 265,60 268,55 270,50 Z"
                      fill="rgba(201,168,76,0.015)"
                      stroke="#C9A84C"
                      strokeWidth="1.5"
                      strokeOpacity="0.45"
                    />

                    {/* Elegant gold distribution background lines connecting Chennai (255, 68) to cities */}
                    <line x1="255" y1="68" x2="165" y2="155" stroke="rgba(201,168,76,0.12)" strokeWidth="1" />
                    <line x1="255" y1="68" x2="76" y2="205" stroke="rgba(201,168,76,0.12)" strokeWidth="1" />
                    <line x1="255" y1="68" x2="190" y2="215" stroke="rgba(201,168,76,0.12)" strokeWidth="1" />
                    <line x1="255" y1="68" x2="160" y2="285" stroke="rgba(201,168,76,0.12)" strokeWidth="1" />
                    <line x1="255" y1="68" x2="135" y2="345" stroke="rgba(201,168,76,0.12)" strokeWidth="1" />

                    {/* Subtle animated pulses traveling across the routes with custom organic timings */}
                    <path d="M 255,68 L 165,155" stroke="#C9A84C" strokeWidth="1.5" strokeDasharray="6 24" fill="none" opacity="0.85">
                      <animate attributeName="strokeDashoffset" values="100;0" dur="2.2s" repeatCount="indefinite" />
                    </path>
                    <path d="M 255,68 L 76,205" stroke="#C9A84C" strokeWidth="1.5" strokeDasharray="6 24" fill="none" opacity="0.85">
                      <animate attributeName="strokeDashoffset" values="120;0" dur="2.8s" repeatCount="indefinite" />
                    </path>
                    <path d="M 255,68 L 190,215" stroke="#C9A84C" strokeWidth="1.5" strokeDasharray="6 24" fill="none" opacity="0.85">
                      <animate attributeName="strokeDashoffset" values="80;0" dur="1.8s" repeatCount="indefinite" />
                    </path>
                    <path d="M 255,68 L 160,285" stroke="#C9A84C" strokeWidth="1.5" strokeDasharray="6 24" fill="none" opacity="0.85">
                      <animate attributeName="strokeDashoffset" values="140;0" dur="3.2s" repeatCount="indefinite" />
                    </path>
                    <path d="M 255,68 L 135,345" stroke="#C9A84C" strokeWidth="1.5" strokeDasharray="6 24" fill="none" opacity="0.85">
                      <animate attributeName="strokeDashoffset" values="160;0" dur="3.8s" repeatCount="indefinite" />
                    </path>

                    {/* Dominant Headquarters (Chennai) Glowing Node & expanding broadcast waves */}
                    <circle cx="255" cy="68" r="7.5" fill="#C9A84C" className="drop-shadow-[0_0_10px_#C9A84C]" />
                    <circle cx="255" cy="68" r="7.5" fill="none" stroke="#C9A84C" strokeWidth="1.5" opacity="0.8">
                      <animate attributeName="r" values="7.5;32;7.5" dur="3s" repeatCount="indefinite" />
                      <animate attributeName="opacity" values="0.9;0;0.9" dur="3s" repeatCount="indefinite" />
                    </circle>
                    <circle cx="255" cy="68" r="7.5" fill="none" stroke="#C9A84C" strokeWidth="1" opacity="0.5">
                      <animate attributeName="r" values="7.5;50;7.5" dur="4.5s" repeatCount="indefinite" />
                      <animate attributeName="opacity" values="0.7;0;0.7" dur="4.5s" repeatCount="indefinite" />
                    </circle>

                    {/* Regional Nodes with smaller pulses */}
                    {/* Salem */}
                    <circle cx="165" cy="155" r="3.5" fill="#C9A84C" />
                    <circle cx="165" cy="155" r="8" fill="none" stroke="#C9A84C" strokeWidth="0.75" opacity="0.4">
                      <animate attributeName="r" values="3.5;10;3.5" dur="3s" repeatCount="indefinite" />
                      <animate attributeName="opacity" values="0.6;0;0.6" dur="3s" repeatCount="indefinite" />
                    </circle>
                    {/* Coimbatore */}
                    <circle cx="76" cy="205" r="3.5" fill="#C9A84C" />
                    <circle cx="76" cy="205" r="8" fill="none" stroke="#C9A84C" strokeWidth="0.75" opacity="0.4">
                      <animate attributeName="r" values="3.5;10;3.5" dur="2.8s" repeatCount="indefinite" />
                      <animate attributeName="opacity" values="0.6;0;0.6" dur="2.8s" repeatCount="indefinite" />
                    </circle>
                    {/* Trichy */}
                    <circle cx="190" cy="215" r="3.5" fill="#C9A84C" />
                    <circle cx="190" cy="215" r="8" fill="none" stroke="#C9A84C" strokeWidth="0.75" opacity="0.4">
                      <animate attributeName="r" values="3.5;10;3.5" dur="2.5s" repeatCount="indefinite" />
                      <animate attributeName="opacity" values="0.6;0;0.6" dur="2.5s" repeatCount="indefinite" />
                    </circle>
                    {/* Madurai */}
                    <circle cx="160" cy="285" r="3.5" fill="#C9A84C" />
                    <circle cx="160" cy="285" r="8" fill="none" stroke="#C9A84C" strokeWidth="0.75" opacity="0.4">
                      <animate attributeName="r" values="3.5;10;3.5" dur="3.2s" repeatCount="indefinite" />
                      <animate attributeName="opacity" values="0.6;0;0.6" dur="3.2s" repeatCount="indefinite" />
                    </circle>
                    {/* Tirunelveli */}
                    <circle cx="135" cy="345" r="3.5" fill="#C9A84C" />
                    <circle cx="135" cy="345" r="8" fill="none" stroke="#C9A84C" strokeWidth="0.75" opacity="0.4">
                      <animate attributeName="r" values="3.5;10;3.5" dur="3.5s" repeatCount="indefinite" />
                      <animate attributeName="opacity" values="0.6;0;0.6" dur="3.5s" repeatCount="indefinite" />
                    </circle>

                    {/* Hub Labels with 20% smaller font for regional cities */}
                    <text x="255" y="52" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="bold" letterSpacing="0.5">CHENNAI (HQ)</text>
                    <text x="165" y="143" textAnchor="middle" fill="#A0A0AB" fontSize="5.5" fontWeight="bold" letterSpacing="0.5">SALEM</text>
                    <text x="76" y="193" textAnchor="middle" fill="#A0A0AB" fontSize="5.5" fontWeight="bold" letterSpacing="0.5">COIMBATORE</text>
                    <text x="190" y="203" textAnchor="middle" fill="#A0A0AB" fontSize="5.5" fontWeight="bold" letterSpacing="0.5">TRICHY</text>
                    <text x="160" y="273" textAnchor="middle" fill="#A0A0AB" fontSize="5.5" fontWeight="bold" letterSpacing="0.5">MADURAI</text>
                    <text x="135" y="333" textAnchor="middle" fill="#A0A0AB" fontSize="5.5" fontWeight="bold" letterSpacing="0.5">TIRUNELVELI</text>
                  </g>
                </svg>
              </div>

              {/* Supporting information card placed statically below the map outline (no overlap) */}
              <div className="w-full mt-6 pt-6 border-t border-glass-border/60 relative z-10">
                <p className="text-xs uppercase tracking-wider text-gold font-bold mb-2">Statewide Broadcast Distribution</p>
                <p className="text-sm text-mist leading-relaxed">
                  From Chennai headquarters, SS Info TVe delivers television visibility and media reach across Tamil Nadu through strategic network partnerships.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: High-Impact Metrics Grid (6 cols) */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
            {metrics.map((metric, i) => (
              <motion.div
                key={metric.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="glass rounded-2xl p-6 hover:border-gold/25 hover:shadow-xl hover:shadow-black/40 transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-xl bg-gold/10 border border-gold/15 flex items-center justify-center mb-5 text-gold group-hover:scale-110 transition-transform duration-300">
                  <metric.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xs uppercase tracking-[0.15em] text-mist font-semibold mb-2">
                  {metric.title}
                </h3>
                <div className="text-xl sm:text-2xl font-bold text-gold-gradient font-[family-name:var(--font-playfair)] mb-2">
                  {metric.value}
                </div>
                <p className="text-xs sm:text-sm text-mist leading-relaxed">
                  {metric.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>


      </div>
    </section>
  );
}
