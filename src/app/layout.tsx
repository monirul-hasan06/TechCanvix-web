import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tech Canvix | Accelerate Your Business with Next-Gen Technology",
  description:
    "From rapid No-Code MVPs for startups to complex Application Modernization for enterprises, we build scalable software, apps, and digital marketing engines.",
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    shortcut: ["/favicon.svg"],
    apple: ["/favicon.svg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="font-sans antialiased bg-[#040711] text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-200">
        {children}
      </body>
    </html>
  );
}
