import HeroSection from "@/components/HeroSection";
import PricingSection from "@/components/PricingSection";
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
    description: "Affordable websites, shops, booking pages, and simple web apps for students, small businesses, and startups.",
    email: OFFICIAL_EMAIL,
    address: { "@type": "PostalAddress", addressLocality: "Dhaka", addressCountry: "BD" },
    areaServed: "Worldwide",
    sameAs: ["https://web.facebook.com/techcanvix"],
    knowsAbout: ["Websites", "Landing Pages", "E-commerce", "Booking Systems", "Web Apps"],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
      <HeroSection />
      <PricingSection />
      <SolutionsSection />
      <ArchitectureSection />
      <AboutSection />
      <ConsultationSection />
    </>
  );
}
