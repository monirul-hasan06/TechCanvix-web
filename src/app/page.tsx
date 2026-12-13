import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import SolutionsSection from "@/components/SolutionsSection";
import ArchitectureSection from "@/components/ArchitectureSection";
import AboutSection from "@/components/AboutSection";
import ConsultationSection from "@/components/ConsultationSection";
import Footer from "@/components/Footer";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://techcanvix.com";

export default function HomePage() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "TechCanvix",
    url: siteUrl,
    logo: `${siteUrl}/icon.svg`,
    image: `${siteUrl}/techcanvix-banner.jpg`,
    description: "Software engineering, application modernization, web and game development, and digital growth services for startups and enterprises.",
    email: "techcanvix@gmail.com",
    address: { "@type": "PostalAddress", addressLocality: "Dhaka", addressCountry: "BD" },
    areaServed: "Worldwide",
    sameAs: ["https://web.facebook.com/techcanvix"],
    knowsAbout: ["Web Development", "Application Modernization", "MVP Development", "Game Development", "Technical SEO"],
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#040711] dark:text-slate-100 flex flex-col transition-colors duration-300">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <ServicesSection />
        <SolutionsSection />
        <ArchitectureSection />
        <AboutSection />
        <ConsultationSection />
      </main>
      <Footer />
    </div>
  );
}
