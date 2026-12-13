import HeroSection from "@/components/HeroSection";
import WorkSection from "@/components/WorkSection";
import ServicesSection from "@/components/ServicesSection";
import ApproachSection from "@/components/ApproachSection";
import TechStackSection from "@/components/TechStackSection";
import AboutSection from "@/components/AboutSection";
import FAQSection from "@/components/FAQSection";
import ContactSection from "@/components/ContactSection";

export default function Home() {
  return (
    <main className="relative z-[2] pt-16 sm:pt-[4.25rem]">
      <HeroSection />
      <WorkSection />
      <ServicesSection />
      <ApproachSection />
      <TechStackSection />
      <AboutSection />
      <FAQSection />
      <ContactSection />
    </main>
  );
}
