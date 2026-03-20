import { useState, useCallback } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Trust } from "@/components/sections/Trust";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { Gallery } from "@/components/sections/Gallery";
import { VipMoments } from "@/components/sections/VipMoments";
import { Testimonials } from "@/components/sections/Testimonials";
import { Fomo } from "@/components/sections/Fomo";
import { FraudAlert } from "@/components/sections/FraudAlert";
import { Contact } from "@/components/sections/Contact";
import { IntroAnimation } from "@/components/sections/IntroAnimation";
import { FloatingParticles } from "@/components/sections/FloatingParticles";
import { WeddingShowcase } from "@/components/sections/WeddingShowcase";

export default function Home() {
  const [showIntro, setShowIntro] = useState(true);

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
  }, []);

  return (
    <>
      {showIntro && <IntroAnimation onComplete={handleIntroComplete} />}
      <div className={`min-h-screen bg-background font-sans text-foreground selection:bg-gold/30 ${showIntro ? "overflow-hidden h-screen" : ""}`}>
        {!showIntro && <FloatingParticles />}
        <Navbar />
        <main>
          <Hero />
          <WeddingShowcase />
          <VipMoments />
          <Trust />
          <About />
          <Services />
          <Gallery />
          <Testimonials />
          <FraudAlert />
          <Fomo />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}
