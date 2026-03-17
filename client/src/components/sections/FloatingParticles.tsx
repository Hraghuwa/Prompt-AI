import { motion } from "framer-motion";

const particles = Array.from({ length: 30 }).map((_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 3 + 1,
  duration: 8 + Math.random() * 12,
  delay: Math.random() * 5,
  isGold: i % 4 === 0,
}));

export function FloatingParticles() {
  return (
    <div className="fixed inset-0 pointer-events-none z-[5] overflow-hidden">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            width: p.size,
            height: p.size,
            left: `${p.x}%`,
            top: `${p.y}%`,
            background: p.isGold
              ? "radial-gradient(circle, #D4AF37 0%, transparent 70%)"
              : "radial-gradient(circle, rgba(255,255,255,0.6) 0%, transparent 70%)",
          }}
          animate={{
            y: [0, -300, -600],
            x: [0, Math.sin(p.id) * 50, Math.sin(p.id) * 100],
            opacity: [0, 0.7, 0],
            scale: [0.5, 1.2, 0.3],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeOut",
          }}
        />
      ))}
    </div>
  );
}
