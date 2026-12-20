import React from "react";
import { GraduationCap, Store, Rocket, ArrowRight } from "lucide-react";

const TRACKS = [
  {
    icon: GraduationCap,
    label: "Students",
    title: "A site that shows your work",
    points: ["Portfolio websites from ৳1,000", "Link-in-bio pages from ৳500", "Coaching and tutoring sites from ৳1,500"],
  },
  {
    icon: Store,
    label: "Small businesses",
    title: "A page customers can use",
    points: ["Clinics, gyms, and agencies from ৳2,000", "Restaurant menus and maps from ৳1,800", "Appointment booking from ৳2,500"],
  },
  {
    icon: Rocket,
    label: "Startups",
    title: "A first version you can share",
    points: ["High-converting landing pages from ৳800", "Catalog, cart, and checkout from ৳3,500", "Simple tools and dashboards from ৳1,200"],
  },
];

export default function SolutionsSection() {
  return (
    <section
      id="solutions"
      className="relative scroll-mt-28 py-24 sm:py-32 overflow-hidden border-t border-slate-200 dark:border-white/[0.06]"
    >
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-1/3 left-10 h-[380px] w-[380px] rounded-full bg-cyan-500/10 blur-[140px]" />
        <div className="absolute bottom-1/4 right-10 h-[400px] w-[400px] rounded-full bg-indigo-600/10 blur-[150px]" />
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-indigo-700 dark:text-indigo-300">
            Who it is for
          </div>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl lg:text-5xl">
            Built for students, shops,{" "}
            <span className="bg-gradient-to-r from-cyan-600 to-indigo-600 dark:from-cyan-300 dark:to-indigo-400 bg-clip-text text-transparent">
              and early teams
            </span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-400">
            Same starting list for everyone. Select what fits, email the list, and we reply with the next step.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {TRACKS.map((track) => {
            const Icon = track.icon;
            return (
              <div
                key={track.label}
                className="flex flex-col rounded-3xl border border-slate-200/90 bg-white/90 p-8 dark:border-white/10 dark:bg-slate-900/50"
              >
                <span className="inline-flex w-fit items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-semibold text-cyan-700 dark:text-cyan-300">
                  <Icon className="h-3.5 w-3.5" />
                  {track.label}
                </span>
                <h3 className="mt-6 text-2xl font-bold text-slate-900 dark:text-white">{track.title}</h3>
                <ul className="mt-6 space-y-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {track.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <a
                  href="/#services"
                  className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-cyan-700 dark:text-cyan-300"
                >
                  Choose services
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
