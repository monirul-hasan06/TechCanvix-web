"use client";

import React from "react";
import {
  Globe2,
  Mail,
  MapPin,
  ExternalLink,
  CheckCircle2,
  Sparkles,
  Code2,
  Gamepad2,
  Lightbulb,
  Rocket,
} from "lucide-react";
import TechCanvixLogo from "./TechCanvixLogo";
import { OFFICIAL_EMAIL } from "@/data/site";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative scroll-mt-28 py-24 sm:py-32 overflow-hidden border-t border-slate-200 dark:border-white/[0.06]"
    >
      {/* Ambient Background Glow */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-1/3 right-1/4 h-[400px] w-[400px] rounded-full bg-emerald-500/10 blur-[150px]" />
        <div className="absolute bottom-10 left-1/4 h-[350px] w-[350px] rounded-full bg-teal-500/10 blur-[140px]" />
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Full-Width Official TechCanvix Banner Card */}
        <div className="mb-16 overflow-hidden rounded-3xl border border-emerald-500/35 bg-[#030906] shadow-[0_0_55px_rgba(5,214,108,0.18)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7">
              <img
                src="/techcanvix-banner.jpg"
                alt="TechCanvix Official Banner — Learn, Create, Upgrade"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-5 p-8 sm:p-10 flex flex-col justify-between bg-gradient-to-br from-[#04120b] to-[#020805] text-white">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-[#1eff2e]/40 bg-[#1eff2e]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.2em] text-[#4dff69]">
                  LEARN • CREATE • UPGRADE
                </div>
                <h3 className="mt-4 text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                  We are{" "}
                  <span className="bg-gradient-to-r from-[#1eff2e] via-[#05d66c] to-[#00938a] bg-clip-text text-transparent">
                    TechCanvix
                  </span>{" "}
                  Team.
                </h3>
                <p className="mt-2 text-sm sm:text-base text-slate-300 leading-relaxed">
                  We try to build creative tech projects — combining modern web
                  engineering, interactive game development, and innovative
                  software solutions that turn ambitious ideas into real impact.
                </p>

                <div className="mt-6 grid grid-cols-2 gap-3 text-xs">
                  <div className="rounded-xl border border-emerald-500/25 bg-emerald-950/30 p-3">
                    <Code2 className="h-4 w-4 text-[#1eff2e] mb-1" />
                    <p className="font-bold text-white">Web Development</p>
                    <p className="text-slate-400 text-[11px]">
                      Modern & Responsive
                    </p>
                  </div>
                  <div className="rounded-xl border border-emerald-500/25 bg-emerald-950/30 p-3">
                    <Gamepad2 className="h-4 w-4 text-[#1eff2e] mb-1" />
                    <p className="font-bold text-white">Game Development</p>
                    <p className="text-slate-400 text-[11px]">
                      Fun & Interactive
                    </p>
                  </div>
                  <div className="rounded-xl border border-emerald-500/25 bg-emerald-950/30 p-3">
                    <Lightbulb className="h-4 w-4 text-[#1eff2e] mb-1" />
                    <p className="font-bold text-white">Creative Projects</p>
                    <p className="text-slate-400 text-[11px]">
                      Ideas that Inspire
                    </p>
                  </div>
                  <div className="rounded-xl border border-emerald-500/25 bg-emerald-950/30 p-3">
                    <Rocket className="h-4 w-4 text-[#1eff2e] mb-1" />
                    <p className="font-bold text-white">Innovative Solutions</p>
                    <p className="text-slate-400 text-[11px]">
                      Real-World Impact
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-emerald-500/20 flex flex-col items-start gap-3 text-xs">
                <a
                  href={`mailto:${OFFICIAL_EMAIL}`}
                  className="inline-flex min-w-0 items-center gap-2 text-emerald-300 hover:text-white font-semibold"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#1eff2e]" />
                  <span className="break-all">{OFFICIAL_EMAIL}</span>
                </a>
                <a
                  href="https://web.facebook.com/techcanvix"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-emerald-300 hover:text-white font-semibold"
                >
                  <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#1eff2e] text-slate-950 font-bold text-[10px]">
                    f
                  </span>
                  <span>/TechCanvix</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 items-center">
          {/* Left Column: Agency Story & Mission */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-emerald-700 dark:text-[#4dff69]">
              <Sparkles className="h-3.5 w-3.5" />
              About TechCanvix
            </div>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl lg:text-5xl">
              Where Engineering Precision Meets{" "}
              <span className="bg-gradient-to-r from-[#16db2b] via-[#05c46b] to-[#00938a] bg-clip-text text-transparent">
                Creative Innovation
              </span>
            </h2>

            <p className="mt-6 text-base sm:text-lg leading-relaxed text-slate-700 dark:text-slate-300">
              <strong className="text-slate-900 dark:text-white">
                TechCanvix
              </strong>{" "}
              is a next-generation software engineering, game development, and
              digital growth team headquartered in{" "}
              <span className="font-semibold text-emerald-700 dark:text-[#4dff69]">
                Dhaka, Bangladesh
              </span>
              , building scalable products for startups and enterprises
              worldwide.
            </p>

            {/* Core Pillars */}
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {[
                "Modern & Responsive Web Development",
                "Fun, Engaging & Interactive Game Development",
                "Rapid Startup MVP & Low-Code Acceleration",
                "Zero-Downtime Legacy App Modernization",
              ].map((pillar) => (
                <div
                  key={pillar}
                  className="flex items-center gap-3 rounded-xl border border-slate-200 dark:border-white/[0.07] bg-white/80 dark:bg-slate-900/50 px-4 py-3 shadow-sm dark:shadow-none"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-[#1eff2e]" />
                  <span className="text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200">
                    {pillar}
                  </span>
                </div>
              ))}
            </div>

            {/* Direct Social & Email Action Bar */}
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="https://web.facebook.com/techcanvix"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-5 py-3 text-sm font-semibold text-emerald-800 dark:text-[#4dff69] transition-all duration-300 hover:border-[#1eff2e] hover:bg-[#1eff2e] hover:text-slate-950 hover:shadow-[0_0_25px_rgba(30,255,46,0.3)]"
              >
                <svg
                  className="h-4 w-4 fill-current"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                </svg>
                <span>Follow /TechCanvix on Facebook</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>

              <a
                href={`mailto:${OFFICIAL_EMAIL}`}
                className="inline-flex max-w-full items-center gap-2.5 rounded-xl border border-teal-500/40 bg-teal-500/10 px-5 py-3 text-sm font-semibold text-teal-800 dark:text-teal-300 transition-all duration-300 hover:border-teal-400 hover:bg-teal-500 hover:text-white"
              >
                <Mail className="h-4 w-4 shrink-0" />
                <span className="break-all">{OFFICIAL_EMAIL}</span>
              </a>
            </div>
          </div>

          {/* Right Column: Official Brand Identity Card */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border border-emerald-500/35 bg-white dark:bg-gradient-to-b dark:from-slate-900/90 dark:via-slate-900/70 dark:to-slate-950 p-8 sm:p-10 backdrop-blur-xl shadow-[0_0_50px_rgba(5,214,108,0.12)]">
              <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-emerald-500/15 blur-3xl" />

              <div className="flex items-center gap-4">
                <TechCanvixLogo size={56} />
                <div>
                  <h3 className="text-2xl font-bold text-[#032b22] dark:text-white">
                    Tech
                    <span className="bg-gradient-to-r from-[#16e032] via-[#05c46b] to-[#00938a] bg-clip-text text-transparent">
                      Canvix
                    </span>
                  </h3>
                  <p className="text-xs font-bold uppercase tracking-widest text-emerald-700 dark:text-[#4dff69]">
                    LEARN • CREATE • UPGRADE
                  </p>
                </div>
              </div>

              <div className="mt-8 space-y-4 border-t border-slate-200 dark:border-white/10 pt-6">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 dark:border-white/10 bg-emerald-50 dark:bg-slate-950 text-emerald-600 dark:text-[#1eff2e]">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Official Inquiry & Support Email
                    </p>
                    <a
                      href={`mailto:${OFFICIAL_EMAIL}`}
                      className="block break-all text-sm font-semibold text-slate-900 dark:text-white hover:text-emerald-600 dark:hover:text-[#1eff2e] transition-colors"
                    >
                      {OFFICIAL_EMAIL}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 dark:border-white/10 bg-emerald-50 dark:bg-slate-950 text-emerald-600 dark:text-[#1eff2e]">
                    <Globe2 className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Official Facebook Page
                    </p>
                    <a
                      href="https://web.facebook.com/techcanvix"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-semibold text-slate-900 dark:text-white hover:text-emerald-600 dark:hover:text-[#1eff2e] transition-colors inline-flex items-center gap-1.5"
                    >
                      <span>facebook.com/TechCanvix</span>
                      <ExternalLink className="h-3 w-3 text-emerald-600 dark:text-[#1eff2e]" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 dark:border-white/10 bg-teal-50 dark:bg-slate-950 text-teal-600 dark:text-teal-400">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Engineering Hub & Delivery
                    </p>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      Mirpur, Dhaka, Bangladesh • Global Remote
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 rounded-2xl border border-emerald-500/25 bg-emerald-50/70 dark:bg-emerald-950/20 p-4">
                <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  <span className="font-semibold text-emerald-700 dark:text-[#4dff69]">
                    Instant Gmail Notification:
                  </span>{" "}
                  Every consultation request submitted on this site is routed
                  directly to{" "}
                  <span className="underline decoration-emerald-500/50 font-medium text-slate-900 dark:text-white break-all">
                    {OFFICIAL_EMAIL}
                  </span>{" "}
                  so our team can respond immediately.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
