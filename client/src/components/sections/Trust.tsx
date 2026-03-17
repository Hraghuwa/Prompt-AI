import { Star, Award, Calendar, Users } from "lucide-react";
import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

function AnimatedCounter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 2000;
    const increment = value / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [isInView, value]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export function Trust() {
  const items = [
    { icon: Calendar, label: "Serving Since", value: 1990, suffix: "", display: "" },
    { icon: Award, label: "Years of Excellence", value: 35, suffix: "+", display: "" },
    { icon: Star, label: "Luxury Events", value: 1000, suffix: "+", display: "" },
    { icon: Users, label: "Happy Guests", value: 5, suffix: "M+", display: "" },
  ];

  return (
    <section className="bg-primary py-12 border-b border-gold/20 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gold/50 to-transparent" />
      <motion.div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: "radial-gradient(circle at 20% 50%, #D4AF37 1px, transparent 1px), radial-gradient(circle at 80% 50%, #D4AF37 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
        animate={{ x: [0, 30, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {items.map((item, index) => (
            <motion.div
              key={index}
              className="flex flex-col items-center text-center group"
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <motion.div
                className="mb-4 p-3 rounded-full border border-gold/20 bg-black/20 group-hover:border-gold/60 transition-colors duration-300"
                whileHover={{ scale: 1.15, rotate: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <item.icon className="w-6 h-6 text-gold" />
              </motion.div>
              <span className="font-serif text-3xl md:text-4xl font-bold text-white mb-1">
                <AnimatedCounter value={item.value} suffix={item.suffix} />
              </span>
              <span className="text-xs uppercase tracking-widest text-white/60">
                {item.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
