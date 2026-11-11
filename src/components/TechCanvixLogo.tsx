import React from "react";

interface TechCanvixLogoProps {
  className?: string;
  size?: number;
}

/**
 * Official TechCanvix "TC" Logo (Pixelated Lightning "T" + Interlocking Geometric "C")
 */
export default function TechCanvixLogo({
  className = "",
  size = 42,
}: TechCanvixLogoProps) {
  return (
    <div
      className={`relative inline-flex items-center justify-center rounded-xl border border-emerald-500/35 bg-white dark:bg-slate-900/95 shadow-[0_0_22px_rgba(5,214,108,0.22)] transition-all duration-300 group-hover:border-emerald-400/70 group-hover:shadow-[0_0_30px_rgba(5,214,108,0.4)] ${className}`}
      style={{ width: size, height: size }}
    >
      <svg
        viewBox="12 10 76 70"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-[82%] w-[82%]"
      >
        <defs>
          <linearGradient
            id="tcLogoGreenTeal"
            x1="58"
            y1="14"
            x2="28"
            y2="78"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#1eff2e" />
            <stop offset="45%" stopColor="#05d66c" />
            <stop offset="100%" stopColor="#00938a" />
          </linearGradient>
        </defs>

        {/* Digital Dispersing Pixel Squares (Left of T) */}
        <rect
          x="27.5"
          y="31.5"
          width="4.2"
          height="4.2"
          rx="0.5"
          fill="url(#tcLogoGreenTeal)"
        />
        <rect
          x="21"
          y="36.2"
          width="4"
          height="4"
          rx="0.5"
          fill="url(#tcLogoGreenTeal)"
        />
        <rect
          x="17"
          y="42"
          width="2.8"
          height="2.8"
          rx="0.4"
          fill="url(#tcLogoGreenTeal)"
        />
        <rect
          x="22.8"
          y="43.5"
          width="4.2"
          height="4.2"
          rx="0.5"
          fill="url(#tcLogoGreenTeal)"
        />
        <rect
          x="19.8"
          y="48.8"
          width="3"
          height="3"
          rx="0.4"
          fill="url(#tcLogoGreenTeal)"
        />
        <rect
          x="24.5"
          y="53.5"
          width="2.8"
          height="2.8"
          rx="0.4"
          fill="url(#tcLogoGreenTeal)"
        />

        {/* Lightning-Bolt "T" with Pixelated Left Edge */}
        <path
          d="M 26 17
             L 70 17
             L 62.5 29
             L 50.5 29
             L 38.5 48
             L 46.8 48
             L 32.2 74
             L 32.2 56.5
             L 29.8 56.5
             L 29.8 51.8
             L 26.5 51.8
             L 26.5 47.5
             L 29.8 47.5
             L 29.8 43.5
             L 26.5 43.5
             L 26.5 39.2
             L 30.5 39.2
             L 37.2 29
             L 19.5 29
             Z"
          fill="url(#tcLogoGreenTeal)"
        />

        {/* Interlocking Geometric "C" (Dark Forest Teal in Light Mode, Crisp Mint-White in Dark Mode) */}
        <path
          d="M 42.2 46
             C 46.5 35.5, 54.5 30, 65 30
             L 83 30
             L 76 40.5
             L 63 40.5
             C 56 40.5, 52 45.2, 52 52
             C 52 58.8, 56 63.5, 63 63.5
             L 79 63.5
             L 72 74
             L 61.5 74
             C 51 74, 44.5 67.5, 43.5 57.5
             L 50.2 46
             Z"
          className="fill-[#032b22] dark:fill-[#e2f8f0]"
        />
      </svg>
    </div>
  );
}
