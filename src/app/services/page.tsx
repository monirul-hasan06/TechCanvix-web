import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import ServiceCard from "@/components/ServiceCard";
import { consultationHref, getAllServices } from "@/data/services";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://techcanvix.com";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Application modernization, rapid MVP development, web and mobile software, custom systems, games, e-commerce, and B2B demand generation from TechCanvix.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Services | TechCanvix",
    description:
      "Six capabilities for startups and enterprises: modernization, MVPs, product development, custom software, games and commerce, and demand generation.",
    url: "/services",
    images: [{ url: "/techcanvix-banner.jpg", alt: "TechCanvix software development services" }],
  },
};

export default function ServicesPage() {
  const services = getAllServices();
  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "TechCanvix services",
    itemListElement: services.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: service.title,
      url: `${siteUrl}/services/${service.id}`,
    })),
  };

  return (
    <div className="relative overflow-hidden pt-28 pb-24 sm:pt-32">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }} />
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-24 left-1/2 -translate-x-1/2 h-[420px] w-[780px] rounded-full bg-emerald-500/10 dark:bg-[#1eff2e]/5 blur-[150px]" />
        <div className="absolute bottom-10 right-10 h-[320px] w-[320px] rounded-full bg-teal-500/10 blur-[130px]" />
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-emerald-700 dark:text-[#4dff69]">
            Services
          </div>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl lg:text-5xl">
            Capabilities for{" "}
            <span className="bg-gradient-to-r from-[#16db2b] via-[#05c46b] to-[#00938a] bg-clip-text text-transparent">
              the full build
            </span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
            Six ways TechCanvix helps startups and enterprises ship software,
            modernize what they already run, and turn attention into pipeline.
            Open a capability to see what the engagement includes.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>

        <div className="mt-16 flex flex-col items-center gap-4 text-center">
          <p className="max-w-xl text-sm text-slate-600 dark:text-slate-400">
            Not sure which capability fits? Start with a consultation and we
            will map the work to the system you have.
          </p>
          <a
            href={consultationHref()}
            className="group inline-flex items-center gap-2 rounded-full border border-cyan-500/40 bg-cyan-500/10 px-5 py-2.5 text-sm font-semibold text-cyan-700 dark:text-cyan-300 transition-all duration-300 hover:border-cyan-500 hover:bg-cyan-500 hover:text-white dark:hover:bg-cyan-500/20 dark:hover:text-white"
          >
            Book a consultation
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
