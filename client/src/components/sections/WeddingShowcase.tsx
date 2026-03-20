import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

import decorImg from "@/assets/images/gallery-decor.jpg";
import serviceDecorImg from "@/assets/images/service-decor.jpg";
import coupleImg from "@/assets/images/gallery-couple.jpg";
import heroBg from "@/assets/images/hero-bg.jpg";
import dessertImg from "@/assets/images/indian-desserts-hd.jpg";
import jalobiImg from "@/assets/images/jalebi-gulab-jamun-gallery.jpg";
import foodImg from "@/assets/images/gallery-food.jpg";
import sweetsImg from "@/assets/images/gallery-sweets.jpg";

const petals = [
  { x: "5%",  y: "10%", size: 10, drift: 25,  dur: 4.5, delay: 0,   isGold: true  },
  { x: "20%", y: "0%",  size: 7,  drift: -20, dur: 5.2, delay: 0.8, isGold: false },
  { x: "40%", y: "5%",  size: 12, drift: 15,  dur: 3.8, delay: 0.3, isGold: true  },
  { x: "60%", y: "2%",  size: 8,  drift: -30, dur: 6.0, delay: 1.2, isGold: false },
  { x: "75%", y: "8%",  size: 9,  drift: 20,  dur: 4.8, delay: 0.5, isGold: true  },
  { x: "90%", y: "3%",  size: 6,  drift: -15, dur: 5.5, delay: 1.7, isGold: false },
  { x: "15%", y: "20%", size: 11, drift: 30,  dur: 4.2, delay: 0.2, isGold: false },
  { x: "50%", y: "15%", size: 8,  drift: -20, dur: 5.0, delay: 0.9, isGold: true  },
  { x: "80%", y: "25%", size: 13, drift: 18,  dur: 4.6, delay: 0.4, isGold: false },
  { x: "30%", y: "12%", size: 7,  drift: -25, dur: 5.8, delay: 1.4, isGold: true  },
  { x: "65%", y: "18%", size: 10, drift: 22,  dur: 3.9, delay: 0.7, isGold: false },
  { x: "45%", y: "30%", size: 6,  drift: -18, dur: 6.2, delay: 1.0, isGold: true  },
];

const bokehDots = [
  { x: "12%", y: "30%", size: 80,  blur: 20, dur: 4, delay: 0   },
  { x: "70%", y: "15%", size: 120, blur: 30, dur: 5, delay: 1   },
  { x: "85%", y: "55%", size: 60,  blur: 15, dur: 3, delay: 0.5 },
  { x: "5%",  y: "60%", size: 100, blur: 25, dur: 6, delay: 1.5 },
  { x: "45%", y: "80%", size: 70,  blur: 18, dur: 4, delay: 0.8 },
  { x: "30%", y: "20%", size: 90,  blur: 22, dur: 5, delay: 0.3 },
  { x: "60%", y: "70%", size: 55,  blur: 14, dur: 3, delay: 1.2 },
];

