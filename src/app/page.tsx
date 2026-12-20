import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import SolutionsSection from "@/components/SolutionsSection";
import ArchitectureSection from "@/components/ArchitectureSection";
import AboutSection from "@/components/AboutSection";
import ConsultationSection from "@/components/ConsultationSection";
import { OFFICIAL_EMAIL } from "@/data/site";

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
    email: OFFICIAL_EMAIL,
    address: { "@type": "PostalAddress", addressLocality: "Dhaka", addressCountry: "BD" },
    areaServed: "Worldwide",
    sameAs: ["https://web.facebook.com/techcanvix"],
    knowsAbout: ["Web Development", "Application Modernization", "MVP Development", "Game Development", "Technical SEO"],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
      <HeroSection />
      <ServicesSection />
      <SolutionsSection />
      <ArchitectureSection />
      <AboutSection />
      <ConsultationSection />
    </>
  );
}
