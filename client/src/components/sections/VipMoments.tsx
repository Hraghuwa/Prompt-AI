import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import vipMinister from "@/assets/images/vip-minister.jpg";
import img1 from "@/assets/images/vip-moments-1.jpg";
import img2 from "@/assets/images/vip-moments-2.jpg";
import img3 from "@/assets/images/gallery-food.jpg";
import img4 from "@/assets/images/service-chef.jpg";

import img5 from "@/assets/images/vip-moments-chief-lg.jpg";
import img6 from "@/assets/images/vip-moments-minister-2.jpg";
import img7 from "@/assets/images/vip-moments-serving.jpg";

const vipMoments = [
  {
    title: "Agriculture Minister",
    description: "Honored to host the Agriculture Minister, providing a royal dining experience that reflects our commitment to excellence.",
    image: vipMinister,
    large: true,
    position: "object-top",
  },
  {
    title: "Serving Ministers & Chief Minister",
    description: "A prestigious honor to serve the leadership of our state and nation at the highest level.",
    image: img5,
    large: true,
    position: "object-top",
  },
  {
    title: "Royal Hospitality",
    description: "Personalized service for distinguished dignitaries and state guests.",
    image: img6,
    large: true,
    position: "object-top",
  },
  {
    title: "VVIP Culinary Service",
    description: "Exquisite gourmet experiences tailored for elite gatherings.",
    image: img7,
    large: true,
    position: "object-center",
  },
  {
    title: "The Royal Platter",
    description: "Exquisite plating for VIP wedding guests.",
    image: img1,
    position: "object-center",
  },
];

export function VipMoments() {
  return (
    <section className="py-24 bg-royal text-royal-foreground overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-gold uppercase tracking-[0.2em] text-sm font-medium">Exclusivity</span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mt-3">
            VIP <span className="italic text-gold">Moments</span>
          </h2>
          <p className="text-white/60 mt-4 max-w-2xl mx-auto font-light">
            Behind the scenes of India's most prestigious luxury events and state hospitality.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {vipMoments.map((moment, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className={cn(
                "flex flex-col gap-6",
                moment.large ? "md:col-span-2" : "md:col-span-1"
              )}
            >
              <div className={cn(
                "w-full overflow-hidden border border-gold/30 relative group shadow-2xl",
                moment.large ? "aspect-[4/3] md:aspect-auto md:min-h-[500px]" : "aspect-video"
              )}>
                <img 
                  src={moment.image} 
                  alt={moment.title} 
                  className={cn("w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000", moment.position)}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-500" />
                <div className="absolute bottom-0 left-0 p-4 md:p-12 w-full">
                   <motion.div
                     initial={{ opacity: 0, y: 20 }}
                     whileInView={{ opacity: 1, y: 0 }}
                     transition={{ duration: 0.5, delay: 0.2 }}
                   >
                     <h3 className="font-serif text-2xl md:text-5xl font-bold text-gold mb-2 md:mb-4 leading-tight">{moment.title}</h3>
                     <p className="text-white/90 font-light text-sm md:text-xl max-w-3xl leading-relaxed">
                      {moment.description}
                    </p>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}