"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUp,
  MessageCircleMore,
  Phone,
} from "lucide-react";
import { useEffect, useState } from "react";

export default function FloatingActions() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 600);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className="fixed bottom-5 right-4 z-[80] flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            type="button"
            aria-label="Back to top"
            onClick={scrollToTop}
            initial={{
              opacity: 0,
              scale: 0.7,
              y: 15,
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              scale: 0.7,
              y: 15,
            }}
            whileHover={{
              y: -4,
            }}
            whileTap={{
              scale: 0.92,
            }}
            className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-black/80 text-white shadow-2xl backdrop-blur-xl transition hover:border-red-500/50 hover:bg-red-600"
          >
            <ArrowUp size={21} />
          </motion.button>
        )}
      </AnimatePresence>

      <motion.a
        href="tel:+919555223457"
        aria-label="Call Mehfil Gaming Zone"
        initial={{
          opacity: 0,
          scale: 0.7,
        }}
        animate={{
          opacity: 1,
          scale: 1,
        }}
        transition={{
          delay: 0.3,
        }}
        whileHover={{
          scale: 1.08,
        }}
        whileTap={{
          scale: 0.92,
        }}
        className="flex h-13 w-13 items-center justify-center rounded-full border border-blue-400/30 bg-blue-600 text-white shadow-[0_0_30px_rgba(37,99,235,0.35)]"
      >
        <Phone size={22} />
      </motion.a>

      <motion.a
        href="https://wa.me/918800958992?text=Hello%20Mehfil%20Gaming%20Zone%2C%20I%20want%20to%20book%20a%20gaming%20slot."
        target="_blank"
        rel="noreferrer"
        aria-label="Book gaming slot on WhatsApp"
        initial={{
          opacity: 0,
          scale: 0.7,
        }}
        animate={{
          opacity: 1,
          scale: 1,
        }}
        transition={{
          delay: 0.5,
        }}
        whileHover={{
          scale: 1.08,
        }}
        whileTap={{
          scale: 0.92,
        }}
        className="group relative flex h-14 items-center gap-2 overflow-hidden rounded-full bg-green-500 px-4 text-white shadow-[0_0_35px_rgba(34,197,94,0.45)] sm:px-5"
      >
        <motion.span
          aria-hidden="true"
          animate={{
            scale: [1, 1.8, 1],
            opacity: [0.35, 0, 0.35],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
          className="absolute inset-0 rounded-full border border-green-300"
        />

        <MessageCircleMore size={23} className="relative shrink-0" />

        <span className="relative hidden text-sm font-bold sm:block">
          Book Now
        </span>
      </motion.a>
    </div>
  );
}