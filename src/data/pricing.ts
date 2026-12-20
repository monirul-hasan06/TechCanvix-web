export const USD_RATE = 125;

export interface PriceItem {
  name: string;
  detail: string;
  bdt: number;
  usd: number;
  monthly?: boolean;
}

export interface PriceCategory {
  id: string;
  title: string;
  items: PriceItem[];
}

export const PRICE_CATEGORIES: PriceCategory[] = [
  {
    id: "websites-landing-pages",
    title: "Websites & Landing Pages",
    items: [
      { name: "Portfolio Website", detail: "A personal or studio site to show your work.", bdt: 1000, usd: 8 },
      { name: "Landing Page", detail: "Single-page, high-converting.", bdt: 800, usd: 6.5 },
      { name: "Service Business Website", detail: "Clinics, gyms, agencies, and WhatsApp.", bdt: 2000, usd: 16 },
      { name: "Restaurant & Café Website", detail: "Digital menu, reservations, and map.", bdt: 1800, usd: 14.5 },
      { name: "Real Estate / Property Listing Site", detail: "Listings clients can browse and inquire on.", bdt: 3500, usd: 28 },
      { name: "Coaching & Tutoring Site", detail: "Programs, batches, and a way to get in touch.", bdt: 1500, usd: 12 },
    ],
  },
  {
    id: "ecommerce-portals",
    title: "E-Commerce & Portals",
    items: [
      { name: "E-Commerce Website", detail: "Product catalog, cart, and checkout.", bdt: 3500, usd: 28 },
      { name: "Appointment Booking System", detail: "Services, time slots, and booking requests.", bdt: 2500, usd: 20 },
      { name: "Job Board & Directory", detail: "Listings people can search and post.", bdt: 3000, usd: 24 },
      { name: "Event & Ticketing Website", detail: "Event details and ticket checkout.", bdt: 2200, usd: 18 },
      { name: "Blog, Magazine & News Portal", detail: "Articles and updates, with a CMS.", bdt: 2000, usd: 16 },
    ],
  },
  {
    id: "custom-web-apps",
    title: "Custom Web Apps & Dashboards",
    items: [
      { name: "Admin Dashboard & Analytics Panel", detail: "The screens your team uses to run the work.", bdt: 3000, usd: 24 },
      { name: "Inventory & POS Web App", detail: "Stock, sales, and a simple point of sale.", bdt: 4000, usd: 32 },
      { name: "School / Mess / Community Management Portal", detail: "Members, records, and day-to-day admin.", bdt: 3000, usd: 24 },
      { name: "Membership & LMS Site", detail: "Members, courses, and gated content.", bdt: 4000, usd: 32 },
      { name: "Interactive Web Tools & Calculators", detail: "A focused tool people use in the browser.", bdt: 1200, usd: 10 },
    ],
  },
  {
    id: "creative-niche",
    title: "Creative & Niche",
    items: [
      { name: "Link-in-Bio Custom Page", detail: "One page for every link you share.", bdt: 500, usd: 4 },
      { name: "Digital Wedding / Event Invitation", detail: "A shareable invite with the details guests need.", bdt: 600, usd: 5 },
      { name: "Documentation & Wiki Site", detail: "A readable home for guides and references.", bdt: 1500, usd: 12 },
    ],
  },
  {
    id: "add-ons",
    title: "Add-Ons, Fixes & Automation",
    items: [
      { name: "SEO & Google Search Console Setup", detail: "Search setup so the site can be found.", bdt: 800, usd: 6.5 },
      { name: "Speed & Performance Optimization", detail: "A pass to make the current site faster.", bdt: 1000, usd: 8 },
      { name: "Domain, Hosting & SSL Setup", detail: "The name, hosting, and certificate to go live.", bdt: 500, usd: 4 },
      { name: "Bug Fixing & Redesign", detail: "Fixes or a visual refresh of an existing page.", bdt: 800, usd: 6.5 },
      { name: "WhatsApp / Live Chat Integration", detail: "A chat button visitors can message.", bdt: 300, usd: 2.5 },
      { name: "Analytics & Facebook Pixel Setup", detail: "Visit tracking and the Meta pixel.", bdt: 500, usd: 4 },
      { name: "Progressive Web App (PWA) / Basic Flutter App", detail: "An installable web app or a basic Flutter app.", bdt: 4500, usd: 36 },
      { name: "Custom Browser Extension", detail: "A small extension for a specific browser task.", bdt: 1500, usd: 12 },
      { name: "AI Chatbot / API Integration", detail: "A chatbot or a connection to an outside API.", bdt: 1500, usd: 12 },
      { name: "Telegram / Discord Bot", detail: "A bot that replies inside Telegram or Discord.", bdt: 1200, usd: 10 },
      { name: "Monthly Maintenance Plan", detail: "Ongoing small updates after launch.", bdt: 500, usd: 4, monthly: true },
      { name: "UI/UX Prototype", detail: "Clickable screens before the build starts.", bdt: 1000, usd: 8 },
      { name: "Logo & Launch Graphics Kit", detail: "A logo and the graphics for launch.", bdt: 600, usd: 5 },
    ],
  },
];

export function allPriceItems(): PriceItem[] {
  return PRICE_CATEGORIES.flatMap((category) => category.items);
}

export function formatMoney(amount: number, currency: "bdt" | "usd", monthly = false): string {
  const value =
    currency === "bdt"
      ? `৳${amount.toLocaleString("en-US")}`
      : `$${Number.isInteger(amount) ? amount.toString() : amount.toFixed(2)}`;
  return monthly ? `${value}/mo` : value;
}
