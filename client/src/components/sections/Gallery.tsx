import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

import decorImg from "@/assets/images/gallery-decor.jpg";
import foodImg from "@/assets/images/gallery-food.jpg";
import sweetsImg from "@/assets/images/gallery-sweets.jpg";
import serviceImg from "@/assets/images/gallery-service.jpg";
import hospitalityImg from "@/assets/images/gallery-hospitality.jpg";
import entranceImg from "@/assets/images/gallery-entrance.jpg";
import heroBg from "@/assets/images/hero-bg.jpg";

const galleryItems = [
  { src: entranceImg, category: "Grand Entrance", description: "Royal welcome setups" },
  { src: decorImg, category: "Luxury Decor", description: "Exquisite table arrangements" },
  { src: foodImg, category: "Culinary Art", description: "Gourmet masterpieces" },
  { src: hospitalityImg, category: "VIP Hospitality", description: "Premium guest services" },
  { src: sweetsImg, category: "Royal Desserts", description: "Traditional Indian sweets" },
  { src: serviceImg, category: "Elite Service", description: "White-glove catering" },
  { src: heroBg, category: "Grand Venues", description: "Spectacular event spaces" },
];

export function Gallery() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const x = useTransform(scrollYProgress, [0, 1], ["5%", "-45%"]);

  return (
    <section id="gallery" className="py-24 bg-black text-white overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-gold uppercase tracking-[0.2em] text-sm font-medium">Visual Journey</span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold mt-3 text-white">
            Best Wedding Catering <span className="italic text-gold">Showcase</span>
          </h2>
          <p className="text-white/60 mt-4 max-w-2xl mx-auto font-light">
            Glimpses of the royal memories and exquisite gourmet experiences crafted by the premier caterers in Narmadapuram.
          </p>
        </motion.div>
      </div>

      <div ref={containerRef} className="relative h-[500px] md:h-[600px]">
        <motion.div
          className="absolute top-0 left-0 flex gap-6 h-full px-4"
          style={{ x }}
        >
          {galleryItems.map((item, index) => (
            <motion.div
              key={index}
              className="relative flex-shrink-0 w-[300px] md:w-[450px] h-full group cursor-pointer"
              initial={{ opacity: 0, scale: 0.8, rotateY: -15 }}
              whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              style={{ perspective: "800px" }}
            >
              <div className="relative w-full h-full overflow-hidden rounded-sm">
                <img
                  src={item.src}
                  alt={item.category}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-500" />
                <div className="absolute inset-4 border border-gold/0 group-hover:border-gold/40 transition-all duration-700 rounded-sm" />

                <div className="absolute bottom-0 left-0 p-6 w-full">
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                  >
                    <span className="text-gold text-xs tracking-[0.3em] uppercase font-medium">
                      Raghuwanshi Caters
                    </span>
                    <h3 className="text-white font-serif text-2xl md:text-3xl mt-2 font-bold">
                      {item.category}
                    </h3>
                    <p className="text-white/60 text-sm mt-1 font-light">
                      {item.description}
                    </p>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
