import { motion } from "framer-motion";
import { AlertTriangle, ShieldCheck } from "lucide-react";
import ceoImg from "@/assets/images/ceo.jpg";

export function FraudAlert() {
  return (
    <section className="py-20 bg-background relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto bg-card border-2 border-destructive/20 rounded-sm overflow-hidden shadow-2xl relative">
          {/* Decorative warning strip */}
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-destructive via-gold to-destructive" />
          
          <div className="flex flex-col lg:flex-row items-stretch">
            {/* CEO Image Side */}
            <div className="lg:w-1/3 relative min-h-[400px]">
              <img 
                src={ceoImg} 
                alt="CEO Raghuwanshi Caters" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-black/80 to-transparent text-white">
                <p className="font-serif text-xl font-bold">Mr. Raghuwanshi</p>
                <p className="text-xs uppercase tracking-widest text-gold">CEO & Founder</p>
              </div>
            </div>

            {/* Content Side */}
            <div className="lg:w-2/3 p-8 md:p-12 flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-6 text-destructive">
                <AlertTriangle className="w-8 h-8 animate-pulse" />
                <h2 className="font-serif text-3xl md:text-4xl font-bold uppercase tracking-tight">
                  Beware of <span className="text-destructive">Fraudsters</span>
                </h2>
              </div>

              <div className="space-y-6 text-muted-foreground font-light text-lg leading-relaxed">
                <p>
                  It has come to our attention that some individuals are impersonating <strong className="text-foreground">Raghuwanshi Caters</strong> to take unauthorized bookings and payments.
                </p>
                
                <div className="bg-destructive/5 border-l-4 border-destructive p-6 my-8">
                  <p className="text-foreground font-medium mb-2 flex items-center gap-2">
                    <ShieldCheck className="w-5 h-5 text-gold" /> Official Verification Protocol
                  </p>
                  <p className="text-sm italic">
                    All legitimate bookings are finalized only through our CEO, Mr. Raghuwanshi. Before making any payment, ensure you have verified the booking directly with our official office or via our verified contact number.
                  </p>
                </div>

                <p className="text-foreground font-semibold">
                  Official Contact for Verification:
                </p>
                <div className="flex flex-col sm:flex-row gap-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center">
                      <ShieldCheck className="w-5 h-5 text-gold" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-widest text-muted-foreground">Verified Phone</p>
                      <p className="font-serif text-xl font-bold">+91 98277 85001</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}