"use client";

import React from "react";
import {
  ArrowRight,
  Layers,
  Zap,
  ChevronRight,
  TrendingUp,
} from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen overflow-hidden pt-28 pb-20 lg:pt-36 lg:pb-28 flex items-center">
      {/* === FUTURISTIC BACKGROUND & ABSTRACT 3D GEOMETRIC SHAPES === */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        {/* Adaptive Light/Dark Base + Subtle Tech Grid */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-50 via-cyan-50/20 to-slate-100 dark:from-[#040711] dark:via-[#040711] dark:to-[#040711] transition-colors duration-300" />
        <div className="absolute inset-0 bg-tech-grid opacity-70 dark:opacity-60 [mask-image:radial-gradient(ellipse_80%_70%_at_50%_35%,#000_55%,transparent_100%)]" />

        {/* Ambient Nebula Glows */}
        <div className="absolute -top-36 left-1/4 h-[520px] w-[520px] rounded-full bg-cyan-400/20 dark:bg-cyan-500/15 blur-[140px] animate-pulse-glow" />
        <div className="absolute top-1/3 right-10 h-[460px] w-[460px] rounded-full bg-indigo-400/20 dark:bg-indigo-600/20 blur-[150px] animate-pulse-glow" />
        <div className="absolute bottom-0 left-1/3 h-[380px] w-[600px] rounded-full bg-blue-400/15 dark:bg-blue-600/10 blur-[130px]" />

        {/* Subtle 3D Perspective Floor Grid at bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-64 overflow-hidden opacity-40 dark:opacity-30">
          <div className="perspective-grid h-[200%] w-full bg-tech-grid [mask-image:linear-gradient(to_bottom,transparent,black_40%,black)]" />
        </div>

        {/* Floating Abstract 3D Geometric Shapes (Top-Left Octahedron / Prism SVG) */}
        <div className="absolute top-32 left-[6%] hidden lg:block animate-float-slow opacity-60 dark:opacity-50">
          <svg
            width="120"
            height="120"
            viewBox="0 0 120 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <polygon
              points="60,8 110,42 90,104 30,104 10,42"
              stroke="url(#cyanGrad1)"
              strokeWidth="1.2"
              fill="rgba(6, 182, 212, 0.04)"
            />
            <line
              x1="60"
              y1="8"
              x2="60"
              y2="62"
              stroke="rgba(14, 165, 233, 0.45)"
              strokeWidth="1"
            />
            <line
              x1="110"
              y1="42"
              x2="60"
              y2="62"
              stroke="rgba(14, 165, 233, 0.45)"
              strokeWidth="1"
            />
            <line
              x1="10"
              y1="42"
              x2="60"
              y2="62"
              stroke="rgba(14, 165, 233, 0.45)"
              strokeWidth="1"
            />
            <line
              x1="90"
              y1="104"
              x2="60"
              y2="62"
              stroke="rgba(99, 102, 241, 0.45)"
              strokeWidth="1"
            />
            <line
              x1="30"
              y1="104"
              x2="60"
              y2="62"
              stroke="rgba(99, 102, 241, 0.45)"
              strokeWidth="1"
            />
            <circle cx="60" cy="62" r="3" fill="#06b6d4" />
            <circle cx="60" cy="8" r="2.5" fill="#0284c7" />
            <defs>
              <linearGradient id="cyanGrad1" x1="0" y1="0" x2="120" y2="120">
                <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#6366f1" stopOpacity="0.3" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Floating 3D Isometric Ring / Hex Node (Bottom Right background) */}
        <div className="absolute bottom-20 right-[8%] hidden md:block animate-float-medium opacity-50 dark:opacity-40">
          <svg
            width="160"
            height="160"
            viewBox="0 0 160 160"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <ellipse
              cx="80"
              cy="80"
              rx="70"
              ry="32"
              transform="rotate(-28 80 80)"
              stroke="url(#ringGrad)"
              strokeWidth="1.5"
              strokeDasharray="6 6"
            />
            <ellipse
              cx="80"
              cy="80"
              rx="52"
              ry="22"
              transform="rotate(24 80 80)"
              stroke="rgba(14,165,233,0.45)"
              strokeWidth="1"
            />
            <defs>
              <linearGradient id="ringGrad" x1="0" y1="0" x2="160" y2="160">
                <stop offset="0%" stopColor="#0284c7" />
                <stop offset="100%" stopColor="#6366f1" stopOpacity="0.2" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>

      {/* === MAIN HERO CONTENT CONTAINER === */}
      <div className="mx-auto max-w-7xl px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-12">
          {/* LEFT COLUMN: Copy, Value Proposition, CTAs, Trust Metrics */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Futuristic Eyebrow Badge */}
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-cyan-500/35 bg-cyan-500/10 dark:bg-cyan-950/30 px-4 py-1.5 backdrop-blur-md shadow-[0_0_20px_rgba(6,182,212,0.15)]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-500 dark:bg-cyan-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-500 dark:bg-cyan-400" />
              </span>
              <span className="text-xs font-semibold uppercase tracking-widest text-cyan-700 dark:text-cyan-300">
                Tech Canvix • Next-Gen Digital Engineering
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl xl:text-[3.85rem] xl:leading-[1.12]">
              Accelerate Your Business with{" "}
              <span className="bg-gradient-to-r from-cyan-600 via-sky-600 to-indigo-600 dark:from-cyan-300 dark:via-sky-400 dark:to-indigo-400 bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(56,189,248,0.2)]">
                Next-Gen Technology.
              </span>
            </h1>

            {/* Subheadline */}
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-600 dark:text-slate-300 sm:text-xl font-normal">
              From rapid No-Code MVPs for startups to complex Application
              Modernization for enterprises, we build scalable software, apps,
              and digital marketing engines.
            </p>

            {/* Primary & Secondary Action Buttons */}
            <div className="mt-10 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
              {/* Primary Button: Book a Consultation */}
              <a
                href="#consultation"
                className="group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-xl bg-gradient-to-r from-cyan-500 via-sky-500 to-indigo-600 px-8 py-4 text-base font-semibold text-white shadow-[0_0_30px_rgba(6,182,212,0.4)] transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_45px_rgba(6,182,212,0.65)] active:scale-[0.99]"
              >
                <span className="relative z-10">Book a Consultation</span>
                <ArrowRight className="relative z-10 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              </a>

              {/* Secondary Button: Explore Services */}
              <a
                href="#services"
                className="group inline-flex items-center justify-center gap-2.5 rounded-xl border border-slate-300 dark:border-slate-700/80 bg-white/80 dark:bg-slate-900/60 px-8 py-4 text-base font-semibold text-slate-800 dark:text-slate-200 backdrop-blur-md transition-all duration-300 hover:border-cyan-500/60 hover:bg-cyan-50/50 dark:hover:bg-slate-800/80 hover:text-slate-900 dark:hover:text-white hover:shadow-[0_0_25px_rgba(34,211,238,0.2)]"
              >
                <span>Explore Services</span>
                <ChevronRight className="h-4 w-4 text-cyan-600 dark:text-cyan-400 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </div>

            {/* Conversion Trust Bar / Key Metrics */}
            <div className="mt-14 grid grid-cols-3 gap-6 border-t border-slate-200 dark:border-white/10 pt-8 w-full max-w-xl">
              <div>
                <div className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white flex items-baseline gap-1">
                  <span>3x</span>
                  <span className="text-cyan-600 dark:text-cyan-400 text-lg">
                    Faster
                  </span>
                </div>
                <p className="mt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                  MVP & Product Launch Velocity
                </p>
              </div>
              <div className="border-l border-slate-200 dark:border-white/10 pl-6">
                <div className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white flex items-baseline gap-1">
                  <span>99.9%</span>
                </div>
                <p className="mt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                  Cloud-Native Uptime Architecture
                </p>
              </div>
              <div className="border-l border-slate-200 dark:border-white/10 pl-6">
                <div className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white flex items-baseline gap-1">
                  <span>150</span>
                  <span className="text-indigo-600 dark:text-indigo-400">+</span>
                </div>
                <p className="mt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                  Enterprise & Startup Deployments
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Interactive 3D Tech Sculpture & Holographic Cards */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            <div className="relative w-full max-w-[480px] aspect-square flex items-center justify-center">
              {/* Outer Rotating Orbital Ring */}
              <div className="absolute inset-4 rounded-full border border-dashed border-cyan-500/40 dark:border-cyan-500/25 animate-spin-slow" />
              <div className="absolute inset-12 rounded-full border border-indigo-500/30 dark:border-indigo-500/20" />

              {/* Core Radial Backlight */}
              <div className="absolute h-64 w-64 rounded-full bg-gradient-to-tr from-cyan-400/30 via-indigo-400/25 to-purple-400/20 dark:from-cyan-500/25 dark:via-indigo-500/25 dark:to-purple-500/20 blur-3xl" />

              {/* Central 3D Isometric Geometric Tech Core */}
              <div className="relative z-10 flex flex-col items-center justify-center animate-float-slow">
                <svg
                  viewBox="0 0 360 360"
                  className="h-72 w-72 sm:h-80 sm:w-80 drop-shadow-[0_0_35px_rgba(6,182,212,0.3)]"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    <linearGradient
                      id="cubeTop"
                      x1="180"
                      y1="40"
                      x2="180"
                      y2="180"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.45" />
                      <stop offset="100%" stopColor="#0284c7" stopOpacity="0.15" />
                    </linearGradient>
                    <linearGradient
                      id="cubeLeft"
                      x1="60"
                      y1="110"
                      x2="180"
                      y2="310"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.35" />
                      <stop offset="100%" stopColor="#1e1b4b" stopOpacity="0.45" />
                    </linearGradient>
                    <linearGradient
                      id="cubeRight"
                      x1="300"
                      y1="110"
                      x2="180"
                      y2="310"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop offset="0%" stopColor="#6366f1" stopOpacity="0.4" />
                      <stop offset="100%" stopColor="#0f172a" stopOpacity="0.55" />
                    </linearGradient>
                    <linearGradient
                      id="edgeGlow"
                      x1="60"
                      y1="40"
                      x2="300"
                      y2="310"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop offset="0%" stopColor="#06b6d4" />
                      <stop offset="50%" stopColor="#0284c7" />
                      <stop offset="100%" stopColor="#6366f1" />
                    </linearGradient>
                  </defs>

                  <polygon
                    points="180,25 315,102 315,258 180,335 45,258 45,102"
                    stroke="url(#edgeGlow)"
                    strokeWidth="1.5"
                    strokeOpacity="0.5"
                    fill="rgba(15, 23, 42, 0.75)"
                  />

                  <polygon
                    points="180,68 278,124 180,180 82,124"
                    fill="url(#cubeTop)"
                    stroke="#67e8f9"
                    strokeWidth="1.75"
                  />
                  <polygon
                    points="82,124 180,180 180,292 82,236"
                    fill="url(#cubeLeft)"
                    stroke="#38bdf8"
                    strokeWidth="1.75"
                  />
                  <polygon
                    points="278,124 180,180 180,292 278,236"
                    fill="url(#cubeRight)"
                    stroke="#818cf8"
                    strokeWidth="1.75"
                  />

                  <polygon
                    points="180,115 230,144 180,173 130,144"
                    fill="rgba(34, 211, 238, 0.25)"
                    stroke="#a5f3fc"
                    strokeWidth="1.2"
                  />
                  <polygon
                    points="130,144 180,173 180,230 130,201"
                    fill="rgba(56, 189, 248, 0.18)"
                    stroke="#38bdf8"
                    strokeWidth="1.2"
                  />
                  <polygon
                    points="230,144 180,173 180,230 230,201"
                    fill="rgba(99, 102, 241, 0.22)"
                    stroke="#818cf8"
                    strokeWidth="1.2"
                  />

                  <line
                    x1="180"
                    y1="25"
                    x2="180"
                    y2="68"
                    stroke="#22d3ee"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                  />
                  <line
                    x1="315"
                    y1="102"
                    x2="278"
                    y2="124"
                    stroke="#38bdf8"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                  />
                  <line
                    x1="45"
                    y1="102"
                    x2="82"
                    y2="124"
                    stroke="#38bdf8"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                  />
                  <line
                    x1="180"
                    y1="335"
                    x2="180"
                    y2="292"
                    stroke="#818cf8"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                  />

                  <circle cx="180" cy="68" r="5" fill="#67e8f9" />
                  <circle cx="278" cy="124" r="4.5" fill="#38bdf8" />
                  <circle cx="82" cy="124" r="4.5" fill="#38bdf8" />
                  <circle cx="180" cy="180" r="6" fill="#ffffff" />
                  <circle cx="180" cy="292" r="4.5" fill="#818cf8" />
                  <circle cx="278" cy="236" r="4" fill="#818cf8" />
                  <circle cx="82" cy="236" r="4" fill="#38bdf8" />
                </svg>
              </div>

              {/* Floating Glassmorphic Telemetry Pill 1: Top Left */}
              <div className="absolute top-6 left-0 sm:-left-4 z-20 flex items-center gap-3 rounded-2xl border border-cyan-500/30 bg-white/90 dark:bg-slate-900/80 px-4 py-3 backdrop-blur-xl shadow-[0_10px_30px_rgba(0,0,0,0.12),0_0_20px_rgba(34,211,238,0.15)] animate-float-medium">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-600 dark:text-cyan-400">
                  <Zap className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-900 dark:text-white">
                    Rapid No-Code MVP
                  </p>
                  <p className="text-[11px] text-cyan-700 dark:text-cyan-300/80">
                    Launch in 2–4 Weeks
                  </p>
                </div>
              </div>

              {/* Floating Glassmorphic Telemetry Pill 2: Bottom Right */}
              <div className="absolute bottom-8 right-0 sm:-right-4 z-20 flex items-center gap-3 rounded-2xl border border-indigo-500/30 bg-white/90 dark:bg-slate-900/80 px-4 py-3 backdrop-blur-xl shadow-[0_10px_30px_rgba(0,0,0,0.12),0_0_20px_rgba(99,102,241,0.2)] animate-float-slow">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-600 dark:text-indigo-400">
                  <Layers className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-900 dark:text-white">
                    Legacy Modernization
                  </p>
                  <p className="text-[11px] text-indigo-700 dark:text-indigo-300/80">
                    Cloud-Native Microservices
                  </p>
                </div>
              </div>

              {/* Floating Glassmorphic Telemetry Pill 3: Bottom Left */}
              <div className="absolute bottom-16 left-2 sm:-left-2 z-20 hidden sm:flex items-center gap-2.5 rounded-xl border border-emerald-500/30 bg-white/90 dark:bg-slate-900/80 px-3.5 py-2 backdrop-blur-xl shadow-lg">
                <TrendingUp className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                <span className="text-xs font-medium text-slate-800 dark:text-slate-200">
                  B2B Demand Engine{" "}
                  <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                    +240%
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
