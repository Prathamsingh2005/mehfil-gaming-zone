"use client";

import { motion } from "framer-motion";
import FloatingParticles from "@/components/FloatingParticles";
import MouseGlow from "@/components/MouseGlow";

export default function AnimatedBackground() {
  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[1] overflow-hidden"
      >
        <motion.div
          animate={{
            x: [0, 70, 0],
            y: [0, 40, 0],
            scale: [1, 1.12, 1],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -left-40 top-[10%] h-[460px] w-[460px] rounded-full bg-red-600/[0.07] blur-[170px]"
        />

        <motion.div
          animate={{
            x: [0, -60, 0],
            y: [0, 55, 0],
            scale: [1.05, 0.95, 1.05],
          }}
          transition={{
            duration: 22,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -right-40 top-[38%] h-[480px] w-[480px] rounded-full bg-amber-500/[0.05] blur-[180px]"
        />

        <div
          className="absolute inset-0 opacity-[0.018]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.12) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />
      </div>

      <FloatingParticles />
      <MouseGlow />
    </>
  );
}