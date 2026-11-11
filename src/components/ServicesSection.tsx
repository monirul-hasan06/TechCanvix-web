"use client";

import React from "react";
import {
  RefreshCw,
  Rocket,
  MonitorSmartphone,
  Database,
  Gamepad2,
  LineChart,
  ArrowUpRight,
} from "lucide-react";

interface ServiceItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  icon: React.ComponentType<{ className?: string }>;
}

const SERVICES: ServiceItem[] = [
  {
    id: "application-modernization",
    number: "01",
    title: "Application Modernization",
    subtitle: "Upgrading legacy software to modern frameworks",
    description:
      "Transform monolithic, aging legacy systems into resilient cloud-native architectures and modern frameworks with zero business disruption.",
    tags: ["Cloud Migration", "Microservices", "Legacy Refactoring"],
    icon: RefreshCw,
  },
  {
    id: "rapid-mvp-development",
    number: "02",
    title: "Rapid MVP Development",
    subtitle: "Launching startups in weeks using low-code",
    description:
      "Validate ideas and capture market share fast. We engineer investor-ready products in weeks using modern low-code, no-code, and hybrid stacks.",
    tags: ["Low-Code / No-Code", "Rapid Prototyping", "Startup Launch"],
    icon: Rocket,
  },
  {
    id: "web-mobile-desktop-development",
    number: "03",
    title: "Web, Mobile & Desktop Development",
    subtitle: "Modern & responsive cross-platform solutions",
    description:
      "High-performance, responsive web apps, native-feel iOS & Android mobile apps, and cross-platform desktop software tailored to your users.",
    tags: ["Next.js & React", "iOS & Android", "Desktop Apps"],
    icon: MonitorSmartphone,
  },
  {
    id: "custom-software-database-architecture",
    number: "04",
    title: "Custom Software & Database Architecture",
    subtitle: "Scalable backends & high-throughput data systems",
    description:
      "Bespoke enterprise software, distributed APIs, and fault-tolerant SQL/NoSQL database schemas engineered for security and massive scale.",
    tags: ["System Design", "Distributed APIs", "Database Tuning"],
    icon: Database,
  },
  {
    id: "game-ecommerce-development",
    number: "05",
    title: "Game & E-commerce Development",
    subtitle: "Fun, engaging games & high-converting storefronts",
    description:
      "Interactive 2D/3D gaming experiences and lightning-fast headless e-commerce platforms optimized for checkout conversion and global traffic.",
    tags: ["Game Development", "Interactive 3D", "Headless Commerce"],
    icon: Gamepad2,
  },
  {
    id: "seo-b2b-demand-generation",
    number: "06",
    title: "SEO & B2B Demand Generation",
    subtitle: "Predictable pipeline & organic search dominance",
    description:
      "Data-driven technical SEO, programmatic content ecosystems, and full-funnel B2B demand generation engines that turn visitors into revenue.",
    tags: ["Technical SEO", "B2B Funnel", "Growth Analytics"],
    icon: LineChart,
  },
];

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="relative py-24 sm:py-32 overflow-hidden border-t border-slate-200 dark:border-white/[0.06]"
    >
      {/* Background Subtle Ambient Glows */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 h-[420px] w-[780px] rounded-full bg-emerald-500/10 dark:bg-[#1eff2e]/5 blur-[150px]" />
        <div className="absolute bottom-10 right-10 h-[320px] w-[320px] rounded-full bg-teal-500/10 blur-[130px]" />
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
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

        {/* Responsive Services Grid with Glowing Borders on Hover */}
        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {SERVICES.map((service) => {
            const IconComponent = service.icon;
            return (
              <div
                key={service.id}
                className="group relative flex flex-col justify-between rounded-2xl border border-slate-200/90 dark:border-emerald-950/90 bg-white/85 dark:bg-[#06130d]/60 p-7 sm:p-8 backdrop-blur-xl transition-all duration-500 hover:-translate-y-1.5 hover:border-emerald-500 dark:hover:border-[#1eff2e]/75 hover:bg-white dark:hover:bg-[#071911]/90 hover:shadow-[0_0_35px_-5px_rgba(30,255,46,0.35),inset_0_0_20px_rgba(30,255,46,0.06)]"
              >
                {/* Top edge glowing highlight line on hover */}
                <div className="pointer-events-none absolute inset-x-8 -top-px h-px bg-gradient-to-r from-transparent via-emerald-500 dark:via-[#1eff2e] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                {/* Bottom edge subtle glow line on hover */}
                <div className="pointer-events-none absolute inset-x-12 -bottom-px h-px bg-gradient-to-r from-transparent via-teal-500/80 dark:via-[#00938a] to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                <div>
                  {/* Icon & Service Number Row */}
                  <div className="flex items-center justify-between">
                    <div className="relative flex h-13 w-13 items-center justify-center rounded-xl border border-slate-200 dark:border-emerald-500/20 bg-emerald-50/70 dark:bg-[#040d09] p-3.5 text-emerald-600 dark:text-[#1eff2e] shadow-inner transition-all duration-300 group-hover:border-emerald-400/60 group-hover:bg-emerald-500/15 group-hover:text-emerald-700 dark:group-hover:text-[#4dff69] group-hover:shadow-[0_0_20px_rgba(30,255,46,0.25)]">
                      <IconComponent className="h-6 w-6 stroke-[1.75] transition-transform duration-300 group-hover:scale-110" />
                    </div>

                    <span className="font-mono text-xs font-semibold tracking-widest text-slate-400 dark:text-slate-600 transition-colors duration-300 group-hover:text-emerald-600 dark:group-hover:text-[#1eff2e]/80">
                      //{service.number}
                    </span>
                  </div>

                  {/* Service Title */}
                  <h3 className="mt-6 text-xl font-bold tracking-tight text-slate-900 dark:text-white transition-colors duration-300 group-hover:text-emerald-700 dark:group-hover:text-[#4dff69]">
                    {service.title}
                  </h3>

                  {/* Highlighted Subtitle */}
                  <p className="mt-1.5 text-xs font-medium uppercase tracking-wider text-emerald-700 dark:text-emerald-400/90">
                    {service.subtitle}
                  </p>

                  {/* Short Description */}
                  <p className="mt-3.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400 group-hover:text-slate-700 dark:group-hover:text-slate-300 transition-colors duration-300">
                    {service.description}
                  </p>
                </div>

                {/* Tags & Interactive Learn More Footer */}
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

                  <a
                    href="#consultation"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400 transition-colors duration-300 group-hover:text-emerald-600 dark:group-hover:text-[#4dff69]"
                  >
                    <span>Explore capability</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
