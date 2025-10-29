import HeroSection from "@/components/sections/HeroSection";
import FeaturesSection from "@/components/sections/FeaturesSection";
import AboutSection from "@/components/sections/AboutSection";
import WorkProcessSection from "@/components/sections/WorkProcessSection";
import TestimonialSection from "@/components/sections/TestimonialSection";
// Contact section removed per request
import Footer from "@/components/sections/Footer";

export default function HomePage() {
  return (
    <div>
      <HeroSection />
      <FeaturesSection />
      <AboutSection />
      <WorkProcessSection />
      <TestimonialSection />
      <Footer />
    </div>
  );
}
