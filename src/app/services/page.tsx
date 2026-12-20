import type { Metadata } from "next";
import ServiceCard from "@/components/ServiceCard";
import PricingSection from "@/components/PricingSection";
import { getAllServices } from "@/data/services";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://techcanvix.com";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Starting prices for websites, shops, booking pages, dashboards, and simple web apps. Select one or more and email TechCanvix.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Services | TechCanvix",
    description:
      "Entry-level starting prices. Select any service or several and email TechCanvix.",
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
            Services you can{" "}
            <span className="bg-gradient-to-r from-[#16db2b] via-[#05c46b] to-[#00938a] bg-clip-text text-transparent">
              select and send
            </span>
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
            Pick any starting offer, or more than one. Send the list by Gmail
            and we will contact you about what is included.
          </p>
        </div>

        <PricingSection />

        <div className="mt-20">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Larger engineering work</h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            These are separate from the starting-price list. Open one if you need modernization, an MVP, or a custom system, then email us the same way.
          </p>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
