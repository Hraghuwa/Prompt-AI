import { motion } from "framer-motion";
import img1 from "@/assets/images/vip-moments-1.jpg";
import img2 from "@/assets/images/vip-moments-2.jpg";
import img3 from "@/assets/images/gallery-food.jpg";
import img4 from "@/assets/images/service-chef.jpg";

import img5 from "@/assets/images/vip-moments-chief.jpg";

const vipMoments = [
  {
    title: "Serving Ministers & Chief Minister",
    description: "A prestigious honor to serve the leadership of our state and nation.",
    image: img5,
  },
  {
    title: "The Royal Platter",
    description: "Exquisite plating for VIP wedding guests.",
    image: img1,
  },
  {
    title: "Grand Dessert Spread",
    description: "A symphony of traditional and modern sweets.",
    image: img2,
  },
  {
    title: "Signature Live Counter",
    description: "Interactive culinary experiences at their best.",
    image: img3,
  },
  {
    title: "Master Chef Artistry",
    description: "Precision and passion in every gourmet dish.",
    image: img4,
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
            Behind the scenes of India's most prestigious luxury events.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {vipMoments.map((moment, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="flex flex-col md:flex-row gap-6 items-center"
            >
              <div className="w-full md:w-1/2 aspect-video overflow-hidden border border-gold/30">
                <img 
                  src={moment.image} 
                  alt={moment.title} 
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                />
              </div>
              <div className="w-full md:w-1/2 space-y-4">
                <h3 className="font-serif text-2xl font-bold text-gold">{moment.title}</h3>
                <p className="text-white/70 font-light leading-relaxed">
                  {moment.description}
                </p>
                <div className="w-12 h-[1px] bg-gold/50" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}