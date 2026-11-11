import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import SolutionsSection from "@/components/SolutionsSection";
import ArchitectureSection from "@/components/ArchitectureSection";
import AboutSection from "@/components/AboutSection";
import ConsultationSection from "@/components/ConsultationSection";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#040711] dark:text-slate-100 flex flex-col transition-colors duration-300">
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
