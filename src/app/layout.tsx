import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

export const metadata: Metadata = {
  title: "TechCanvix | Accelerate Your Business with Next-Gen Technology",
  description:
    "LEARN • CREATE • UPGRADE — We are TechCanvix Team. From rapid No-Code MVPs for startups to complex Application Modernization, Web Development, and Game Development.",
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    shortcut: ["/favicon.svg"],
    apple: ["/favicon.svg"],
  },
  openGraph: {
    title: "TechCanvix | LEARN • CREATE • UPGRADE",
    description:
      "We are TechCanvix Team. We try to build creative tech projects — Web Development, Game Development, Creative Projects & Innovative Solutions.",
    images: ["/techcanvix-banner.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className="font-sans antialiased bg-slate-50 text-slate-900 dark:bg-[#030806] dark:text-slate-100 selection:bg-emerald-500/30 selection:text-emerald-800 dark:selection:text-emerald-200 transition-colors duration-300">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
