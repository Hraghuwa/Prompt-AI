import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Phone, MessageCircle } from "lucide-react";
import { useRef, useState, useEffect } from "react";
import entranceBg from "@/assets/images/gallery-entrance.jpg";
import logoImg from "@/assets/images/logo.jpg";

const GATE_OPEN_DELAY    = 800;
const PETAL_START_DELAY  = 1400;
const LOGO_SHOW_DELAY    = 3800;
const CONTENT_SHOW_DELAY = 4400;

const petalConfigs = [
  { x: "6%",  size: 8,  drift: 28,  dur: 4.2, delay: 0.0, color: "rgba(220,70,130,0.85)"  },
  { x: "16%", size: 6,  drift: -22, dur: 5.1, delay: 0.5, color: "rgba(212,175,55,0.75)"  },
  { x: "28%", size: 10, drift: 18,  dur: 3.8, delay: 0.2, color: "rgba(220,70,130,0.75)"  },
  { x: "42%", size: 7,  drift: -30, dur: 5.5, delay: 0.9, color: "rgba(212,175,55,0.8)"   },
  { x: "55%", size: 9,  drift: 24,  dur: 4.0, delay: 0.4, color: "rgba(220,70,130,0.8)"   },
  { x: "67%", size: 6,  drift: -18, dur: 5.8, delay: 0.7, color: "rgba(212,175,55,0.7)"   },
  { x: "78%", size: 11, drift: 20,  dur: 4.5, delay: 0.3, color: "rgba(220,70,130,0.7)"   },
  { x: "88%", size: 7,  drift: -25, dur: 5.2, delay: 1.2, color: "rgba(212,175,55,0.8)"   },
  { x: "22%", size: 8,  drift: 32,  dur: 4.8, delay: 0.8, color: "rgba(220,70,130,0.75)"  },
  { x: "61%", size: 9,  drift: -20, dur: 3.9, delay: 0.6, color: "rgba(212,175,55,0.75)"  },
  { x: "36%", size: 6,  drift: 15,  dur: 6.0, delay: 1.4, color: "rgba(220,70,130,0.8)"   },
  { x: "73%", size: 8,  drift: -28, dur: 4.3, delay: 1.0, color: "rgba(212,175,55,0.7)"   },
];

const mandalaPetals8 = Array.from({ length: 8 }, (_, i) => {
  const a = (i * 45 * Math.PI) / 180;
  return {
    x1: 150 + Math.cos(a) * 33,
    y1: 318 + Math.sin(a) * 33,
    x2: 150 + Math.cos(a) * 76,
    y2: 318 + Math.sin(a) * 76,
  };
});

function GatePatternSimple() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 300 580"
      className="absolute inset-0 w-full h-full"
      fill="none"
      style={{ opacity: 0.18 }}
    >
      <rect x="8" y="8" width="284" height="564" stroke="#D4AF37" strokeWidth="1.5" />
      <rect x="16" y="16" width="268" height="548" stroke="#D4AF37" strokeWidth="0.5" />
      <path d="M 35 35 L 68 35" stroke="#D4AF37" strokeWidth="1.2" />
      <path d="M 35 35 L 35 68" stroke="#D4AF37" strokeWidth="1.2" />
      <path d="M 265 35 L 232 35" stroke="#D4AF37" strokeWidth="1.2" />
      <path d="M 265 35 L 265 68" stroke="#D4AF37" strokeWidth="1.2" />
      <path d="M 35 545 L 68 545" stroke="#D4AF37" strokeWidth="1.2" />
      <path d="M 35 545 L 35 512" stroke="#D4AF37" strokeWidth="1.2" />
      <path d="M 265 545 L 232 545" stroke="#D4AF37" strokeWidth="1.2" />
      <path d="M 265 545 L 265 512" stroke="#D4AF37" strokeWidth="1.2" />
      <circle cx="150" cy="290" r="30" stroke="#D4AF37" strokeWidth="1" />
      <circle cx="150" cy="290" r="12" stroke="#D4AF37" strokeWidth="0.7" fill="rgba(212,175,55,0.2)" />
    </svg>
  );
}

