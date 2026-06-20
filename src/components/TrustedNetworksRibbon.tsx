"use client";

import { motion } from "framer-motion";

const channels = [
  { name: "Sun TV", initials: "SUN" },
  { name: "Kalaignar TV", initials: "KAL" },
  { name: "Jaya TV", initials: "JAYA" },
  { name: "Polimer TV", initials: "POL" },
  { name: "Puthiya Thalaimurai", initials: "PT" },
  { name: "News7 Tamil", initials: "NEWS7" },
  { name: "Zee Tamil", initials: "ZEE" },
  { name: "Vasanth TV", initials: "VAS" },
  { name: "Thanthi TV", initials: "THANTHI" },
  { name: "Raj TV", initials: "RAJ" },
  { name: "Captain TV", initials: "CAP" },
  { name: "Makkal TV", initials: "MAK" },
];

export default function TrustedNetworksRibbon() {
  // Duplicate channel list to make scroll infinite and seamless
  const duplicatedChannels = [...channels, ...channels, ...channels];

  return (
    <section className="relative bg-obsidian py-8 overflow-hidden border-t border-b border-glass-border/30">
      
      {/* Slim centered inline trust text */}
      <div className="text-center mb-5">
        <span className="text-[10px] sm:text-xs uppercase tracking-[0.3em] font-semibold text-mist/60">
          Trusted Broadcasting Partnerships Across Tamil Nadu
        </span>
      </div>

      {/* Infinite loop ribbon container */}
      <div className="relative w-full overflow-hidden z-10">
        
        {/* Soft edge fades on left and right */}
        <div className="absolute top-0 bottom-0 left-0 w-32 bg-gradient-to-r from-obsidian to-transparent z-20 pointer-events-none" />
        <div className="absolute top-0 bottom-0 right-0 w-32 bg-gradient-to-l from-obsidian to-transparent z-20 pointer-events-none" />

        <div className="flex w-max ticker-container select-none">
          <div className="scroll-animate flex gap-8 items-center py-2">
            {duplicatedChannels.map((channel, i) => (
              <div
                key={i}
                className="group relative flex items-center gap-3 px-6 py-2.5 glass-dark rounded-xl cursor-pointer hover:border-gold/30 hover:scale-[1.02] transition-all duration-300 min-w-[170px] justify-center"
              >
                {/* Shield Crest Icon for each partner badge */}
                <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 text-gold/45 group-hover:text-gold transition-colors duration-300">
                  <path
                    fill="currentColor"
                    d="M12 2L4 5v6c0 5.25 3.42 10.16 8 11 4.58-.84 8-5.75 8-11V5l-8-3z"
                  />
                </svg>
                
                <span className="text-xs font-bold tracking-[0.15em] uppercase text-mist/75 group-hover:text-gold transition-colors duration-300">
                  {channel.name}
                </span>

                {/* Subtle border shine on hover */}
                <div className="absolute inset-0 rounded-xl border border-transparent group-hover:border-gold/15 pointer-events-none" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
