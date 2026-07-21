"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Gamepad2 } from "lucide-react";
import { useEffect, useState } from "react";

export default function PageLoader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setLoading(false);
    }, 1800);

    return () => {
      window.clearTimeout(timer);
    };
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: {
              duration: 0.6,
            },
          }}
          className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden bg-[#030303]"
        >
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.2, 0.5, 0.2],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute h-[320px] w-[320px] rounded-full bg-red-600/20 blur-[100px]"
          />

          <div className="relative flex flex-col items-center">
            <motion.div
              initial={{
                opacity: 0,
                scale: 0.7,
                rotate: -20,
              }}
              animate={{
                opacity: 1,
                scale: 1,
                rotate: 0,
              }}
              transition={{
                duration: 0.7,
                ease: "easeOut",
              }}
              className="relative flex h-24 w-24 items-center justify-center overflow-hidden rounded-[28px] border border-red-500/40 bg-red-500/10 shadow-[0_0_50px_rgba(220,38,38,0.35)]"
            >
              <img
                src="/images/hero/logo.jpeg"
                alt="Mehfil Gaming Zone"
                className="h-full w-full object-cover"
              />
            </motion.div>

            <motion.h1
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.6,
                delay: 0.25,
              }}
              className="mt-6 text-3xl font-black tracking-[4px] text-white"
            >
              MEHFIL
            </motion.h1>

            <motion.div
              initial={{
                opacity: 0,
                y: 15,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.6,
                delay: 0.4,
              }}
              className="mt-2 flex items-center gap-2 text-sm font-semibold uppercase tracking-[3px] text-red-500"
            >
              <Gamepad2 size={18} />
              Gaming Zone
            </motion.div>

            <div className="mt-8 h-1 w-48 overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "100%" }}
                transition={{
                  duration: 1.3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="h-full w-1/2 rounded-full bg-gradient-to-r from-transparent via-red-500 to-transparent"
              />
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                delay: 0.6,
              }}
              className="mt-4 text-xs uppercase tracking-[3px] text-gray-500"
            >
              Loading Experience
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}