import { motion } from "framer-motion";
import { useState } from "react";

// Import all images
import img1 from "@/assets/images/hero-bg.jpg";
import img2 from "@/assets/images/service-chef.jpg";
import img3 from "@/assets/images/service-decor.jpg";
import img4 from "@/assets/images/service-sweets.jpg";
import img5 from "@/assets/images/gallery-couple.jpg";
import img6 from "@/assets/images/gallery-venue.jpg";
import img7 from "@/assets/images/gallery-food.jpg";
import img8 from "@/assets/images/jalebi-gulab-jamun-gallery.jpg";

const galleryItems = [
  { src: img5, category: "Weddings", span: "row-span-2" }, // Vertical
  { src: img3, category: "Decor", span: "col-span-1" },
  { src: img2, category: "Culinary", span: "col-span-1" },
  { src: img6, category: "Venues", span: "col-span-2" }, // Wide
  { src: img8, category: "Desserts", span: "col-span-1" },
  { src: img4, category: "Sweets", span: "col-span-1" },
];

export function Gallery() {
  return (
    <section id="gallery" className="py-24 bg-black text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-gold uppercase tracking-[0.2em] text-sm font-medium">Visual Journey</span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold mt-3 text-white">
            Moments Served on <span className="italic text-gold">Silver</span>
          </h2>
          <p className="text-white/60 mt-4 max-w-2xl mx-auto font-light">
            Glimpses of the memories we've crafted for our distinguished guests.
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