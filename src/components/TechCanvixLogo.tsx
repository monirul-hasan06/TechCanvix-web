import React from "react";

interface TechCanvixLogoProps {
  className?: string;
  size?: number;
}

/**
 * Custom Futuristic "TC" (Tech Canvix) Monogram & Digital Canvas Hex Emblem
 */
export default function TechCanvixLogo({
  className = "",
  size = 40,
}: TechCanvixLogoProps) {
  return (
    <div
      className={`relative inline-flex items-center justify-center rounded-xl border border-cyan-500/35 bg-gradient-to-br from-cyan-500/20 via-indigo-500/15 to-slate-950 shadow-[0_0_22px_rgba(6,182,212,0.25)] transition-all duration-300 group-hover:border-cyan-400/70 group-hover:shadow-[0_0_30px_rgba(6,182,212,0.45)] ${className}`}
      style={{ width: size, height: size }}
    >
      <svg
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-3/4 w-3/4"
      >
        <defs>
          <linearGradient
            id="tcHexGrad"
            x1="4"
            y1="4"
            x2="44"
            y2="44"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#22d3ee" />
            <stop offset="50%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#818cf8" />
          </linearGradient>
          <linearGradient
            id="tcCoreGrad"
            x1="12"
            y1="14"
            x2="38"
            y2="36"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#67e8f9" />
            <stop offset="100%" stopColor="#6366f1" />
          </linearGradient>
        </defs>

        {/* Outer Futuristic Hexagon Frame */}
        <polygon
          points="24,3 43,13.5 43,34.5 24,45 5,34.5 5,13.5"
          stroke="url(#tcHexGrad)"
          strokeWidth="2.2"
          fill="rgba(6, 182, 212, 0.06)"
        />

        {/* Stylized "T" + "C" Interlocking Tech Monogram */}
        {/* Top bar of T */}
        <path
          d="M13 15.5H35"
          stroke="url(#tcCoreGrad)"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        {/* Vertical stem of T */}
        <path
          d="M21 15.5V34"
          stroke="#22d3ee"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        {/* Futuristic "C" Canvas Arc wrapping right side */}
        <path
          d="M34 22.5H27.5C25.8 22.5 24.5 23.8 24.5 25.5V30.5C24.5 32.2 25.8 33.5 27.5 33.5H34.5"
          stroke="#818cf8"
          strokeWidth="3"
          strokeLinecap="round"
        />

        {/* Glowing Circuit Node Accents */}
        <circle cx="24" cy="3" r="2" fill="#67e8f9" />
        <circle cx="34.5" cy="33.5" r="2" fill="#a5b4fc" />
      </svg>
      <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />
    </div>
  );
}

