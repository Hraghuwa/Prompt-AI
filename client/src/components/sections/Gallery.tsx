import { motion } from "framer-motion";
import { useState } from "react";

// Import all images
import img1 from "@/assets/images/hero-bg.jpg";
import decorImg from "@/assets/images/gallery-decor.jpg";
import foodImg from "@/assets/images/gallery-food.jpg";
import sweetsImg from "@/assets/images/gallery-sweets.jpg";
import serviceImg from "@/assets/images/gallery-service.jpg";
import hospitalityImg from "@/assets/images/gallery-hospitality.jpg";
import entranceImg from "@/assets/images/gallery-entrance.jpg";

const galleryItems = [
  { src: entranceImg, category: "Entrance", span: "row-span-2" }, // Vertical
  { src: decorImg, category: "Decor", span: "col-span-1" },
  { src: foodImg, category: "Culinary", span: "col-span-1" },
  { src: hospitalityImg, category: "Hospitality", span: "col-span-2" }, // Wide
  { src: sweetsImg, category: "Desserts", span: "col-span-1" },
  { src: serviceImg, category: "Service", span: "col-span-1" },
];

export function Gallery() {
  return (
    <section id="gallery" className="py-24 bg-black text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-gold uppercase tracking-[0.2em] text-sm font-medium">Visual Journey</span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold mt-3 text-white">
            Best Wedding Catering <span className="italic text-gold">Showcase</span>
          </h2>
          <p className="text-white/60 mt-4 max-w-2xl mx-auto font-light">
            Glimpses of the royal memories and exquisite gourmet experiences crafted by the premier caterers in Narmadapuram.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[250px]">
          {galleryItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative group overflow-hidden rounded-sm cursor-pointer ${item.span}`}
            >
              <img 
                src={item.src} 
                alt={item.category} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-90 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="text-gold text-xs tracking-widest uppercase transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-100">
                  Raghuwanshi Caters
                </span>
                <h3 className="text-white font-serif text-2xl transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  {item.category}
                </h3>
              </div>
              
              {/* Elegant Border Effect on Hover */}
              <div className="absolute inset-4 border border-gold/50 scale-95 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}