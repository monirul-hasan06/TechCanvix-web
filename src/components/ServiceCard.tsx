import React from "react";
import { ArrowUpRight } from "lucide-react";
import type { ServiceItem } from "@/data/services";

export default function ServiceCard({ service }: { service: ServiceItem }) {
  const IconComponent = service.icon;

  return (
    <a
      href={`/services/${service.id}`}
      className="group relative flex flex-col justify-between rounded-2xl border border-slate-200/90 dark:border-emerald-950/90 bg-white/85 dark:bg-[#06130d]/60 p-7 sm:p-8 backdrop-blur-xl transition-all duration-500 hover:-translate-y-1.5 hover:border-emerald-500 dark:hover:border-[#1eff2e]/75 hover:bg-white dark:hover:bg-[#071911]/90 hover:shadow-[0_0_35px_-5px_rgba(30,255,46,0.35),inset_0_0_20px_rgba(30,255,46,0.06)]"
    >
      <div className="pointer-events-none absolute inset-x-8 -top-px h-px bg-gradient-to-r from-transparent via-emerald-500 dark:via-[#1eff2e] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      <div className="pointer-events-none absolute inset-x-12 -bottom-px h-px bg-gradient-to-r from-transparent via-teal-500/80 dark:via-[#00938a] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      <div>
        <div className="flex items-center justify-between">
          <div className="relative flex h-13 w-13 items-center justify-center rounded-xl border border-slate-200 dark:border-emerald-500/20 bg-emerald-50/70 dark:bg-[#040d09] p-3.5 text-emerald-600 dark:text-[#1eff2e] shadow-inner transition-all duration-300 group-hover:border-emerald-400/60 group-hover:bg-emerald-500/15 group-hover:text-emerald-700 dark:group-hover:text-[#4dff69] group-hover:shadow-[0_0_20px_rgba(30,255,46,0.25)]">
            <IconComponent className="h-6 w-6 stroke-[1.75] transition-transform duration-300 group-hover:scale-110" />
          </div>
          <span className="font-mono text-xs font-semibold tracking-widest text-slate-400 dark:text-slate-600 transition-colors duration-300 group-hover:text-emerald-600 dark:group-hover:text-[#1eff2e]/80">
            //{service.number}
          </span>
        </div>

        <h3 className="mt-6 text-xl font-bold tracking-tight text-slate-900 dark:text-white transition-colors duration-300 group-hover:text-emerald-700 dark:group-hover:text-[#4dff69]">
          {service.title}
        </h3>
        <p className="mt-1.5 text-xs font-medium uppercase tracking-wider text-emerald-700 dark:text-emerald-400/90">
          {service.subtitle}
        </p>
        <p className="mt-3.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400 group-hover:text-slate-700 dark:group-hover:text-slate-300 transition-colors duration-300">
          {service.description}
        </p>
      </div>

      <div className="mt-7 pt-5 border-t border-slate-200/80 dark:border-white/[0.06] flex flex-col gap-4">
        <div className="flex flex-wrap gap-2">
          {service.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-slate-200 dark:border-white/[0.07] bg-slate-100/80 dark:bg-white/[0.02] px-2.5 py-1 text-[11px] font-medium text-slate-600 dark:text-slate-400 transition-colors duration-300 group-hover:border-emerald-500/30 group-hover:text-slate-800 dark:group-hover:text-slate-300"
            >
              {tag}
            </span>
          ))}
        </div>
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400 transition-colors duration-300 group-hover:text-emerald-600 dark:group-hover:text-[#4dff69]">
          <span>Explore capability</span>
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </a>
  );
}
