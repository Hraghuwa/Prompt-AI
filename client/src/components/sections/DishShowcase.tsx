import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

import dessertImg from "@/assets/images/indian-desserts-hd.jpg";
import foodImg    from "@/assets/images/gallery-food.jpg";
import tableImg   from "@/assets/images/gallery-decor.jpg";
import jalobiImg  from "@/assets/images/jalebi-gulab-jamun-gallery.jpg";

const dishes = [
  {
    img: dessertImg,
    alt: "Gulab Jamun — signature Indian dessert",
    tag: "Signature Dessert",
    title: "Gulab Jamun",
    titleGold: "Gulab Jamun",
    sub: "Melt-in-your-mouth gulab jamun served warm — a timeless close to every royal feast.",
  },
  {
    img: foodImg,
    alt: "Royal Indian food spread at a wedding",
    tag: "Royal Food Spread",
    title: "A Feast Fit for Royalty",
    titleGold: "Fit for Royalty",
    sub: "An abundant spread of flavours, colours, and aromas — every dish crafted with pride since 1990.",
  },
  {
    img: tableImg,
    alt: "Royal wedding table adorned with flowers",
    tag: "Wedding Table",
    title: "Where Flowers Meet Flavour",
    titleGold: "Flowers Meet Flavour",
    sub: "Pristine white linens, fresh rose petals, and gleaming silverware — hospitality you can feel.",
  },
  {
    img: jalobiImg,
    alt: "Jalebi and Indian sweets — traditional desserts",
    tag: "Jalebi & Indian Sweets",
    title: "Jalebi — The Golden Spiral",
    titleGold: "The Golden Spiral",
    sub: "Crispy, syrup-soaked jalebi and gulab jamun — our legendary sweets that guests remember forever.",
  },
];

