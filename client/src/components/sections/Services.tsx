import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { useRef } from "react";

import decorImg from "@/assets/images/service-decor.jpg";
import chefImg from "@/assets/images/service-chef.jpg";
import sweetsImg from "@/assets/images/indian-desserts-hd.jpg";
import venueImg from "@/assets/images/gallery-venue.jpg";

const services = [
  {
    title: "Luxury Wedding Catering",
    description: "The best caterers in Narmadapuram for grand weddings. Flawless execution from traditional feasts to modern gourmet spreads.",
    image: venueImg,
  },
  {
    title: "Royal Receptions",
    description: "Premium reception catering. We create a sophisticated atmosphere that matches the grandeur of your royal celebration.",
    image: decorImg,
  },
  {
    title: "VVIP & Corporate Events",
    description: "High-end corporate catering and VVIP hospitality. Impress your guests with impeccable service and a class-leading menu.",
    image: chefImg,
  },
  {
    title: "Private Celebrations",
    description: "Exclusive catering for intimate gatherings. We bring the same level of perfection to every special occasion.",
    image: sweetsImg,
  },
];

function TiltCard({ service, index }: { service: typeof services[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), { stiffness: 300, damping: 30 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), { stiffness: 300, damping: 30 });
  const glareX = useSpring(useTransform(mouseX, [-0.5, 0.5], [0, 100]), { stiffness: 300, damping: 30 });
  const glareY = useSpring(useTransform(mouseY, [-0.5, 0.5], [0, 100]), { stiffness: 300, damping: 30 });

  function handleMouseMove(e: React.MouseEvent) {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  }

  function handleMouseLeave() {
    mouseX.set(0);
    mouseY.set(0);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotateX: 15 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay: index * 0.15 }}
      style={{ perspective: "1000px" }}
    >
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      >
        <Card className="h-full border-none shadow-lg hover:shadow-2xl transition-shadow duration-300 overflow-hidden group bg-card cursor-pointer">
          <div className="h-64 overflow-hidden relative">
            <motion.div
              className="absolute inset-0 z-20 pointer-events-none opacity-0 group-hover:opacity-30 transition-opacity"
              style={{
                background: useTransform(
                  [glareX, glareY],
                  ([x, y]) => `radial-gradient(circle at ${x}% ${y}%, rgba(212,175,55,0.4), transparent 60%)`
                ),
              }}
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-colors duration-500 z-10" />
            <img
              src={service.image}
              alt={service.title}
              className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-in-out"
            />
          </div>
          <CardHeader className="pb-2">
            <h3 className="font-serif text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
              {service.title}
            </h3>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground font-light leading-relaxed">
              {service.description}
            </p>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
}

export function Services() {
  return (
    <section id="services" className="py-24 bg-muted/30 relative overflow-hidden">
      <motion.div
        className="absolute -top-20 -right-20 w-96 h-96 rounded-full opacity-5"
        style={{ background: "radial-gradient(circle, #D4AF37, transparent)" }}
        animate={{ scale: [1, 1.2, 1], opacity: [0.03, 0.08, 0.03] }}
        transition={{ duration: 8, repeat: Infinity }}
      />
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-gold uppercase tracking-[0.2em] text-sm font-medium">Our Expertise</span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mt-3">
            Services Fit for <span className="italic text-primary">Royalty</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <TiltCard key={index} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
