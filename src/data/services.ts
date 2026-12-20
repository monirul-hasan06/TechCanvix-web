import type { LucideIcon } from "lucide-react";
import {
  Database,
  Gamepad2,
  LineChart,
  MonitorSmartphone,
  RefreshCw,
  Rocket,
} from "lucide-react";

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  summary: string;
  outcomes: string[];
  deliverables: string[];
  audience: string;
  tags: string[];
  icon: LucideIcon;
}

const SERVICES: ServiceItem[] = [
  {
    id: "application-modernization",
    number: "01",
    title: "Application Modernization",
    subtitle: "Upgrading legacy software to modern frameworks",
    description:
      "Transform monolithic, aging legacy systems into resilient cloud-native architectures and modern frameworks with zero business disruption.",
    summary:
      "We replace brittle monoliths with maintainable, cloud-ready systems while the business keeps running. The work covers architecture, incremental migration, and the operational handoff your team needs to own the result.",
    outcomes: [
      "A migration path that ships in slices instead of a single cutover",
      "Modern frameworks and cloud-native services in place of aging runtimes",
      "Clear ownership so your team can extend the system after launch",
    ],
    deliverables: [
      "Current-state assessment and target architecture",
      "Incremental refactor or rewrite plan",
      "Migrated services with tests and deployment setup",
    ],
    audience:
      "Teams running legacy software that is slowing releases, raising risk, or blocking new product work.",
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
    summary:
      "We scope a narrow first product and ship it in weeks so you can test demand with real users. Low-code, no-code, and custom code are mixed only where each one earns its place.",
    outcomes: [
      "A usable product in weeks, scoped to the questions you need answered",
      "A stack you can demo to users and investors without a throwaway prototype",
      "A path from the first release to a codebase that can grow",
    ],
    deliverables: [
      "Scoped MVP definition and success criteria",
      "Working product on a low-code, no-code, or hybrid stack",
      "Handoff notes for the next build cycle",
    ],
    audience:
      "Founders and product teams who need a credible first release before committing to a full build.",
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
    summary:
      "We design and build the product surfaces your users actually touch: responsive web apps, iOS and Android apps, and desktop software. Each platform shares a coherent experience without forcing one stack onto every screen.",
    outcomes: [
      "Interfaces that stay fast and readable on the devices your users have",
      "Web, mobile, and desktop clients that share product logic where it helps",
      "Releases you can ship and update without rebuilding the whole product",
    ],
    deliverables: [
      "Product UI for the platforms in scope",
      "Responsive web, mobile, or desktop application",
      "Build and release setup for those targets",
    ],
    audience:
      "Teams that need a polished product on the web, on phones, or on the desktop — or across more than one of those.",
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
    summary:
      "We design the systems behind the product: custom software, APIs, and databases that stay reliable as traffic and data grow. Security and failure modes are part of the design, not a later patch.",
    outcomes: [
      "APIs and data models shaped around how the business actually works",
      "Schemas and services that stay stable under heavier load",
      "Security and failure handling considered before the first production incident",
    ],
    deliverables: [
      "System design and data model",
      "Custom services and APIs",
      "Database schema, indexing, and operational notes",
    ],
    audience:
      "Companies whose product depends on custom workflows, integrations, or data volumes that off-the-shelf software cannot carry.",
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
    summary:
      "We build two kinds of high-interaction products: games people want to keep playing, and storefronts that stay fast through browse and checkout. Both are tuned for engagement, performance, and the traffic you expect.",
    outcomes: [
      "Interactive 2D or 3D experiences with a clear play or shopping loop",
      "Storefronts that stay quick from catalog to checkout",
      "A front end that can sit on a headless commerce backend",
    ],
    deliverables: [
      "Game or storefront scoped to the first release",
      "Interactive build or headless commerce front end",
      "Performance pass for the critical user path",
    ],
    audience:
      "Studios and retailers that need a playable game or a storefront built for conversion and traffic, not a generic template.",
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
    summary:
      "We connect technical SEO, content systems, and the B2B funnel so search traffic has somewhere useful to go. The goal is a pipeline you can measure, from first visit to a sales conversation.",
    outcomes: [
      "Technical issues that block indexing or speed are found and fixed",
      "Content structured so search and sales both have a clear path",
      "Funnel reporting that shows which visits turn into pipeline",
    ],
    deliverables: [
      "Technical SEO review and prioritized fixes",
      "Content and landing structure for the offers you sell",
      "Measurement for the path from visit to inquiry",
    ],
    audience:
      "B2B teams that need organic search and content to produce qualified conversations, not just traffic.",
    tags: ["Technical SEO", "B2B Funnel", "Growth Analytics"],
    icon: LineChart,
  },
];

export function getAllServices(): ServiceItem[] {
  return SERVICES;
}

export function getService(slug: string): ServiceItem | undefined {
  return SERVICES.find((service) => service.id === slug);
}

export function consultationHref(serviceTitle?: string): string {
  if (!serviceTitle) return "/#consultation";
  return `/?service=${encodeURIComponent(serviceTitle)}#consultation`;
}
