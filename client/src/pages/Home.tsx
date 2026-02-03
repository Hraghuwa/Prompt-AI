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
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground selection:bg-gold/30">
      <Navbar />
      <main>
        <Hero />
        <Trust />
        <About />
        <Services />
        <Gallery />
        <VipMoments />
        <Testimonials />
        <Fomo />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}