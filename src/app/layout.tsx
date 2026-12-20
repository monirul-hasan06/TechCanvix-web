import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://techcanvix.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "TechCanvix | Software Development & Digital Growth",
    template: "%s | TechCanvix",
  },
  description:
    "TechCanvix builds scalable web, mobile, desktop, and game software for startups and enterprises. Get application modernization, rapid MVP development, and digital growth support.",
  keywords: [
    "software development company",
    "web development",
    "application modernization",
    "rapid MVP development",
    "game development",
    "technical SEO",
    "Dhaka software company",
  ],
  applicationName: "TechCanvix",
  authors: [{ name: "TechCanvix" }],
  creator: "TechCanvix",
  publisher: "TechCanvix",
  alternates: { canonical: "/" },
  category: "technology",
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  icons: { icon: [{ url: "/favicon.svg", type: "image/svg+xml" }], shortcut: ["/favicon.svg"], apple: ["/favicon.svg"] },
  openGraph: {
    title: "TechCanvix | Software Development & Digital Growth",
    description: "Scalable web, mobile, desktop, and game software for startups and enterprises. Learn, create, and upgrade with TechCanvix.",
    url: "/",
    siteName: "TechCanvix",
    locale: "en_US",
    type: "website",
    images: [{ url: "/techcanvix-banner.jpg", alt: "TechCanvix software development services" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "TechCanvix | Software Development & Digital Growth",
    description: "Scalable software, application modernization, MVP development, games, and digital growth for ambitious teams.",
    images: ["/techcanvix-banner.jpg"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className="font-sans antialiased bg-slate-50 text-slate-900 dark:bg-[#030806] dark:text-slate-100 selection:bg-emerald-500/30 selection:text-emerald-800 dark:selection:text-emerald-200 transition-colors duration-300">
        <ThemeProvider>
          <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#040711] dark:text-slate-100 flex flex-col transition-colors duration-300">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
