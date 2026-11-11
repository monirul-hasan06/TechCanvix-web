"use client";

import React from "react";
import {
  Globe2,
  Mail,
  MapPin,
  ExternalLink,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import TechCanvixLogo from "./TechCanvixLogo";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative py-24 sm:py-32 overflow-hidden border-t border-slate-200 dark:border-white/[0.06]"
    >
      {/* Ambient Background Glow */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-1/3 right-1/4 h-[400px] w-[400px] rounded-full bg-cyan-500/10 blur-[150px]" />
        <div className="absolute bottom-10 left-1/4 h-[350px] w-[350px] rounded-full bg-indigo-500/10 blur-[140px]" />
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 items-center">
          {/* Left Column: Agency Story & Mission */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-cyan-700 dark:text-cyan-300">
              <Sparkles className="h-3.5 w-3.5" />
              About Tech Canvix
            </div>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl lg:text-5xl">
              Where Engineering Precision Meets{" "}
              <span className="bg-gradient-to-r from-cyan-600 via-sky-600 to-indigo-600 dark:from-cyan-300 dark:via-sky-400 dark:to-indigo-400 bg-clip-text text-transparent">
                Digital Innovation
              </span>
            </h2>

            <p className="mt-6 text-base sm:text-lg leading-relaxed text-slate-700 dark:text-slate-300">
              <strong className="text-slate-900 dark:text-white">
                Tech Canvix
              </strong>{" "}
              is a next-generation software engineering and digital growth
              agency headquartered in{" "}
              <span className="font-semibold text-cyan-700 dark:text-cyan-300">
                Dhaka, Bangladesh
              </span>
              , serving ambitious startups and enterprise partners worldwide.
            </p>

            <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-400">
              Think of us as your digital canvas for scalable technology. Whether
              you need to launch a rapid No-Code/Low-Code MVP in weeks, modernize
              complex legacy applications into cloud-native architectures, build
              cross-platform web/mobile/desktop & gaming experiences, or scale a
              predictable B2B demand generation engine — our engineers and growth
              strategists deliver measurable impact.
            </p>

            {/* Core Pillars */}
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {[
                "Full-Lifecycle Software & Database Engineering",
                "Rapid Startup MVP & Low-Code Acceleration",
                "Zero-Downtime Legacy App Modernization",
                "Technical SEO & Full-Funnel B2B Demand Gen",
              ].map((pillar) => (
                <div
                  key={pillar}
                  className="flex items-center gap-3 rounded-xl border border-slate-200 dark:border-white/[0.07] bg-white/80 dark:bg-slate-900/50 px-4 py-3 shadow-sm dark:shadow-none"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-cyan-600 dark:text-cyan-400" />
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
                className="inline-flex items-center gap-2.5 rounded-xl border border-blue-500/40 bg-blue-500/10 px-5 py-3 text-sm font-semibold text-blue-700 dark:text-blue-300 transition-all duration-300 hover:border-blue-500 hover:bg-blue-600 hover:text-white dark:hover:bg-blue-500/20 dark:hover:text-white hover:shadow-[0_0_25px_rgba(59,130,246,0.3)]"
              >
                <svg
                  className="h-4 w-4 fill-current"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                </svg>
                <span>Follow Tech Canvix on Facebook</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>

              <a
                href="mailto:techcanvix@gmail.com"
                className="inline-flex items-center gap-2.5 rounded-xl border border-cyan-500/40 bg-cyan-500/10 px-5 py-3 text-sm font-semibold text-cyan-700 dark:text-cyan-300 transition-all duration-300 hover:border-cyan-500 hover:bg-cyan-600 hover:text-white dark:hover:bg-cyan-500/20 dark:hover:text-white"
              >
                <Mail className="h-4 w-4" />
                <span>techcanvix@gmail.com</span>
              </a>
            </div>
          </div>

          {/* Right Column: Official Brand Identity Card */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border border-cyan-500/35 bg-white dark:bg-gradient-to-b dark:from-slate-900/90 dark:via-slate-900/70 dark:to-slate-950 p-8 sm:p-10 backdrop-blur-xl shadow-[0_0_50px_rgba(6,182,212,0.12)]">
              <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-cyan-500/15 blur-3xl" />

              <div className="flex items-center gap-4">
                <TechCanvixLogo size={56} />
                <div>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                    Tech{" "}
                    <span className="bg-gradient-to-r from-cyan-600 to-indigo-600 dark:from-cyan-400 dark:to-indigo-400 bg-clip-text text-transparent">
                      Canvix
                    </span>
                  </h3>
                  <p className="text-xs font-medium uppercase tracking-widest text-cyan-700 dark:text-cyan-400/90">
                    Software • Apps • Growth Agency
                  </p>
                </div>
              </div>

              <div className="mt-8 space-y-4 border-t border-slate-200 dark:border-white/10 pt-6">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 dark:border-white/10 bg-cyan-50 dark:bg-slate-950 text-cyan-600 dark:text-cyan-400">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Official Inquiry & Support Email
                    </p>
                    <a
                      href="mailto:techcanvix@gmail.com"
                      className="text-sm font-semibold text-slate-900 dark:text-white hover:text-cyan-600 dark:hover:text-cyan-300 transition-colors"
                    >
                      techcanvix@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 dark:border-white/10 bg-blue-50 dark:bg-slate-950 text-blue-600 dark:text-blue-400">
                    <Globe2 className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      Official Community & Updates
                    </p>
                    <a
                      href="https://web.facebook.com/techcanvix"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-semibold text-slate-900 dark:text-white hover:text-cyan-600 dark:hover:text-cyan-300 transition-colors inline-flex items-center gap-1.5"
                    >
                      <span>facebook.com/techcanvix</span>
                      <ExternalLink className="h-3 w-3 text-cyan-600 dark:text-cyan-400" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 dark:border-white/10 bg-indigo-50 dark:bg-slate-950 text-indigo-600 dark:text-indigo-400">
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

              <div className="mt-8 rounded-2xl border border-cyan-500/25 bg-cyan-50/70 dark:bg-cyan-950/20 p-4">
                <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  <span className="font-semibold text-cyan-700 dark:text-cyan-300">
                    Instant Gmail Notification:
                  </span>{" "}
                  Every consultation request submitted on this site is routed
                  directly to{" "}
                  <span className="underline decoration-cyan-500/50 font-medium text-slate-900 dark:text-white">
                    techcanvix@gmail.com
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