export function WeddingShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const scene1Opacity     = useTransform(scrollYProgress, [0, 0.07, 0.27, 0.37], [0, 1, 1, 0]);
  const scene1BgScale     = useTransform(scrollYProgress, [0, 0.37], [1.0, 1.18]);
  const scene1FgScale     = useTransform(scrollYProgress, [0, 0.37], [1.06, 1.22]);
  const scene1TextY       = useTransform(scrollYProgress, [0.02, 0.12, 0.27, 0.37], [60, 0, 0, -60]);
  const scene1TextOp      = useTransform(scrollYProgress, [0.04, 0.13, 0.27, 0.36], [0, 1, 1, 0]);

  const scene2Opacity = useTransform(scrollYProgress, [0.31, 0.41, 0.59, 0.69], [0, 1, 1, 0]);
  const scene2BgY     = useTransform(scrollYProgress, [0.33, 0.67], ["0%", "-10%"]);
  const scene2FgY     = useTransform(scrollYProgress, [0.33, 0.67], ["5%", "-8%"]);
  const scene2TextY   = useTransform(scrollYProgress, [0.33, 0.43, 0.59, 0.69], [60, 0, 0, -60]);
  const scene2TextOp  = useTransform(scrollYProgress, [0.35, 0.44, 0.59, 0.68], [0, 1, 1, 0]);
  const bokehOp       = useTransform(scrollYProgress, [0.33, 0.43, 0.59, 0.69], [0, 1, 1, 0]);

  const scene3Opacity  = useTransform(scrollYProgress, [0.63, 0.73, 0.95, 1.0], [0, 1, 1, 0.9]);
  const scene3BgScale  = useTransform(scrollYProgress, [0.67, 1.0], [1.0, 1.22]);
  const foodScale      = useTransform(scrollYProgress, [0.69, 0.90], [0.15, 1.6]);
  const foodOpacity    = useTransform(scrollYProgress, [0.67, 0.76], [0, 1]);
  const glowOpacity    = useTransform(scrollYProgress, [0.73, 0.90], [0, 0.8]);
  const scene3TextY    = useTransform(scrollYProgress, [0.69, 0.79, 0.93, 1.0], [60, 0, 0, -40]);
  const scene3TextOp   = useTransform(scrollYProgress, [0.71, 0.80, 0.93, 0.99], [0, 1, 1, 0]);

  const sat0Scale   = useTransform(scrollYProgress, [0.71, 0.86], [0, 1]);
  const sat0Opacity = useTransform(scrollYProgress, [0.71, 0.80], [0, 1]);
  const sat1Scale   = useTransform(scrollYProgress, [0.74, 0.88], [0, 1]);
  const sat1Opacity = useTransform(scrollYProgress, [0.74, 0.83], [0, 1]);
  const sat2Scale   = useTransform(scrollYProgress, [0.77, 0.91], [0, 1]);
  const sat2Opacity = useTransform(scrollYProgress, [0.77, 0.86], [0, 1]);
  const sat3Scale   = useTransform(scrollYProgress, [0.80, 0.93], [0, 1]);
  const sat3Opacity = useTransform(scrollYProgress, [0.80, 0.89], [0, 1]);

  const dot1Bg = useTransform(scrollYProgress, v => v < 0.33 ? "#D4AF37" : "transparent");
  const dot2Bg = useTransform(scrollYProgress, v => v >= 0.33 && v < 0.67 ? "#D4AF37" : "transparent");
  const dot3Bg = useTransform(scrollYProgress, v => v >= 0.67 ? "#D4AF37" : "transparent");

  return (
    <>
      {/* Desktop: sticky 3-scene scroll */}
      <div ref={containerRef} className="relative h-[300vh] hidden md:block">
        <div className="sticky top-0 h-screen overflow-hidden bg-black" style={{ perspective: "1200px" }}>

          {/* SCENE 1 — Flowers & Floral Welcome */}
          <motion.div className="absolute inset-0 z-10" style={{ opacity: scene1Opacity }}>
            {/* Back floral layer: rose petal table (gallery-decor.jpg) */}
            <motion.img
              src={decorImg}
              alt="Wedding table with rose petals"
              className="absolute inset-0 w-full h-full object-cover"
              style={{ scale: scene1BgScale }}
            />
            {/* Front floral layer: pink hydrangea & bokeh (service-decor.jpg) blended over */}
            <motion.img
              src={serviceDecorImg}
              alt="Wedding floral decor with pink roses and bokeh lights"
              className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-lighten"
              style={{ scale: scene1FgScale }}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/20 to-black/70" />

            {petals.map((p, i) => (
              <motion.div
                key={i}
                className="absolute rounded-full pointer-events-none"
                style={{
                  left: p.x,
                  top: p.y,
                  width: p.size,
                  height: p.size,
                  background: p.isGold
                    ? "rgba(212,175,55,0.8)"
                    : "rgba(220,80,140,0.75)",
                }}
                animate={{
                  y: [0, 180, 420],
                  x: [0, p.drift, p.drift * 1.6],
                  rotate: [0, 180, 360],
                  opacity: [0, 0.9, 0],
                }}
                transition={{
                  duration: p.dur,
                  delay: p.delay,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            ))}

            <motion.div
              className="absolute inset-0 flex flex-col items-center justify-center text-center px-8"
              style={{ y: scene1TextY, opacity: scene1TextOp }}
            >
              <span className="text-gold uppercase tracking-[0.4em] text-sm mb-4 font-medium">
                Wedding Showcase
              </span>
              <h2 className="font-serif text-5xl lg:text-7xl font-bold text-white leading-tight drop-shadow-2xl">
                Where Every <br />
                <span className="text-gold italic">Detail Blooms</span>
              </h2>
              <p className="text-white/80 mt-6 text-lg lg:text-xl max-w-2xl font-light leading-relaxed">
                Flowers, royal decor, and marigold grandeur woven into every
                celebration we craft.
              </p>
            </motion.div>
          </motion.div>

          {/* SCENE 2 — Wedding Couple */}
          <motion.div className="absolute inset-0 z-20" style={{ opacity: scene2Opacity }}>
            <motion.img
              src={heroBg}
              alt="Royal wedding venue"
              className="absolute inset-0 w-full h-full object-cover scale-110"
              style={{ y: scene2BgY }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/50 to-black/10" />

            <motion.div
              className="absolute right-0 top-0 h-full flex items-end justify-end overflow-hidden"
              style={{ y: scene2FgY, width: "55%" }}
            >
              <img
                src={coupleImg}
                alt="Indian wedding couple with mehndi"
                className="h-[95%] w-auto object-contain object-bottom"
                style={{
                  filter: "drop-shadow(-20px 0 40px rgba(0,0,0,0.8))",
                }}
              />
            </motion.div>

            <motion.div className="absolute inset-0 pointer-events-none" style={{ opacity: bokehOp }}>
              {bokehDots.map((b, i) => (
                <motion.div
                  key={i}
                  className="absolute rounded-full"
                  style={{
                    width: b.size,
                    height: b.size,
                    left: b.x,
                    top: b.y,
                    background:
                      "radial-gradient(circle, rgba(212,175,55,0.45) 0%, transparent 70%)",
                    filter: `blur(${b.blur}px)`,
                  }}
                  animate={{ y: [0, -25, 0], opacity: [0.2, 0.65, 0.2] }}
                  transition={{
                    duration: b.dur,
                    delay: b.delay,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              ))}
            </motion.div>

            <motion.div
              className="absolute inset-0 flex flex-col justify-center px-12 lg:px-24"
              style={{ y: scene2TextY, opacity: scene2TextOp }}
            >
              <span className="text-gold uppercase tracking-[0.4em] text-sm mb-4 font-medium">
                Your Royal Union
              </span>
              <h2 className="font-serif text-5xl lg:text-7xl font-bold text-white leading-tight max-w-xl">
                Crafted for <br />
                <span className="text-gold italic">Your Special Day</span>
              </h2>
              <p className="text-white/75 mt-6 text-lg lg:text-xl max-w-md font-light leading-relaxed">
                Making weddings unforgettable across Madhya Pradesh and beyond
                since 1990.
              </p>
            </motion.div>
          </motion.div>

          {/* SCENE 3 — Indian Food Pop-Out */}
          <motion.div className="absolute inset-0 z-30" style={{ opacity: scene3Opacity }}>
            <motion.div className="absolute inset-0" style={{ scale: scene3BgScale }}>
              <div className="absolute inset-0 bg-black" />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "radial-gradient(ellipse at center, rgba(130,65,0,0.45) 0%, rgba(80,20,0,0.2) 40%, black 70%)",
                }}
              />
            </motion.div>

            {/* Gold burst glow */}
            <motion.div
              className="absolute inset-0 flex items-center justify-center pointer-events-none"
              style={{ opacity: glowOpacity }}
            >
              <div
                className="w-[700px] h-[700px] rounded-full"
                style={{
                  background:
                    "radial-gradient(circle, rgba(212,175,55,0.4) 0%, rgba(212,175,55,0.12) 35%, transparent 65%)",
                  filter: "blur(30px)",
                }}
              />
            </motion.div>

            {/* Satellite food items — all 4 required Indian food assets */}
            <motion.div
              className="absolute"
              style={{ left: "6%", top: "16%", scale: sat0Scale, opacity: sat0Opacity }}
            >
              <img
                src={foodImg}
                alt="Indian food spread"
                className="w-28 h-28 object-cover rounded-full border-2 border-gold/50"
                style={{ filter: "drop-shadow(0 0 18px rgba(212,175,55,0.5)) brightness(1.1)" }}
              />
            </motion.div>
            <motion.div
              className="absolute"
              style={{ right: "6%", top: "12%", scale: sat1Scale, opacity: sat1Opacity }}
            >
              <img
                src={sweetsImg}
                alt="Wedding celebration sweets"
                className="w-28 h-28 object-cover rounded-full border-2 border-gold/50"
                style={{ filter: "drop-shadow(0 0 18px rgba(212,175,55,0.5)) brightness(1.1)" }}
              />
            </motion.div>
            <motion.div
              className="absolute"
              style={{ right: "8%", bottom: "18%", scale: sat2Scale, opacity: sat2Opacity }}
            >
              <img
                src={jalobiImg}
                alt="Jalebi and gulab jamun Indian sweets"
                className="w-28 h-28 object-cover rounded-full border-2 border-gold/50"
                style={{ filter: "drop-shadow(0 0 18px rgba(212,175,55,0.5)) brightness(1.1)" }}
              />
            </motion.div>
            <motion.div
              className="absolute"
              style={{ left: "7%", bottom: "22%", scale: sat3Scale, opacity: sat3Opacity }}
            >
              <img
                src={dessertImg}
                alt="Gulab jamun Indian dessert"
                className="w-28 h-28 object-cover rounded-full border-2 border-gold/50"
                style={{ filter: "drop-shadow(0 0 18px rgba(212,175,55,0.5)) brightness(1.1)" }}
              />
            </motion.div>

            {/* MAIN FOOD — 3D pop-out */}
            <motion.div
              className="absolute inset-0 flex items-center justify-center"
              style={{ scale: foodScale, opacity: foodOpacity }}
            >
              <div className="relative">
                <img
                  src={dessertImg}
                  alt="Indian dessert gulab jamun — coming towards viewer"
                  className="w-64 h-64 lg:w-96 lg:h-96 object-cover rounded-full border-4 border-gold/70"
                  style={{
                    filter:
                      "drop-shadow(0 0 80px rgba(212,175,55,0.7)) drop-shadow(0 0 30px rgba(212,175,55,0.9))",
                  }}
                />
                <div
                  className="absolute inset-0 rounded-full"
                  style={{
                    background:
                      "radial-gradient(circle at 30% 25%, rgba(255,255,255,0.18), transparent 55%)",
                  }}
                />
                {/* Gold ring pulse */}
                <motion.div
                  className="absolute inset-0 rounded-full border-2 border-gold/40"
                  animate={{ scale: [1, 1.25, 1], opacity: [0.8, 0, 0.8] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                />
              </div>
            </motion.div>

            <motion.div
              className="absolute bottom-12 left-0 right-0 text-center px-8"
              style={{ y: scene3TextY, opacity: scene3TextOp }}
            >
              <span className="text-gold uppercase tracking-[0.4em] text-sm mb-3 font-medium block">
                Culinary Excellence
              </span>
              <h2 className="font-serif text-4xl lg:text-6xl font-bold text-white">
                Flavors <span className="text-gold italic">Served on Silver</span>
              </h2>
              <p className="text-white/65 mt-3 text-base lg:text-lg font-light">
                From royal platters to divine Indian sweets — crafted for your
                cherished memories.
              </p>
            </motion.div>
          </motion.div>

          {/* Scene progress dots */}
          <div className="absolute right-5 top-1/2 -translate-y-1/2 flex flex-col gap-3 z-40">
            <motion.div
              className="w-2 h-2 rounded-full border border-gold/60"
              style={{ backgroundColor: dot1Bg }}
            />
            <motion.div
              className="w-2 h-2 rounded-full border border-gold/60"
              style={{ backgroundColor: dot2Bg }}
            />
            <motion.div
              className="w-2 h-2 rounded-full border border-gold/60"
              style={{ backgroundColor: dot3Bg }}
            />
          </div>
        </div>
      </div>

      {/* Mobile: sequential scroll-fade panels */}
      <div className="block md:hidden">
        {[
          {
            img: serviceDecorImg,
            tag: "Wedding Showcase",
            heading: "Where Every Detail Blooms",
            headingGold: "Detail Blooms",
            sub: "Flowers, royal decor, and marigold grandeur woven into every celebration.",
            overlayFrom: "from-black/60",
          },
          {
            img: coupleImg,
            tag: "Your Royal Union",
            heading: "Crafted for Your Special Day",
            headingGold: "Your Special Day",
            sub: "Making weddings unforgettable across Madhya Pradesh since 1990.",
            overlayFrom: "from-black/70",
          },
          {
            img: dessertImg,
            tag: "Culinary Excellence",
            heading: "Flavors Served on Silver",
            headingGold: "Served on Silver",
            sub: "From royal platters to divine Indian sweets — crafted for your memories.",
            overlayFrom: "from-black/60",
          },
        ].map((scene, i) => (
          <motion.div
            key={i}
            className="relative h-[85vh] overflow-hidden"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <img
              src={scene.img}
              alt={scene.tag}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div
              className={`absolute inset-0 bg-gradient-to-t ${scene.overlayFrom} via-black/30 to-transparent`}
            />
            <div className="absolute inset-0 flex flex-col items-center justify-end text-center pb-12 px-6">
              <span className="text-gold uppercase tracking-[0.3em] text-xs mb-3 font-medium">
                {scene.tag}
              </span>
              <h2 className="font-serif text-3xl font-bold text-white leading-tight">
                {scene.heading.replace(scene.headingGold, "").trim()}{" "}
                <span className="text-gold italic">{scene.headingGold}</span>
              </h2>
              <p className="text-white/70 mt-3 text-sm font-light leading-relaxed max-w-xs">
                {scene.sub}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </>
  );
}
