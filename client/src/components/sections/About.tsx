import { motion, useScroll, useTransform } from "framer-motion";
import { Utensils } from "lucide-react";
import { useRef } from "react";
import logoImg from "@/assets/images/logo.jpg";

function TextReveal({ children, delay = 0 }: { children: string; delay?: number }) {
  const words = children.split(" ");
  return (
    <span>
      {words.map((word, i) => (
        <motion.span
          key={i}
          className="inline-block mr-[0.3em]"
          initial={{ opacity: 0, y: 15, filter: "blur(4px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: delay + i * 0.03 }}
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
}

export function About() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.95, 1, 0.95]);

  return (
    <section id="about" ref={ref} className="py-24 bg-background relative overflow-hidden">
      <motion.div
        className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(212,175,55,0.08), transparent 70%)",
          y: bgY,
        }}
      />
      <motion.div
        className="absolute top-1/4 right-0 w-64 h-64 rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(212,175,55,0.05), transparent 70%)",
        }}
        animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 6, repeat: Infinity }}
      />

      <motion.div className="container mx-auto px-4 relative z-10" style={{ scale }}>
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              className="flex justify-center mb-6"
              initial={{ scale: 0, rotate: -180 }}
              whileInView={{ scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
            >
              <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center">
                <Utensils className="w-6 h-6 text-gold" />
              </div>
            </motion.div>

            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-6">
              <TextReveal>A Legacy of</TextReveal>{" "}
              <span className="text-gold italic">
                <TextReveal delay={0.3}>Taste & Tradition</TextReveal>
              </span>
            </h2>

            <div className="space-y-6 text-lg text-muted-foreground font-light leading-relaxed">
              <motion.p
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                Founded in <strong className="text-primary font-medium">1990</strong>, Raghuwanshi Caters was built on a simple yet profound belief:
                <span className="italic text-foreground"> food is not just catering; it is a memory.</span>
              </motion.p>

              <motion.p
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                As the <strong className="text-foreground uppercase tracking-tight">Best Caterers in Narmadapuram</strong>, we have spent over three decades as the silent architects of the most prestigious weddings,
                blending authentic royal flavors with modern culinary artistry. We are curated by families who value reputation, discipline, and uncompromising quality in <span className="text-primary font-medium">premium wedding catering</span>.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                From the first tasting to the final course, our promise is perfection.
                We don't just serve food; we serve a legacy that your guests will remember for ages.
              </motion.p>
            </div>

            <motion.div
              className="mt-12"
              initial={{ opacity: 0, scale: 0.8, rotateY: 90 }}
              whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.5, type: "spring" }}
              style={{ perspective: "600px" }}
            >
              <img
                src={logoImg}
                alt="Raghuwanshi Caters Logo"
                className="h-28 mx-auto object-contain rounded-sm shadow-lg"
              />
              <p className="mt-4 text-xs uppercase tracking-[0.3em] text-gold font-bold">Mr. Sunil kumar Raghuwanshi</p>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
