import { motion } from "framer-motion";
import { Utensils } from "lucide-react";
import logoImg from "@/assets/images/logo.jpg";

export function About() {
  return (
    <section id="about" className="py-24 bg-background relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-64 h-64 bg-gold/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex justify-center mb-6">
              <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center">
                <Utensils className="w-6 h-6 text-gold" />
              </div>
            </div>
            
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6">
              A Legacy of <span className="text-gold italic">Taste & Tradition</span>
            </h2>
            
            <div className="space-y-6 text-lg text-muted-foreground font-light leading-relaxed">
              <p>
                Founded in <strong className="text-primary font-medium">1990</strong>, Raghuwanshi Caters was built on a simple yet profound belief: 
                <span className="italic text-foreground"> food is not just catering; it is a memory.</span>
              </p>
              
            <p>
                As the <strong className="text-foreground uppercase tracking-tight">Best Caterers in Narmadapuram</strong>, we have spent over three decades as the silent architects of the most prestigious weddings, 
                blending authentic royal flavors with modern culinary artistry. We are curated by families who value reputation, discipline, and uncompromising quality in <span className="text-primary font-medium">premium wedding catering</span>.
              </p>
              
              <p>
                From the first tasting to the final course, our promise is perfection. 
                We don't just serve food; we serve a legacy that your guests will remember for ages.
              </p>
            </div>

            <div className="mt-12">
               <img 
                 src={logoImg} 
                 alt="Raghuwanshi Caters Logo" 
                 className="h-28 mx-auto object-contain rounded-sm shadow-lg" 
               />
               <p className="mt-4 text-xs uppercase tracking-[0.3em] text-gold font-bold">Mr. Sunil kumar Raghuwanshi</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}