import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import SolutionsSection from "@/components/SolutionsSection";
import ArchitectureSection from "@/components/ArchitectureSection";
import ConsultationSection from "@/components/ConsultationSection";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#040711] text-slate-100 flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <ServicesSection />
        <SolutionsSection />
        <ArchitectureSection />
        <ConsultationSection />
      </main>
      <Footer />
    </div>
  );
}
