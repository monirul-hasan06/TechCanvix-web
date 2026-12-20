import React from "react";
import { Mail, ArrowUpRight } from "lucide-react";
import { OFFICIAL_EMAIL } from "@/data/site";

export default function ConsultationSection() {
  return (
    <section
      id="consultation"
      className="relative scroll-mt-28 overflow-hidden border-t border-slate-200 py-24 dark:border-white/[0.06] sm:py-32"
    >
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/2 h-[420px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-500/10 blur-[150px]" />
      </div>
      <div className="mx-auto max-w-3xl px-6 text-center lg:px-8">
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-emerald-700 dark:text-[#4dff69]">
          Contact
        </div>
        <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
          Select services, then email us
        </h2>
        <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-400">
          Choose any service or several on the Services page. The message goes to{" "}
          <a href={`mailto:${OFFICIAL_EMAIL}`} className="break-all font-semibold text-emerald-700 dark:text-[#4dff69]">
            {OFFICIAL_EMAIL}
          </a>
          . We read it and contact you.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href="/#services"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#16db2b] via-[#05c46b] to-[#00938a] px-6 py-3 text-sm font-semibold text-slate-950"
          >
            Open the service list
            <ArrowUpRight className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${OFFICIAL_EMAIL}`}
            className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 dark:border-white/15 dark:text-slate-200"
          >
            <Mail className="h-4 w-4" />
            {OFFICIAL_EMAIL}
          </a>
        </div>
      </div>
    </section>
  );
}
