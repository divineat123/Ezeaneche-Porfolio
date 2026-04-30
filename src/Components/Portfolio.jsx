import Navbar from "./Navbar";
import CoverSection from "./CoverSection";
import AboutSection from "./AboutSection";
import SocialDesignsSection from "./SocialDesignsSection";
import FlyerSection from "./FlyerSection";
import WritingSection from "./WritingSection";
import ProofreadingSection from "./ProofreadingSection";
import ServicesSection from "./ServicesSection";
import ContactSection from "./ContactSection";

export default function Portfolio() {
  return (
    <div className="min-h-screen text-gray-800 font-sans">
      <Navbar />
      <CoverSection />
      <AboutSection />
      <SocialDesignsSection />
      <FlyerSection />
      <WritingSection />
      <ProofreadingSection />
      <ServicesSection />
      <ContactSection />
    </div>
  );
}
