"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  CircleDot,
  ExternalLink,
  Gamepad2,
  Sparkles,
  Trophy,
} from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-[#030303]"
    >
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/images/hero/allgames1.png')",
        }}
      />

      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-black/15" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-black/5 to-black/30" />

      <div className="absolute left-[5%] top-[15%] h-[380px] w-[380px] rounded-full bg-blue-600/10 blur-[140px]" />
      <div className="absolute bottom-[8%] right-[12%] h-[360px] w-[360px] rounded-full bg-fuchsia-500/10 blur-[140px]" />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl items-center px-5 pb-20 pt-32 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 45 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85 }}
          className="max-w-4xl"
        >
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1, duration: 0.7 }}
            className="inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-black/45 px-5 py-2.5 text-xs font-bold uppercase tracking-[3px] text-cyan-300 backdrop-blur-xl sm:text-sm"
          >
            <Sparkles size={16} />
            Jaunpur’s First Snooker Club
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="mt-8 text-6xl font-black leading-[0.9] tracking-[-3px] text-white sm:text-7xl lg:text-[108px]"
          >
            MEHFIL
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="mt-5 max-w-4xl text-3xl font-black leading-tight text-white sm:text-5xl lg:text-6xl"
          >
            Where Gaming Meets
            <span className="block bg-gradient-to-r from-cyan-400 via-fuchsia-500 to-red-500 bg-clip-text text-transparent">
              Rooftop Vibes
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="mt-7 max-w-2xl text-base leading-8 text-gray-300 sm:text-lg"
          >
            Experience professional Snooker, 8 Ball Pool, PS5 gaming, delicious
            food and premium rooftop vibes at Jaunpur’s ultimate entertainment
            destination.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <div className="flex items-center gap-2 rounded-full border border-white/10 bg-black/45 px-4 py-2.5 text-sm font-semibold text-gray-200 backdrop-blur-xl">
              <Trophy size={17} className="text-emerald-400" />
              Professional Snooker
            </div>

            <div className="flex items-center gap-2 rounded-full border border-white/10 bg-black/45 px-4 py-2.5 text-sm font-semibold text-gray-200 backdrop-blur-xl">
              <CircleDot size={17} className="text-blue-400" />
              8 Ball Pool
            </div>

            <div className="flex items-center gap-2 rounded-full border border-white/10 bg-black/45 px-4 py-2.5 text-sm font-semibold text-gray-200 backdrop-blur-xl">
              <Gamepad2 size={17} className="text-red-400" />
              PS5 Gaming
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="mt-9 flex flex-col gap-4 sm:flex-row"
          >
            <a
              href="https://wa.me/918800958992?text=Hello%20Mehfil%20Gaming%20Zone%2C%20I%20want%20to%20book%20a%20gaming%20slot."
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-red-600 to-red-500 px-8 py-4 font-bold text-white shadow-[0_18px_50px_rgba(220,38,38,0.35)] transition duration-300 hover:-translate-y-1"
            >
              Book Your Slot
              <ArrowRight
                size={19}
                className="transition group-hover:translate-x-1"
              />
            </a>

            <a
              href="https://www.instagram.com/mehfil_gamingzone.110"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-black/40 px-8 py-4 font-bold text-white backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-cyan-400/50 hover:bg-white/10"
            >
              <ExternalLink size={19} />
              View Instagram
            </a>
          </motion.div>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#050505] to-transparent" />
    </section>
  );
}