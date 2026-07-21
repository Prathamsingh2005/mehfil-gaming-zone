"use client";

import { motion } from "framer-motion";

const particles = [
  { left: "8%", top: "15%", size: 3, duration: 10, delay: 0 },
  { left: "18%", top: "72%", size: 2, duration: 12, delay: 1 },
  { left: "31%", top: "35%", size: 3, duration: 11, delay: 0.5 },
  { left: "44%", top: "82%", size: 2, duration: 13, delay: 2 },
  { left: "57%", top: "22%", size: 3, duration: 12, delay: 1.5 },
  { left: "68%", top: "64%", size: 2, duration: 10, delay: 0.8 },
  { left: "81%", top: "30%", size: 3, duration: 14, delay: 2.2 },
  { left: "92%", top: "74%", size: 2, duration: 11, delay: 0.3 },
];

export default function FloatingParticles() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[2] overflow-hidden"
    >
      {particles.map((particle, index) => (
        <motion.span
          key={index}
          className={`absolute rounded-full ${
            index % 2 === 0 ? "bg-red-500" : "bg-amber-400"
          }`}
          style={{
            left: particle.left,
            top: particle.top,
            width: particle.size,
            height: particle.size,
            boxShadow:
              index % 2 === 0
                ? "0 0 12px rgba(239,68,68,0.7)"
                : "0 0 12px rgba(251,191,36,0.55)",
          }}
          animate={{
            y: [0, -35, 0],
            opacity: [0.08, 0.55, 0.08],
            scale: [0.8, 1.25, 0.8],
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}