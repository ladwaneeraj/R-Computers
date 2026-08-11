import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { CursorGlow } from "@/components/ui/CursorGlow";
import { BackToTop } from "@/components/ui/BackToTop";
import { Hero } from "@/components/sections/Hero";
import { HardwareScrollExperience } from "@/components/sections/HardwareScrollExperience";
import { MotherboardSection } from "@/components/sections/MotherboardSection";
import { GPUSection } from "@/components/sections/GPUSection";
import { PCAssembly } from "@/components/sections/PCAssembly";
import { ProductShowcase } from "@/components/sections/ProductShowcase";
import { CCTVSection } from "@/components/sections/CCTVSection";
import { PrinterSection } from "@/components/sections/PrinterSection";
import { RepairSection } from "@/components/sections/RepairSection";
import { WhySection } from "@/components/sections/WhySection";
import { Reviews } from "@/components/sections/Reviews";
import { FAQSection } from "@/components/sections/FAQSection";
import { LocationSection } from "@/components/sections/LocationSection";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <SmoothScroll>
      <ScrollProgress />
      <CursorGlow />
      <Navbar />
      <main>
        <Hero />
        <HardwareScrollExperience />
        <MotherboardSection />
        <GPUSection />
        <PCAssembly />
        <ProductShowcase />
        <CCTVSection />
        <PrinterSection />
        <RepairSection />
        <WhySection />
        <Reviews />
        <FAQSection />
        <LocationSection />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </SmoothScroll>
  );
}
