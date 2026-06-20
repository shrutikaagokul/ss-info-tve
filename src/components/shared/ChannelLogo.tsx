"use client";

import React from "react";

interface ChannelLogoProps {
  slug: string;
  name: string;
  className?: string;
  hideText?: boolean;
}

export default function ChannelLogo({
  slug,
  name,
  className = "",
  hideText = true,
}: ChannelLogoProps) {
  // Centralized list of channel slugs that we have official logo files for
  const KNOWN_LOGOS = [
    "news7-tamil",
    "makkal-tv",
    "thanthi-tv",
    "jaya-plus",
    "podhigai-tv",
    "raj-digital-plus",
    "puthuyugam-tv",
    "sathiyam-tv",
    "tamilan-tv",
    "murasu-tv",
    "chithiram-tv",
    "win-tv",
    "malai-murasu-tv",
    "vasanth-tv",
  ];

  const hasLogo = KNOWN_LOGOS.includes(slug);
  const logoUrl = `/assets/logos/${slug}.png`;

  // Standard initials fallback (e.g. "News 7 Tamil" -> "N7T", "Jaya Plus" -> "JP")
  const initials = name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .replace(/[^A-Za-z0-9]/g, "")
    .slice(0, 3)
    .toUpperCase();

  return (
    <div className={`relative w-full h-full flex items-center justify-center select-none ${className}`}>
      {/* Glow background behind logo */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(201,168,76,0.015)_0%,transparent_75%)] group-hover:bg-[radial-gradient(circle_at_center,rgba(201,168,76,0.06)_0%,transparent_65%)] transition-all duration-500 pointer-events-none" />

      {hasLogo ? (
        <div className="w-full h-full bg-white/95 rounded-xl p-0.5 sm:p-1 flex items-center justify-center shadow-inner group-hover:bg-white group-hover:scale-[1.02] transition-all duration-300">
          <img
            src={logoUrl}
            alt={`${name} Official Logo`}
            className="max-w-[96%] max-h-[96%] w-auto h-auto object-contain filter contrast-[1.01]"
          />
        </div>
      ) : (
        <div className="w-full h-full bg-white/95 rounded-xl p-2 sm:p-2.5 flex items-center justify-center shadow-inner group-hover:bg-white group-hover:scale-[1.02] transition-all duration-300">
          <div className="flex flex-col items-center justify-center text-center">
            {/* Stylized placeholder emblem inside white card */}
            <div className="relative w-11 h-11 flex items-center justify-center rounded-xl bg-obsidian border border-gold/40 text-gold font-bold tracking-widest text-[11px] shadow-sm">
              {initials}
              
              {/* Corner accents */}
              <div className="absolute top-0.5 left-0.5 w-1 h-1 border-t border-l border-gold/40" />
              <div className="absolute bottom-0.5 right-0.5 w-1 h-1 border-b border-r border-gold/40" />
            </div>
            {!hideText && (
              <span className="text-[9px] text-obsidian/70 mt-2 font-bold tracking-widest uppercase">
                {name}
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

