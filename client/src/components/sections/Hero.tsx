import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Phone, MessageCircle } from "lucide-react";
// Using the downloaded hero image
import heroBg from "@/assets/images/hero-bg.jpg";

export function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background Image/Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/60 z-10" />
        <motion.img 
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 10, ease: "easeOut" }}
          src={heroBg} 
          alt="Royal Wedding Catering" 
          className="w-full h-full object-cover"
        />
      </div>

      {/* Content */}
      <div className="relative z-20 container mx-auto px-4 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h2 className="text-gold tracking-[0.2em] uppercase text-sm md:text-base mb-6 font-medium">
            Royal Hospitality Since 1990
          </h2>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-serif text-5xl md:text-8xl lg:text-9xl font-bold leading-[0.9] mb-8 max-w-5xl mx-auto uppercase tracking-tighter"
        >
          Best Caterers <br />
          <span className="text-gold italic font-light lowercase tracking-normal">in</span> <br />
          Narmadapuram
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-10 font-light"
        >
          Since 1990, Raghuwanshi Caters has defined premium wedding catering and VVIP hospitality, <span className="text-gold font-medium uppercase tracking-wider">Rapidly Expanding in Madhya Pradesh</span>.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <Button
            size="lg"
            className="rounded-none bg-gold hover:bg-white text-black border-2 border-gold hover:border-white transition-all duration-300 min-w-[200px] text-sm tracking-widest uppercase h-14"
            asChild
          >
             <a href="tel:+919827785001">
              <Phone className="w-4 h-4 mr-2" /> Check Availability
            </a>
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="rounded-none border-white/30 text-white hover:bg-green-600 hover:border-green-600 hover:text-white transition-all duration-300 min-w-[200px] text-sm tracking-widest uppercase h-14 bg-white/5 backdrop-blur-sm"
            asChild
          >
             <a href="https://wa.me/919827785001">
              <MessageCircle className="w-4 h-4 mr-2" /> WhatsApp Inquiry
            </a>
          </Button>
        </motion.div>
        
        <motion.p 
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           transition={{ delay: 1.2, duration: 1 }}
           className="mt-8 text-xs text-white/40 tracking-widest uppercase"
        >
          Limited Premium Wedding Bookings Per Season
        </motion.p>
      </div>
      
      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-20"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ delay: 1.5, duration: 2, repeat: Infinity }}
      >
        <div className="w-[1px] h-16 bg-gradient-to-b from-transparent via-gold to-transparent" />
      </motion.div>
    </section>
  );
}