function GatePattern() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 300 580"
      className="absolute inset-0 w-full h-full"
      fill="none"
      style={{ opacity: 0.22 }}
    >
      <rect x="8" y="8" width="284" height="564" stroke="#D4AF37" strokeWidth="1.5" />
      <rect x="16" y="16" width="268" height="548" stroke="#D4AF37" strokeWidth="0.5" />

      <path d="M 35 35 L 68 35" stroke="#D4AF37" strokeWidth="1.3" />
      <path d="M 35 35 L 35 68" stroke="#D4AF37" strokeWidth="1.3" />
      <path d="M 265 35 L 232 35" stroke="#D4AF37" strokeWidth="1.3" />
      <path d="M 265 35 L 265 68" stroke="#D4AF37" strokeWidth="1.3" />
      <path d="M 35 545 L 68 545" stroke="#D4AF37" strokeWidth="1.3" />
      <path d="M 35 545 L 35 512" stroke="#D4AF37" strokeWidth="1.3" />
      <path d="M 265 545 L 232 545" stroke="#D4AF37" strokeWidth="1.3" />
      <path d="M 265 545 L 265 512" stroke="#D4AF37" strokeWidth="1.3" />

      <path d="M 70 168 Q 150 80 230 168" stroke="#D4AF37" strokeWidth="1.3" />
      <circle cx="150" cy="118" r="22" stroke="#D4AF37" strokeWidth="1" />
      <circle cx="150" cy="118" r="10" stroke="#D4AF37" strokeWidth="0.8" fill="rgba(212,175,55,0.2)" />
      <line x1="150" y1="96" x2="150" y2="60" stroke="#D4AF37" strokeWidth="0.8" />
      <polygon points="150,46 158,62 150,78 142,62" stroke="#D4AF37" strokeWidth="0.8" fill="rgba(212,175,55,0.15)" />

      <line x1="30" y1="178" x2="270" y2="178" stroke="#D4AF37" strokeWidth="0.8" strokeDasharray="8 5" />
      <line x1="30" y1="488" x2="270" y2="488" stroke="#D4AF37" strokeWidth="0.8" strokeDasharray="8 5" />

      <circle cx="150" cy="318" r="76" stroke="#D4AF37" strokeWidth="1.2" />
      <circle cx="150" cy="318" r="54" stroke="#D4AF37" strokeWidth="0.7" />
      <circle cx="150" cy="318" r="33" stroke="#D4AF37" strokeWidth="0.7" />
      <circle cx="150" cy="318" r="12" stroke="#D4AF37" strokeWidth="1" fill="rgba(212,175,55,0.25)" />
      {mandalaPetals8.map((p, i) => (
        <line key={i} x1={p.x1} y1={p.y1} x2={p.x2} y2={p.y2} stroke="#D4AF37" strokeWidth="0.7" />
      ))}

      <line x1="150" y1="80" x2="150" y2="175" stroke="#D4AF37" strokeWidth="0.5" strokeDasharray="4 4" />
      <line x1="150" y1="488" x2="150" y2="540" stroke="#D4AF37" strokeWidth="0.5" strokeDasharray="4 4" />

      <polygon
        points="150,507 167,530 150,552 133,530"
        stroke="#D4AF37"
        strokeWidth="1"
        fill="rgba(212,175,55,0.1)"
      />
    </svg>
  );
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const [gatesOpen, setGatesOpen]           = useState(false);
  const [petalsVisible, setPetalsVisible]   = useState(false);
  const [logoVisible, setLogoVisible]       = useState(false);
  const [contentVisible, setContentVisible] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const bgY            = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const bgScale        = useTransform(scrollYProgress, [0, 1], [1, 1.2]);
  const contentY       = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 1], [0.5, 0.88]);

  useEffect(() => {
    const t1 = setTimeout(() => setGatesOpen(true), GATE_OPEN_DELAY);
    const t2 = setTimeout(() => setPetalsVisible(true), PETAL_START_DELAY);
    const t3 = setTimeout(() => setLogoVisible(true), LOGO_SHOW_DELAY);
    const t4 = setTimeout(() => setContentVisible(true), CONTENT_SHOW_DELAY);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-screen w-full overflow-hidden flex items-center justify-center"
    >
      {/* Background image */}
      <motion.div className="absolute inset-0 z-0" style={{ y: bgY, scale: bgScale }}>
        <motion.div
          className="absolute inset-0 bg-black z-10"
          style={{ opacity: overlayOpacity }}
        />
        <img
          src={entranceBg}
          alt="Royal Wedding Setting"
          className="w-full h-full object-cover"
        />
      </motion.div>

      {/* Rose petals */}
      {petalsVisible &&
        petalConfigs.map((p, i) => (
          <motion.div
            key={i}
            className="absolute pointer-events-none"
            style={{
              left: p.x,
              top: "-28px",
              width: p.size,
              height: p.size,
              borderRadius: "50% 0 50% 0",
              background: p.color,
              zIndex: 15,
            }}
            animate={{
              y: ["0vh", "115vh"],
              x: [0, p.drift, p.drift * 1.6],
              rotate: [0, 360, 720],
              opacity: [0, 0.9, 0.75, 0],
            }}
            transition={{
              duration: p.dur,
              delay: p.delay,
              repeat: Infinity,
              ease: "easeIn",
            }}
          />
        ))}

      {/* Logo reveal — scales in from centre after gates open, before text */}
      {logoVisible && (
        <motion.div
          className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none"
          style={{ y: contentY, opacity: contentOpacity }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: contentVisible ? 0 : 1, scale: 1 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <img
              src={logoImg}
              alt="Raghuwanshi Caters Logo"
              className="w-24 h-24 md:w-28 md:h-28 rounded-full object-cover"
              style={{
                border: "2px solid rgba(212,175,55,0.7)",
                boxShadow: "0 0 40px rgba(212,175,55,0.5)",
              }}
            />
          </motion.div>
        </motion.div>
      )}

      {/* Content — outer handles Y parallax, middle handles scroll-fade, inner handles mount-fade */}
      <motion.div
        className="absolute inset-0 z-20 flex items-center justify-center"
        style={{ y: contentY }}
      >
        <motion.div className="w-full flex items-center justify-center" style={{ opacity: contentOpacity }}>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: contentVisible ? 1 : 0 }}
            transition={{ duration: 0.9 }}
            className="container mx-auto px-4 text-center text-white"
          >
            {/* Logo above headline (visible inside content after mount) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: contentVisible ? 1 : 0, scale: contentVisible ? 1 : 0.5 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="flex justify-center mb-5"
            >
              <img
                src={logoImg}
                alt="Raghuwanshi Caters Logo"
                className="w-16 h-16 md:w-20 md:h-20 rounded-full object-cover"
                style={{
                  border: "2px solid rgba(212,175,55,0.6)",
                  boxShadow: "0 0 28px rgba(212,175,55,0.4)",
                }}
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: contentVisible ? 1 : 0, y: contentVisible ? 0 : 22 }}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              <h2 className="text-gold tracking-[0.2em] uppercase text-sm md:text-base mb-6 font-medium">
                Royal Hospitality Since 1990
              </h2>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: contentVisible ? 1 : 0, y: contentVisible ? 0 : 26 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6 max-w-4xl mx-auto"
            >
              Not just catering. <br />
              We create memories{" "}
              <span className="text-gold italic font-light">served on silver.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: contentVisible ? 1 : 0, y: contentVisible ? 0 : 26 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-10 font-light"
            >
              Since 1990, Raghuwanshi Caters has defined premium wedding catering
              and VVIP hospitality,{" "}
              <span className="text-gold font-medium uppercase tracking-wider">
                Rapidly Expanding in Madhya Pradesh
              </span>
              .
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: contentVisible ? 1 : 0, y: contentVisible ? 0 : 26 }}
              transition={{ duration: 0.7, delay: 0.55 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <Button
                size="lg"
                className="rounded-none bg-gold hover:bg-white text-black border-2 border-gold hover:border-white transition-all duration-300 min-w-[200px] text-sm tracking-widest uppercase h-14"
                asChild
              >
                <a href="tel:+919827785001" data-testid="button-call-hero">
                  <Phone className="w-4 h-4 mr-2" /> Check Availability
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="rounded-none border-white/30 text-white hover:bg-green-600 hover:border-green-600 hover:text-white transition-all duration-300 min-w-[200px] text-sm tracking-widest uppercase h-14 bg-white/5 backdrop-blur-sm"
                asChild
              >
                <a href="https://wa.me/919827785001" data-testid="button-whatsapp-hero">
                  <MessageCircle className="w-4 h-4 mr-2" /> WhatsApp Inquiry
                </a>
              </Button>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: contentVisible ? 0.4 : 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="mt-8 text-xs text-white/40 tracking-widest uppercase"
            >
              Limited Premium Wedding Bookings Per Season
            </motion.p>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      {contentVisible && (
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 10, 0] }}
          transition={{ delay: 0.6, duration: 2, repeat: Infinity }}
        >
          <div className="w-[1px] h-16 bg-gradient-to-b from-transparent via-gold to-transparent" />
        </motion.div>
      )}

      {/* ─── Gate doors overlay ─── */}
      <div
        className="absolute inset-0 z-30 pointer-events-none"
        style={{ perspective: "1800px" }}
      >
        {/* Left gate */}
        <motion.div
          className="absolute inset-y-0 left-0 w-1/2"
          style={{ transformOrigin: "left center", transformStyle: "preserve-3d" }}
          initial={{ rotateY: 0 }}
          animate={{ rotateY: gatesOpen ? -115 : 0 }}
          transition={{ duration: 3.5, ease: [0.22, 0.61, 0.36, 1] }}
        >
          <div
            className="absolute inset-0 overflow-hidden"
            style={{
              background: "linear-gradient(to right, #060101 0%, #1d0505 55%, #0e0303 100%)",
              borderRight: "2.5px solid #D4AF37",
              backfaceVisibility: "hidden",
            }}
          >
            <div className="hidden md:block"><GatePattern /></div>
            <div className="block md:hidden"><GatePatternSimple /></div>
            <div
              className="absolute right-0 top-0 w-[2.5px] h-full"
              style={{
                background: "linear-gradient(to bottom, transparent, #D4AF37 20%, #D4AF37 80%, transparent)",
              }}
            />
            <div
              className="absolute top-0 left-0 right-0 h-[3px]"
              style={{
                background: "linear-gradient(to right, transparent, #D4AF37 30%, #D4AF37 70%, transparent)",
                opacity: 0.65,
              }}
            />
            <div
              className="absolute bottom-0 left-0 right-0 h-[3px]"
              style={{
                background: "linear-gradient(to right, transparent, #D4AF37 30%, #D4AF37 70%, transparent)",
                opacity: 0.65,
              }}
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <p
                className="font-serif text-gold/40 tracking-[0.5em] uppercase text-xs select-none"
                style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
              >
                Raghuwanshi
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right gate */}
        <motion.div
          className="absolute inset-y-0 right-0 w-1/2"
          style={{ transformOrigin: "right center", transformStyle: "preserve-3d" }}
          initial={{ rotateY: 0 }}
          animate={{ rotateY: gatesOpen ? 115 : 0 }}
          transition={{ duration: 3.5, ease: [0.22, 0.61, 0.36, 1] }}
        >
          <div
            className="absolute inset-0 overflow-hidden"
            style={{
              background: "linear-gradient(to left, #060101 0%, #1d0505 55%, #0e0303 100%)",
              borderLeft: "2.5px solid #D4AF37",
              backfaceVisibility: "hidden",
            }}
          >
            <div className="hidden md:block"><GatePattern /></div>
            <div className="block md:hidden"><GatePatternSimple /></div>
            <div
              className="absolute left-0 top-0 w-[2.5px] h-full"
              style={{
                background: "linear-gradient(to bottom, transparent, #D4AF37 20%, #D4AF37 80%, transparent)",
              }}
            />
            <div
              className="absolute top-0 left-0 right-0 h-[3px]"
              style={{
                background: "linear-gradient(to right, transparent, #D4AF37 30%, #D4AF37 70%, transparent)",
                opacity: 0.65,
              }}
            />
            <div
              className="absolute bottom-0 left-0 right-0 h-[3px]"
              style={{
                background: "linear-gradient(to right, transparent, #D4AF37 30%, #D4AF37 70%, transparent)",
                opacity: 0.65,
              }}
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <p
                className="font-serif text-gold/40 tracking-[0.5em] uppercase text-xs select-none"
                style={{ writingMode: "vertical-rl" }}
              >
                Caters
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
