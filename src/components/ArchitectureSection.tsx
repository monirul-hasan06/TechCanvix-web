"use client";

import React from "react";
import { Compass, Code2, ShieldCheck, TrendingUp } from "lucide-react";

const STEPS = [
  {
    step: "01",
    title: "Discovery & Architecture Blueprint",
    description:
      "We audit your existing systems or startup vision, mapping out database schemas, API contracts, and user journeys before writing a line of code.",
    icon: Compass,
  },
  {
    step: "02",
    title: "Agile Engineering & Low-Code Sprints",
    description:
      "Weekly shippable milestones using Next.js, Flutter/React Native, scalable cloud backends, or rapid low-code engines tailored to your speed goals.",
    icon: Code2,
  },
  {
    step: "03",
    title: "Automated QA & Zero-Downtime Cutover",
    description:
      "End-to-end load testing, security hardening, and containerized CI/CD deployment ensure rock-solid reliability under peak traffic.",
    icon: ShieldCheck,
  },
  {
    step: "04",
    title: "SEO & B2B Demand Acceleration",
    description:
      "Post-launch, our growth engineers deploy technical SEO, conversion rate optimization, and automated B2B lead pipelines to scale your revenue.",
    icon: TrendingUp,
  },
];

export default function ArchitectureSection() {
  return (
    <section
      id="architecture"
      className="relative scroll-mt-28 py-24 sm:py-32 border-t border-slate-200 dark:border-white/[0.06] bg-slate-100/70 dark:bg-slate-950/40 transition-colors duration-300"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-cyan-700 dark:text-cyan-300">
            How We Deliver
          </div>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl lg:text-5xl">
            From Blueprint to{" "}
            <span className="bg-gradient-to-r from-cyan-600 via-sky-600 to-indigo-600 dark:from-cyan-300 dark:via-sky-400 dark:to-indigo-400 bg-clip-text text-transparent">
              Market Dominance
            </span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-400">
            A transparent, metrics-driven engineering workflow that bridges
            software development and B2B revenue growth.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="group relative rounded-2xl border border-slate-200/90 dark:border-slate-800/80 bg-white dark:bg-slate-900/40 p-7 backdrop-blur-lg transition-all duration-300 hover:border-cyan-500/70 dark:hover:border-cyan-400/60 hover:bg-white dark:hover:bg-slate-900/70 hover:shadow-[0_0_30px_rgba(6,182,212,0.2)]"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-500/25 bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 transition-colors group-hover:border-cyan-500 dark:group-hover:border-cyan-400 group-hover:bg-cyan-500/20">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="font-mono text-2xl font-bold text-slate-300 dark:text-slate-700 transition-colors group-hover:text-cyan-600 dark:group-hover:text-cyan-400/70">
                    {item.step}
                  </span>
                </div>
                <h3 className="mt-6 text-lg font-bold text-slate-900 dark:text-white group-hover:text-cyan-700 dark:group-hover:text-cyan-200 transition-colors">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
