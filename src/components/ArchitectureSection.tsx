"use client";

import React from "react";
import { Compass, Code2, ShieldCheck, TrendingUp } from "lucide-react";

const STEPS = [
  {
    step: "01",
    title: "Pick your services",
    description:
      "Choose one offer or several from the starting-price list. The label on every card means the first version, not every extra page.",
    icon: Compass,
  },
  {
    step: "02",
    title: "Email the selection",
    description:
      "Send the list with your name and email to dev.get.in.touch@gmail.com from the Services page, or from your own mail app.",
    icon: Code2,
  },
  {
    step: "03",
    title: "We contact you",
    description:
      "We reply with what is included at the starting price and what would be quoted separately, such as extra pages, a custom backend, or hosting.",
    icon: ShieldCheck,
  },
  {
    step: "04",
    title: "We build the first version",
    description:
      "After you confirm, we make the site or app you selected and send it back for review.",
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
            How a request works
          </div>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl lg:text-5xl">
            Select, email,{" "}
            <span className="bg-gradient-to-r from-cyan-600 via-sky-600 to-indigo-600 dark:from-cyan-300 dark:via-sky-400 dark:to-indigo-400 bg-clip-text text-transparent">
              then we call you back
            </span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-400">
            You do not need a long brief to start. The message only needs the services you want and a way to reach you.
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
