import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import logoImg from "@/assets/images/logo.jpg";

export function IntroAnimation({ onComplete }: { onComplete: () => void }) {
  const [phase, setPhase] = useState<"logo" | "text" | "exit">("logo");

  useEffect(() => {
    const t1 = setTimeout(() => setPhase("text"), 1200);
    const t2 = setTimeout(() => setPhase("exit"), 3200);
    const t3 = setTimeout(() => onComplete(), 4000);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {phase !== "exit" ? null : null}
      <motion.div
        className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden"
        style={{ perspective: "1200px" }}
        initial={{ opacity: 1 }}
        animate={phase === "exit" ? { opacity: 0 } : { opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.8, ease: "easeInOut" }}
      >
        <div className="absolute inset-0 bg-black" />

        {Array.from({ length: 40 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: Math.random() * 4 + 1,
              height: Math.random() * 4 + 1,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              background: i % 3 === 0 ? "#D4AF37" : "rgba(255,255,255,0.3)",
            }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{
              opacity: [0, 0.8, 0],
              scale: [0, 1.5, 0],
              y: [0, -100 - Math.random() * 200],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              delay: 0.5 + Math.random() * 2,
              repeat: Infinity,
              ease: "easeOut",
            }}
          />
        ))}

        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "radial-gradient(circle at 50% 50%, rgba(212,175,55,0.08) 0%, transparent 60%)",
          }}
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.5, 1, 0.5],
          }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="relative flex flex-col items-center">
          <motion.div
            initial={{ rotateY: -90, rotateX: 15, scale: 0.3, opacity: 0 }}
            animate={
              phase === "logo" || phase === "text"
                ? { rotateY: 0, rotateX: 0, scale: 1, opacity: 1 }
                : { rotateY: 90, scale: 0.3, opacity: 0 }
            }
            transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            style={{ transformStyle: "preserve-3d" }}
          >
            <div className="relative">
              <motion.div
                className="absolute -inset-4 md:-inset-6 rounded-full"
                style={{
                  background: "conic-gradient(from 0deg, transparent, #D4AF37, transparent, #D4AF37, transparent)",
                }}
                animate={{ rotate: 360 }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              />
              <motion.div
                className="absolute -inset-3 md:-inset-5 rounded-full"
                style={{ background: "black" }}
              />
              <img
                src={logoImg}
                alt="Raghuwanshi Caters Logo"
                className="w-28 h-28 md:w-40 md:h-40 rounded-full relative z-10 object-cover border-2 border-gold/50"
              />
              <motion.div
                className="absolute inset-0 rounded-full z-20"
                initial={{ opacity: 0.5 }}
                animate={{ opacity: 0 }}
                transition={{ duration: 1.5, delay: 0.5 }}
                style={{
                  background: "radial-gradient(circle, rgba(212,175,55,0.4) 0%, transparent 70%)",
                }}
              />
            </div>
          </motion.div>

          <motion.div
            className="mt-8 text-center"
            initial={{ opacity: 0, y: 30, rotateX: 45 }}
            animate={
              phase === "text"
                ? { opacity: 1, y: 0, rotateX: 0 }
                : phase === "logo"
                ? { opacity: 0, y: 30, rotateX: 45 }
                : { opacity: 0, y: -30 }
            }
            transition={{ duration: 0.8, ease: "easeOut" }}
            style={{ transformStyle: "preserve-3d" }}
          >
            <h1 className="font-serif text-3xl md:text-5xl font-bold text-white tracking-wide">
              <span className="text-gold">Raghuwanshi</span> Caters
            </h1>
            <motion.div
              className="h-[1px] bg-gradient-to-r from-transparent via-gold to-transparent mt-4 mx-auto"
              initial={{ width: 0 }}
              animate={phase === "text" ? { width: "100%" } : { width: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            />
            <motion.p
              className="text-white/60 text-sm md:text-base tracking-[0.3em] uppercase mt-4 font-light"
              initial={{ opacity: 0, letterSpacing: "0.5em" }}
              animate={
                phase === "text"
                  ? { opacity: 1, letterSpacing: "0.3em" }
                  : { opacity: 0 }
              }
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              Royal Hospitality Since 1990
            </motion.p>
          </motion.div>
        </div>

        <motion.div
          className="absolute bottom-0 left-0 right-0 h-1 bg-gold/80 origin-left"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 3.2, ease: "easeInOut" }}
        />
      </motion.div>
    </AnimatePresence>
  );
}
