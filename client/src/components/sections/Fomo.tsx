import { Button } from "@/components/ui/button";
import { Calendar } from "lucide-react";
import { motion } from "framer-motion";

export function Fomo() {
  return (
    <section className="py-20 bg-primary text-white relative overflow-hidden">
      {/* Pattern Overlay */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(#d4af37 1px, transparent 1px)", backgroundSize: "30px 30px" }}></div>
      
      <div className="container mx-auto px-4 text-center relative z-10">
        <motion.div
           initial={{ opacity: 0, scale: 0.9 }}
           whileInView={{ opacity: 1, scale: 1 }}
           transition={{ duration: 0.5 }}
        >
          <h2 className="font-serif text-3xl md:text-5xl font-bold mb-6">
            We don’t serve every wedding. <br />
            <span className="text-gold italic">We serve memorable ones.</span>
          </h2>
          
          <p className="text-white/70 max-w-xl mx-auto mb-10 text-lg font-light">
            To maintain our uncompromising standards of quality and service, we accept only a limited number of premium wedding bookings per season.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-gold hover:bg-white text-black hover:text-primary border-none text-sm tracking-widest uppercase h-14 px-8"
              asChild
            >
              <a href="#contact">
                Check Date Availability
              </a>
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-white/30 text-white hover:bg-white hover:text-primary text-sm tracking-widest uppercase h-14 px-8"
              asChild
            >
              <a href="https://wa.me/919876543210">
                <Calendar className="w-4 h-4 mr-2" /> Book Consultation
              </a>
            </Button>
          </div>
          
          <p className="mt-6 text-xs text-gold/60 uppercase tracking-widest animate-pulse">
            * 2026 Dates filling fast
          </p>
        </motion.div>
      </div>
    </section>
  );
}