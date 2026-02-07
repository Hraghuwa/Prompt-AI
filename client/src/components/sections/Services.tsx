import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";

// Images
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

export function Services() {
  return (
    <section id="services" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-gold uppercase tracking-[0.2em] text-sm font-medium">Our Expertise</span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mt-3">
            Services Fit for <span className="italic text-primary">Royalty</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full border-none shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden group bg-card">
                <div className="h-64 overflow-hidden relative">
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
          ))}
        </div>
      </div>
    </section>
  );
}