export function DishShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const d1Opacity  = useTransform(scrollYProgress, [0, 0.06, 0.22, 0.28], [0, 1, 1, 0]);
  const d1RotY     = useTransform(scrollYProgress, [0.01, 0.20], [88, 0]);
  const d1Scale    = useTransform(scrollYProgress, [0.01, 0.20], [0.35, 1]);
  const d1TextY    = useTransform(scrollYProgress, [0.04, 0.14, 0.22, 0.28], [48, 0, 0, -32]);
  const d1TextOp   = useTransform(scrollYProgress, [0.04, 0.14, 0.22, 0.27], [0, 1, 1, 0]);

  const d2Opacity  = useTransform(scrollYProgress, [0.26, 0.32, 0.47, 0.53], [0, 1, 1, 0]);
  const d2RotX     = useTransform(scrollYProgress, [0.28, 0.46], [42, 0]);
  const d2Scale    = useTransform(scrollYProgress, [0.28, 0.46], [0.45, 1]);
  const d2TextY    = useTransform(scrollYProgress, [0.30, 0.40, 0.47, 0.53], [48, 0, 0, -32]);
  const d2TextOp   = useTransform(scrollYProgress, [0.30, 0.40, 0.47, 0.52], [0, 1, 1, 0]);

  const d3Opacity  = useTransform(scrollYProgress, [0.51, 0.57, 0.72, 0.78], [0, 1, 1, 0]);
  const d3BaseScale = useTransform(scrollYProgress, [0.53, 0.70], [0.06, 1]);
  const d3Rotate   = useTransform(scrollYProgress, [0.53, 0.68], [-12, 0]);
  const d3TextY    = useTransform(scrollYProgress, [0.55, 0.65, 0.72, 0.78], [48, 0, 0, -32]);
  const d3TextOp   = useTransform(scrollYProgress, [0.55, 0.65, 0.72, 0.77], [0, 1, 1, 0]);

  const d4Opacity  = useTransform(scrollYProgress, [0.76, 0.82, 0.96, 1.0], [0, 1, 1, 0.9]);
  const d4RotY     = useTransform(scrollYProgress, [0.78, 0.95], [-88, 0]);
  const d4Scale    = useTransform(scrollYProgress, [0.78, 0.95], [0.35, 1]);
  const d4X        = useTransform(scrollYProgress, [0.78, 0.94], [-180, 0]);
  const d4TextY    = useTransform(scrollYProgress, [0.80, 0.90, 0.96, 1.0], [48, 0, 0, -32]);
  const d4TextOp   = useTransform(scrollYProgress, [0.80, 0.90, 0.96, 0.99], [0, 1, 1, 0]);

  const d1X        = useTransform(scrollYProgress, [0.01, 0.20], [180, 0]);
  const d2Y        = useTransform(scrollYProgress, [0.28, 0.45], [140, 0]);

  const dot1Fill = useTransform(scrollYProgress, (v) => (v < 0.26 ? "#D4AF37" : "transparent"));
  const dot2Fill = useTransform(scrollYProgress, (v) => (v >= 0.26 && v < 0.52 ? "#D4AF37" : "transparent"));
  const dot3Fill = useTransform(scrollYProgress, (v) => (v >= 0.52 && v < 0.78 ? "#D4AF37" : "transparent"));
  const dot4Fill = useTransform(scrollYProgress, (v) => (v >= 0.78 ? "#D4AF37" : "transparent"));
  const dotFills = [dot1Fill, dot2Fill, dot3Fill, dot4Fill];

  const glowOp1 = useTransform(scrollYProgress, [0.06, 0.18, 0.22, 0.28], [0, 0.7, 0.7, 0]);
  const glowOp2 = useTransform(scrollYProgress, [0.32, 0.43, 0.47, 0.53], [0, 0.7, 0.7, 0]);
  const glowOp3 = useTransform(scrollYProgress, [0.57, 0.68, 0.72, 0.78], [0, 0.7, 0.7, 0]);
  const glowOp4 = useTransform(scrollYProgress, [0.82, 0.92, 0.96, 1.0],  [0, 0.7, 0.7, 0]);
  const glowOpacities = [glowOp1, glowOp2, glowOp3, glowOp4];
  const headingOp = useTransform(scrollYProgress, [0, 0.06], [1, 0]);

  return (
    <>
      {/* Desktop: sticky scroll */}
      <div ref={containerRef} className="relative hidden md:block" style={{ height: "300vh" }}>
        <div
          className="sticky top-0 h-screen overflow-hidden"
          style={{ background: "#0a0000", perspective: "1200px" }}
        >
          {/* Section heading — fades out quickly */}
          <motion.div
            className="absolute top-10 left-0 right-0 text-center z-50 pointer-events-none"
            style={{ opacity: headingOp }}
          >
            <span className="text-gold/60 uppercase tracking-[0.4em] text-xs font-medium">
              A Feast for Every Celebration
            </span>
          </motion.div>

          {/* DISH 1 — rotateY from right */}
          <motion.div className="absolute inset-0 z-10" style={{ opacity: d1Opacity }}>
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse at center, rgba(100,40,0,0.4) 0%, rgba(40,10,0,0.15) 40%, #0a0000 70%)",
              }}
            />
            <motion.div
              className="absolute inset-0 flex items-center justify-center pointer-events-none"
              style={{ opacity: glowOpacities[0] }}
            >
              <div
                style={{
                  width: 520,
                  height: 520,
                  borderRadius: "50%",
                  background:
                    "radial-gradient(circle, rgba(212,175,55,0.35) 0%, rgba(212,175,55,0.08) 40%, transparent 65%)",
                  filter: "blur(28px)",
                }}
              />
            </motion.div>

            <motion.div
              className="absolute inset-0 flex items-center justify-center"
              style={{ rotateY: d1RotY, scale: d1Scale, x: d1X, transformStyle: "preserve-3d" }}
            >
              <div className="relative">
                <div
                  className="w-72 h-72 lg:w-[22rem] lg:h-[22rem] rounded-full overflow-hidden"
                  style={{
                    border: "3px solid rgba(212,175,55,0.65)",
                    boxShadow:
                      "0 0 60px rgba(212,175,55,0.5), 0 0 20px rgba(212,175,55,0.7), inset 0 0 30px rgba(0,0,0,0.3)",
                  }}
                >
                  <img
                    src={dishes[0].img}
                    alt={dishes[0].alt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <motion.div
                  className="absolute inset-0 rounded-full border border-gold/30"
                  animate={{ scale: [1, 1.22, 1], opacity: [0.7, 0, 0.7] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                />
              </div>
            </motion.div>

            <motion.div
              className="absolute bottom-14 left-0 right-0 text-center px-8"
              style={{ y: d1TextY, opacity: d1TextOp }}
            >
              <span className="text-gold uppercase tracking-[0.4em] text-xs mb-3 font-medium block">
                {dishes[0].tag}
              </span>
              <h2 className="font-serif text-4xl lg:text-5xl font-bold text-white">
                {dishes[0].title.replace(dishes[0].titleGold, "").trim()}{" "}
                <span className="text-gold italic">{dishes[0].titleGold}</span>
              </h2>
              <p className="text-white/65 mt-3 text-base lg:text-lg font-light max-w-xl mx-auto">
                {dishes[0].sub}
              </p>
            </motion.div>
          </motion.div>

          {/* DISH 2 — rotateX from below */}
          <motion.div className="absolute inset-0 z-20" style={{ opacity: d2Opacity }}>
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse at center, rgba(60,20,80,0.4) 0%, rgba(20,5,30,0.15) 40%, #0a0000 70%)",
              }}
            />
            <motion.div
              className="absolute inset-0 flex items-center justify-center pointer-events-none"
              style={{ opacity: glowOpacities[1] }}
            >
              <div
                style={{
                  width: 520,
                  height: 520,
                  borderRadius: "50%",
                  background:
                    "radial-gradient(circle, rgba(180,140,255,0.2) 0%, rgba(212,175,55,0.1) 40%, transparent 65%)",
                  filter: "blur(28px)",
                }}
              />
            </motion.div>

            <motion.div
              className="absolute inset-0 flex items-center justify-center"
              style={{ rotateX: d2RotX, scale: d2Scale, y: d2Y, transformStyle: "preserve-3d" }}
            >
              <div className="relative">
                <div
                  className="w-72 h-72 lg:w-[22rem] lg:h-[22rem] rounded-full overflow-hidden"
                  style={{
                    border: "3px solid rgba(212,175,55,0.65)",
                    boxShadow:
                      "0 0 60px rgba(212,175,55,0.45), 0 0 20px rgba(212,175,55,0.65), inset 0 0 30px rgba(0,0,0,0.3)",
                  }}
                >
                  <img
                    src={dishes[1].img}
                    alt={dishes[1].alt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <motion.div
                  className="absolute inset-0 rounded-full border border-gold/30"
                  animate={{ scale: [1, 1.22, 1], opacity: [0.7, 0, 0.7] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                />
              </div>
            </motion.div>

            <motion.div
              className="absolute bottom-14 left-0 right-0 text-center px-8"
              style={{ y: d2TextY, opacity: d2TextOp }}
            >
              <span className="text-gold uppercase tracking-[0.4em] text-xs mb-3 font-medium block">
                {dishes[1].tag}
              </span>
              <h2 className="font-serif text-4xl lg:text-5xl font-bold text-white">
                {dishes[1].title.replace(dishes[1].titleGold, "").trim()}{" "}
                <span className="text-gold italic">{dishes[1].titleGold}</span>
              </h2>
              <p className="text-white/65 mt-3 text-base lg:text-lg font-light max-w-xl mx-auto">
                {dishes[1].sub}
              </p>
            </motion.div>
          </motion.div>

          {/* DISH 3 — zoom in from far + slight rotate */}
          <motion.div className="absolute inset-0 z-30" style={{ opacity: d3Opacity }}>
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse at center, rgba(0,50,30,0.35) 0%, rgba(0,20,10,0.12) 40%, #0a0000 70%)",
              }}
            />
            <motion.div
              className="absolute inset-0 flex items-center justify-center pointer-events-none"
              style={{ opacity: glowOpacities[2] }}
            >
              <div
                style={{
                  width: 520,
                  height: 520,
                  borderRadius: "50%",
                  background:
                    "radial-gradient(circle, rgba(212,175,55,0.32) 0%, rgba(80,180,80,0.08) 40%, transparent 65%)",
                  filter: "blur(28px)",
                }}
              />
            </motion.div>

            <motion.div
              className="absolute inset-0 flex items-center justify-center"
              style={{ scale: d3BaseScale, rotate: d3Rotate }}
            >
              <div className="relative">
                <div
                  className="w-72 h-72 lg:w-[22rem] lg:h-[22rem] rounded-full overflow-hidden"
                  style={{
                    border: "3px solid rgba(212,175,55,0.65)",
                    boxShadow:
                      "0 0 60px rgba(212,175,55,0.45), 0 0 20px rgba(212,175,55,0.65), inset 0 0 30px rgba(0,0,0,0.3)",
                  }}
                >
                  <img
                    src={dishes[2].img}
                    alt={dishes[2].alt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <motion.div
                  className="absolute inset-0 rounded-full border border-gold/30"
                  animate={{ scale: [1, 1.22, 1], opacity: [0.7, 0, 0.7] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                />
              </div>
            </motion.div>

            <motion.div
              className="absolute bottom-14 left-0 right-0 text-center px-8"
              style={{ y: d3TextY, opacity: d3TextOp }}
            >
              <span className="text-gold uppercase tracking-[0.4em] text-xs mb-3 font-medium block">
                {dishes[2].tag}
              </span>
              <h2 className="font-serif text-4xl lg:text-5xl font-bold text-white">
                {dishes[2].title.replace(dishes[2].titleGold, "").trim()}{" "}
                <span className="text-gold italic">{dishes[2].titleGold}</span>
              </h2>
              <p className="text-white/65 mt-3 text-base lg:text-lg font-light max-w-xl mx-auto">
                {dishes[2].sub}
              </p>
            </motion.div>
          </motion.div>

          {/* DISH 4 — rotateY from left */}
          <motion.div className="absolute inset-0 z-40" style={{ opacity: d4Opacity }}>
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse at center, rgba(100,40,0,0.4) 0%, rgba(40,10,0,0.15) 40%, #0a0000 70%)",
              }}
            />
            <motion.div
              className="absolute inset-0 flex items-center justify-center pointer-events-none"
              style={{ opacity: glowOpacities[3] }}
            >
              <div
                style={{
                  width: 520,
                  height: 520,
                  borderRadius: "50%",
                  background:
                    "radial-gradient(circle, rgba(212,175,55,0.35) 0%, rgba(212,175,55,0.08) 40%, transparent 65%)",
                  filter: "blur(28px)",
                }}
              />
            </motion.div>

            <motion.div
              className="absolute inset-0 flex items-center justify-center"
              style={{ rotateY: d4RotY, scale: d4Scale, x: d4X, transformStyle: "preserve-3d" }}
            >
              <div className="relative">
                <div
                  className="w-72 h-72 lg:w-[22rem] lg:h-[22rem] rounded-full overflow-hidden"
                  style={{
                    border: "3px solid rgba(212,175,55,0.65)",
                    boxShadow:
                      "0 0 60px rgba(212,175,55,0.5), 0 0 20px rgba(212,175,55,0.7), inset 0 0 30px rgba(0,0,0,0.3)",
                  }}
                >
                  <img
                    src={dishes[3].img}
                    alt={dishes[3].alt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <motion.div
                  className="absolute inset-0 rounded-full border border-gold/30"
                  animate={{ scale: [1, 1.22, 1], opacity: [0.7, 0, 0.7] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                />
              </div>
            </motion.div>

            <motion.div
              className="absolute bottom-14 left-0 right-0 text-center px-8"
              style={{ y: d4TextY, opacity: d4TextOp }}
            >
              <span className="text-gold uppercase tracking-[0.4em] text-xs mb-3 font-medium block">
                {dishes[3].tag}
              </span>
              <h2 className="font-serif text-4xl lg:text-5xl font-bold text-white">
                {dishes[3].title.replace(dishes[3].titleGold, "").trim()}{" "}
                <span className="text-gold italic">{dishes[3].titleGold}</span>
              </h2>
              <p className="text-white/65 mt-3 text-base lg:text-lg font-light max-w-xl mx-auto">
                {dishes[3].sub}
              </p>
            </motion.div>
          </motion.div>

          {/* Progress dots */}
          <div className="absolute right-6 top-1/2 -translate-y-1/2 flex flex-col gap-3 z-50">
            {dotFills.map((fill, i) => (
              <motion.div
                key={i}
                className="w-2 h-2 rounded-full border border-gold/50"
                style={{ backgroundColor: fill }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Mobile: sequential cards */}
      <div className="block md:hidden" style={{ background: "#0a0000" }}>
        {dishes.map((dish, i) => (
          <motion.div
            key={i}
            className="relative flex flex-col items-center justify-center py-16 px-6 text-center"
            style={{ minHeight: "80vh" }}
            initial={{ opacity: 0, y: 48 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <div
              className="w-56 h-56 rounded-full overflow-hidden mb-8"
              style={{
                border: "3px solid rgba(212,175,55,0.6)",
                boxShadow: "0 0 40px rgba(212,175,55,0.4)",
              }}
            >
              <img src={dish.img} alt={dish.alt} className="w-full h-full object-cover" />
            </div>
            <span className="text-gold uppercase tracking-[0.35em] text-xs mb-3 font-medium">
              {dish.tag}
            </span>
            <h2 className="font-serif text-3xl font-bold text-white leading-tight mb-3">
              {dish.title.replace(dish.titleGold, "").trim()}{" "}
              <span className="text-gold italic">{dish.titleGold}</span>
            </h2>
            <p className="text-white/60 text-sm font-light leading-relaxed max-w-xs">{dish.sub}</p>
            {i < dishes.length - 1 && (
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1px] h-10 bg-gradient-to-b from-gold/30 to-transparent" />
            )}
          </motion.div>
        ))}
      </div>
    </>
  );
}
