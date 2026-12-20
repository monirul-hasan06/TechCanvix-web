import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { getAllServices, getService } from "@/data/services";
import { OFFICIAL_EMAIL } from "@/data/site";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://techcanvix.com";

type ServicePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getAllServices().map((service) => ({ slug: service.id }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return { title: "Service" };

  const path = `/services/${service.id}`;
  return {
    title: service.title,
    description: service.description,
    alternates: { canonical: path },
    openGraph: {
      title: `${service.title} | TechCanvix`,
      description: service.description,
      url: path,
      images: [{ url: "/techcanvix-banner.jpg", alt: service.title }],
    },
  };
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const IconComponent = service.icon;
  const related = getAllServices().filter((item) => item.id !== service.id);
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.description,
    url: `${siteUrl}/services/${service.id}`,
    provider: {
      "@type": "Organization",
      name: "TechCanvix",
      url: siteUrl,
    },
    areaServed: "Worldwide",
  };

  return (
    <article className="relative overflow-hidden pt-28 pb-24 sm:pt-32">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-16 left-1/3 h-[380px] w-[620px] rounded-full bg-emerald-500/10 dark:bg-[#1eff2e]/5 blur-[150px]" />
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <nav className="text-sm text-slate-500 dark:text-slate-400">
          <a href="/services" className="transition-colors hover:text-emerald-600 dark:hover:text-[#4dff69]">
            Services
          </a>
          <span className="mx-2">/</span>
          <span className="text-slate-800 dark:text-slate-200">{service.title}</span>
        </nav>

        <header className="mt-8 max-w-3xl">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-xl border border-slate-200 dark:border-emerald-500/20 bg-emerald-50/70 dark:bg-[#040d09] text-emerald-600 dark:text-[#1eff2e]">
              <IconComponent className="h-6 w-6 stroke-[1.75]" />
            </div>
            <span className="font-mono text-xs font-semibold tracking-widest text-emerald-600 dark:text-[#1eff2e]/80">
              //{service.number}
            </span>
          </div>
          <p className="mt-6 text-xs font-medium uppercase tracking-wider text-emerald-700 dark:text-emerald-400/90">
            {service.subtitle}
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl lg:text-5xl">
            {service.title}
          </h1>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-400">
            {service.summary}
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {service.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-slate-200 dark:border-white/[0.07] bg-slate-100/80 dark:bg-white/[0.02] px-2.5 py-1 text-[11px] font-medium text-slate-600 dark:text-slate-400"
              >
                {tag}
              </span>
            ))}
          </div>
        </header>

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
          <section className="rounded-2xl border border-slate-200/90 dark:border-emerald-950/90 bg-white/85 dark:bg-[#06130d]/60 p-7 sm:p-8 lg:col-span-2">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">What changes</h2>
            <ul className="mt-4 space-y-3">
              {service.outcomes.map((outcome) => (
                <li key={outcome} className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {outcome}
                </li>
              ))}
            </ul>
          </section>
          <section className="rounded-2xl border border-slate-200/90 dark:border-emerald-950/90 bg-white/85 dark:bg-[#06130d]/60 p-7 sm:p-8">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">What you receive</h2>
            <ul className="mt-4 space-y-3">
              {service.deliverables.map((item) => (
                <li key={item} className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {item}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section className="mt-6 rounded-2xl border border-slate-200/90 dark:border-white/[0.06] bg-white/70 dark:bg-white/[0.02] p-7 sm:p-8">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">Who it is for</h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            {service.audience}
          </p>
        </section>

        <section className="mt-16">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">Other capabilities</h2>
          <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {related.map((item) => (
              <li key={item.id}>
                <a
                  href={`/services/${item.id}`}
                  className="group flex items-start justify-between gap-4 rounded-2xl border border-slate-200/90 dark:border-emerald-950/90 bg-white/85 dark:bg-[#06130d]/60 p-5 transition-colors hover:border-emerald-500 dark:hover:border-[#1eff2e]/75"
                >
                  <span>
                    <span className="block text-sm font-semibold text-slate-900 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-[#4dff69]">
                      {item.title}
                    </span>
                    <span className="mt-1 block text-xs text-slate-500 dark:text-slate-400">
                      {item.subtitle}
                    </span>
                  </span>
                  <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-emerald-600 dark:group-hover:text-[#4dff69]" />
                </a>
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-16 flex flex-col items-start gap-4 rounded-2xl border border-cyan-500/30 bg-cyan-500/10 p-7 sm:p-8">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Talk through {service.title}
          </h2>
          <p className="max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            Email this capability with any starting-price services you also need.
          </p>
          <a
            href={`mailto:${OFFICIAL_EMAIL}?subject=${encodeURIComponent(`[TechCanvix] ${service.title}`)}&body=${encodeURIComponent(`Hello TechCanvix team,\n\nI would like to talk about ${service.title}.\n`)}`}
            className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-500 to-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_20px_rgba(6,182,212,0.35)]"
          >
            Email this service
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </article>
  );
}
