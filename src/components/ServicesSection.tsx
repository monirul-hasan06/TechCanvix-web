import React from "react";
import { getAllServices } from "@/data/services";
import ServiceCard from "./ServiceCard";

export default function ServicesSection() {
  const services = getAllServices();

  return (
    <section
      id="services"
      className="relative scroll-mt-28 py-24 sm:py-32 overflow-hidden border-t border-slate-200 dark:border-white/[0.06]"
    >
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 h-[420px] w-[780px] rounded-full bg-emerald-500/10 dark:bg-[#1eff2e]/5 blur-[150px]" />
        <div className="absolute bottom-10 right-10 h-[320px] w-[320px] rounded-full bg-teal-500/10 blur-[130px]" />
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-emerald-700 dark:text-[#4dff69]">
            Our Capabilities • Learn • Create • Upgrade
          </div>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl lg:text-5xl">
            Engineered for{" "}
            <span className="bg-gradient-to-r from-[#16db2b] via-[#05c46b] to-[#00938a] bg-clip-text text-transparent">
              Full-Spectrum Growth
            </span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
            Whether you&apos;re launching a disruptive startup MVP in weeks,
            building interactive games, or modernizing enterprise systems,
            TechCanvix delivers end-to-end execution.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}
