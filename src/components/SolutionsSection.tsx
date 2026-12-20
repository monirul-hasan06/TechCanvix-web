"use client";

import React from "react";
import { Rocket, Building2, CheckCircle2, ArrowRight } from "lucide-react";

export default function SolutionsSection() {
  return (
    <section
      id="solutions"
      className="relative scroll-mt-28 py-24 sm:py-32 overflow-hidden border-t border-slate-200 dark:border-white/[0.06]"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-1/3 left-10 h-[380px] w-[380px] rounded-full bg-cyan-500/10 blur-[140px]" />
        <div className="absolute bottom-1/4 right-10 h-[400px] w-[400px] rounded-full bg-indigo-600/10 blur-[150px]" />
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-indigo-700 dark:text-indigo-300">
            Tailored Execution Tracks
          </div>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl lg:text-5xl">
            Built for{" "}
            <span className="bg-gradient-to-r from-cyan-600 to-indigo-600 dark:from-cyan-300 dark:to-indigo-400 bg-clip-text text-transparent">
              Ambitious Startups
            </span>{" "}
            &{" "}
            <span className="bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400 bg-clip-text text-transparent">
              Global Enterprises
            </span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-400">
            Two specialized engineering tracks designed around your stage of
            growth, timeline, and technical complexity.
          </p>
        </div>

        {/* Dual Track Cards */}
        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Track 1: Startups / Rapid No-Code & Low-Code MVPs */}
          <div className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-cyan-500/35 bg-white/90 dark:bg-gradient-to-b dark:from-slate-900/90 dark:via-slate-900/60 dark:to-slate-950/90 p-8 sm:p-10 backdrop-blur-xl transition-all duration-500 hover:border-cyan-500 dark:hover:border-cyan-400/80 hover:shadow-[0_0_45px_-10px_rgba(6,182,212,0.35)]">
            <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-cyan-500/15 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />

            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-semibold text-cyan-700 dark:text-cyan-300">
                  <Rocket className="h-3.5 w-3.5" />
                  For Startups & New Ventures
                </span>
                <span className="font-mono text-xs text-cyan-700 dark:text-cyan-400/80">
                  2–6 WEEKS DELIVERY
                </span>
              </div>

              <h3 className="mt-6 text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                Rapid No-Code & Hybrid MVP Launchpad
              </h3>
              <p className="mt-3 text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
                Skip 6-month development cycles. We combine visual low-code
                speed with custom code extensibility so you can onboard real
                users, validate revenue, and pitch investors in weeks.
              </p>

              <ul className="mt-8 space-y-3.5">
                {[
                  "Interactive wireframes & high-converting UI/UX design system",
                  "Scalable low-code / hybrid architecture with custom APIs",
                  "Integrated Stripe billing, authentication & analytics",
                  "Built-in SEO foundation & launch demand-gen playbook",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm text-slate-700 dark:text-slate-300"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-600 dark:text-cyan-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-10 pt-6 border-t border-slate-200 dark:border-white/10">
              <a
                href="#consultation"
                className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-700 dark:text-cyan-300 transition-colors hover:text-cyan-900 dark:hover:text-white"
              >
                <span>Scope Your MVP Sprint</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </div>

          {/* Track 2: Enterprise Application Modernization */}
          <div className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-indigo-500/35 bg-white/90 dark:bg-gradient-to-b dark:from-slate-900/90 dark:via-slate-900/60 dark:to-slate-950/90 p-8 sm:p-10 backdrop-blur-xl transition-all duration-500 hover:border-indigo-500 dark:hover:border-indigo-400/80 hover:shadow-[0_0_45px_-10px_rgba(99,102,241,0.35)]">
            <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-indigo-500/15 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />

            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3.5 py-1 text-xs font-semibold text-indigo-700 dark:text-indigo-300">
                  <Building2 className="h-3.5 w-3.5" />
                  For Enterprises & Scale-Ups
                </span>
                <span className="font-mono text-xs text-indigo-700 dark:text-indigo-400/80">
                  ZERO-DOWNTIME MIGRATION
                </span>
              </div>

              <h3 className="mt-6 text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                Enterprise Application Modernization
              </h3>
              <p className="mt-3 text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
                Eliminate technical debt and legacy bottlenecks. We re-architect
                monolithic software into cloud-native microservices, modern web
                frontends, and high-availability databases.
              </p>

              <ul className="mt-8 space-y-3.5">
                {[
                  "Strangler-fig migration pattern with zero operational downtime",
                  "Legacy database refactoring to distributed SQL/NoSQL clusters",
                  "Automated CI/CD pipelines, containerization & cloud security",
                  "Cross-platform Web, Mobile & Desktop parity at enterprise scale",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm text-slate-700 dark:text-slate-300"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600 dark:text-indigo-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-10 pt-6 border-t border-slate-200 dark:border-white/10">
              <a
                href="#consultation"
                className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-700 dark:text-indigo-300 transition-colors hover:text-indigo-900 dark:hover:text-white"
              >
                <span>Request an Architecture Audit</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
