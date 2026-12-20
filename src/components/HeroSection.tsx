"use client";

import React from "react";
import {
  ArrowRight,
  ChevronRight,
  Code2,
  Gamepad2,
  Lightbulb,
  Rocket,
  Mail,
} from "lucide-react";
import { OFFICIAL_EMAIL } from "@/data/site";

const BANNER_PILLARS = [
  {
    title: "WEB DEVELOPMENT",
    subtitle: "Modern & Responsive Web Solutions",
    icon: Code2,
  },
  {
    title: "GAME DEVELOPMENT",
    subtitle: "Fun, Engaging & Interactive Games",
    icon: Gamepad2,
  },
  {
    title: "CREATIVE PROJECTS",
    subtitle: "Ideas that Inspire, Solutions that Work",
    icon: Lightbulb,
  },
  {
    title: "INNOVATIVE SOLUTIONS",
    subtitle: "Turning Ideas into Real Impact",
    icon: Rocket,
  },
];

export default function HeroSection() {
  return (
    <section className="relative min-h-screen overflow-hidden pt-28 pb-20 lg:pt-36 lg:pb-28 flex items-center">
      {/* === DARK FUTURISTIC BACKGROUND & ABSTRACT 3D GEOMETRIC SHAPES === */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        {/* Adaptive Light/Dark Cyber-Emerald Base + Tech Grid */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-50 via-emerald-50/20 to-slate-100 dark:from-[#030806] dark:via-[#040d09] dark:to-[#030806] transition-colors duration-300" />
        <div className="absolute inset-0 bg-tech-grid opacity-75 dark:opacity-65 [mask-image:radial-gradient(ellipse_85%_75%_at_50%_35%,#000_55%,transparent_100%)]" />

        {/* Ambient Neon-Green & Teal Nebula Glows matching the Banner */}
        <div className="absolute -top-36 left-1/4 h-[520px] w-[520px] rounded-full bg-emerald-400/20 dark:bg-[#1eff2e]/12 blur-[140px] animate-pulse-glow" />
        <div className="absolute top-1/3 right-10 h-[480px] w-[480px] rounded-full bg-teal-400/20 dark:bg-[#00938a]/20 blur-[150px] animate-pulse-glow" />
        <div className="absolute bottom-0 left-1/3 h-[380px] w-[600px] rounded-full bg-cyan-400/15 dark:bg-emerald-600/10 blur-[130px]" />

        {/* Subtle 3D Perspective Floor Grid at bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-64 overflow-hidden opacity-40 dark:opacity-30">
          <div className="perspective-grid h-[200%] w-full bg-tech-grid [mask-image:linear-gradient(to_bottom,transparent,black_40%,black)]" />
        </div>

        {/* Floating Abstract 3D Geometric Hexagon / Prism (Top-Left) */}
        <div className="absolute top-32 left-[5%] hidden lg:block animate-float-slow opacity-60 dark:opacity-50">
          <svg
            width="120"
            height="120"
            viewBox="0 0 120 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <polygon
              points="60,8 110,36 110,84 60,112 10,84 10,36"
              stroke="url(#emeraldHexGrad)"
              strokeWidth="1.4"
              fill="rgba(5, 214, 108, 0.04)"
            />
            <line
              x1="60"
              y1="8"
              x2="60"
              y2="60"
              stroke="rgba(30, 255, 46, 0.4)"
              strokeWidth="1"
            />
            <line
              x1="110"
              y1="36"
              x2="60"
              y2="60"
              stroke="rgba(5, 214, 108, 0.4)"
              strokeWidth="1"
            />
            <line
              x1="10"
              y1="36"
              x2="60"
              y2="60"
              stroke="rgba(5, 214, 108, 0.4)"
              strokeWidth="1"
            />
            <line
              x1="60"
              y1="112"
              x2="60"
              y2="60"
              stroke="rgba(0, 147, 138, 0.45)"
              strokeWidth="1"
            />
            <circle cx="60" cy="60" r="3" fill="#1eff2e" />
            <circle cx="60" cy="8" r="2.5" fill="#05d66c" />
            <defs>
              <linearGradient
                id="emeraldHexGrad"
                x1="0"
                y1="0"
                x2="120"
                y2="120"
              >
                <stop offset="0%" stopColor="#1eff2e" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#00938a" stopOpacity="0.25" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>

      {/* === MAIN HERO CONTENT CONTAINER === */}
      <div className="mx-auto max-w-7xl px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* LEFT COLUMN: Copy, Value Proposition, CTAs, Banner Motto */}
          <div className="lg:col-span-6 flex flex-col items-start text-left">
            {/* Official Banner Motto Eyebrow: LEARN • CREATE • UPGRADE */}
            <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-emerald-500/40 bg-emerald-500/10 dark:bg-emerald-950/40 px-4 py-1.5 backdrop-blur-md shadow-[0_0_24px_rgba(30,255,46,0.18)]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#1eff2e] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#1eff2e]" />
              </span>
              <span className="text-xs font-bold uppercase tracking-[0.25em] text-emerald-800 dark:text-[#4dff69]">
                LEARN &nbsp;•&nbsp; CREATE &nbsp;•&nbsp; UPGRADE
              </span>
            </div>

            {/* Main Headline (Exact required copy) */}
            <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-[3.4rem] lg:leading-[1.12]">
              Accelerate Your Business with{" "}
              <span className="bg-gradient-to-r from-[#12c924] via-[#05b869] to-[#00938a] dark:from-[#1eff2e] dark:via-[#05d66c] dark:to-[#14e0d3] bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(5,214,108,0.25)]">
                Next-Gen Technology.
              </span>
            </h1>

            {/* Subheadline (Exact required copy) */}
            <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300 font-normal">
              From rapid No-Code MVPs for startups to complex Application
              Modernization for enterprises, we build scalable software, apps,
              and digital marketing engines.
            </p>

            {/* Official Banner Team Callout Box */}
            <div className="mt-6 inline-flex flex-col sm:flex-row sm:items-center gap-2 rounded-2xl border border-emerald-500/35 bg-white/80 dark:bg-[#06140e]/85 px-5 py-3.5 backdrop-blur-md shadow-[0_0_25px_rgba(5,214,108,0.1)]">
              <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
                We are{" "}
                <span className="font-bold text-emerald-600 dark:text-[#1eff2e]">
                  TechCanvix
                </span>{" "}
                Team. We try to build creative tech projects.
              </p>
            </div>

            {/* Primary & Secondary Action Buttons */}
            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
              {/* Primary Button: Book a Consultation */}
              <a
                href="#consultation"
                className="group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-xl bg-gradient-to-r from-[#16db2b] via-[#05c46b] to-[#00938a] px-8 py-4 text-base font-bold text-slate-950 shadow-[0_0_30px_rgba(30,255,46,0.35)] transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_45px_rgba(30,255,46,0.55)] active:scale-[0.99]"
              >
                <span className="relative z-10">Book a Consultation</span>
                <ArrowRight className="relative z-10 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              </a>

              {/* Secondary Button: Explore Services */}
              <a
                href="#services"
                className="group inline-flex items-center justify-center gap-2.5 rounded-xl border border-slate-300 dark:border-emerald-500/35 bg-white/85 dark:bg-slate-900/70 px-8 py-4 text-base font-semibold text-slate-800 dark:text-slate-200 backdrop-blur-md transition-all duration-300 hover:border-emerald-500 dark:hover:border-[#1eff2e]/70 hover:bg-emerald-50/50 dark:hover:bg-emerald-950/40 hover:text-slate-900 dark:hover:text-white hover:shadow-[0_0_25px_rgba(5,214,108,0.2)]"
              >
                <span>Explore Services</span>
                <ChevronRight className="h-4 w-4 text-emerald-600 dark:text-[#1eff2e] transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </div>

            {/* Direct Contact Strip from Banner */}
            <div className="mt-8 flex flex-wrap items-center gap-5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              <a
                href={`mailto:${OFFICIAL_EMAIL}`}
                className="inline-flex min-w-0 items-center gap-2 font-medium hover:text-emerald-600 dark:hover:text-[#1eff2e] transition-colors"
              >
                <Mail className="h-4 w-4 shrink-0 text-emerald-600 dark:text-[#1eff2e]" />
                <span className="break-all">{OFFICIAL_EMAIL}</span>
              </a>
              <span className="text-slate-300 dark:text-slate-700">|</span>
              <a
                href="https://web.facebook.com/techcanvix"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 font-medium hover:text-emerald-600 dark:hover:text-[#1eff2e] transition-colors"
              >
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#1eff2e] text-slate-950 font-bold text-xs">
                  f
                </span>
                <span>/TechCanvix</span>
              </a>
            </div>
          </div>

          {/* RIGHT COLUMN: Official TechCanvix Banner Showcase + 4 Core Pillars */}
          <div className="lg:col-span-6 relative flex flex-col gap-5">
            {/* Glowing 3D Framed Official Banner */}
            <div className="group relative overflow-hidden rounded-2xl border-2 border-emerald-500/50 dark:border-[#1eff2e]/45 bg-[#030906] shadow-[0_20px_60px_-15px_rgba(5,214,108,0.35)] transition-all duration-500 hover:border-[#1eff2e] hover:shadow-[0_20px_70px_-10px_rgba(30,255,46,0.5)]">
              {/* Top glowing laser line */}
              <div className="pointer-events-none absolute inset-x-10 top-0 z-10 h-[2px] bg-gradient-to-r from-transparent via-[#1eff2e] to-transparent" />

              {/* Official Uploaded TechCanvix Banner Image */}
              <img
                src="/techcanvix-banner.jpg"
                alt="TechCanvix — Learn, Create, Upgrade | Web Development, Game Development, Creative Projects, Innovative Solutions"
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-[1.02]"
              />

              {/* Subtle bottom gradient bar */}
              <div className="flex items-center justify-between border-t border-emerald-500/30 bg-[#04100a]/95 px-4 py-2.5 text-[11px] font-medium text-emerald-300">
                <span className="inline-flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#1eff2e] animate-pulse" />
                  OFFICIAL TECHCANVIX SHOWCASE
                </span>
                <span className="font-mono text-emerald-400/90">
                  SOMETHING EXCITING IS COMING SOON!
                </span>
              </div>
            </div>

            {/* 4 Hexagonal Core Pillars from the Official Banner */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {BANNER_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="group flex items-center gap-3.5 rounded-xl border border-slate-200 dark:border-emerald-500/25 bg-white/90 dark:bg-[#06140e]/80 p-3.5 backdrop-blur-xl transition-all duration-300 hover:border-emerald-500 dark:hover:border-[#1eff2e]/70 hover:shadow-[0_0_25px_rgba(30,255,46,0.18)]"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-emerald-500/40 bg-emerald-500/10 text-emerald-600 dark:text-[#1eff2e] transition-transform duration-300 group-hover:scale-110">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-xs font-extrabold tracking-wider text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-[#1eff2e] transition-colors">
                        {pillar.title}
                      </h3>
                      <p className="text-[11px] text-slate-600 dark:text-slate-400">
                        {pillar.subtitle}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
