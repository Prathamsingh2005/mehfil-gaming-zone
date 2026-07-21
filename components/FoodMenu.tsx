"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Coffee, MessageCircleMore, UtensilsCrossed } from "lucide-react";

export default function FoodMenu() {
  return (
    <section
      id="menu"
      className="relative overflow-hidden bg-[#050505] py-24 sm:py-28"
    >
      <div className="absolute left-1/2 top-0 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-orange-500/10 blur-[150px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="text-sm font-semibold uppercase tracking-[4px] text-orange-400 sm:tracking-[6px]">
            Food & Drinks
          </span>

          <h2 className="mt-4 text-4xl font-black sm:text-5xl lg:text-6xl">
            Gaming Ke Saath
            <span className="block text-red-500">Tasty Food</span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-gray-400 sm:text-lg">
            Gaming ke beech hunger break lo aur Mehfil Rooftop Cafe ka food menu
            enjoy karo.
          </p>
        </motion.div>

        <div className="mt-16 grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-5 py-2 text-sm font-semibold uppercase tracking-[3px] text-orange-400">
              <UtensilsCrossed size={17} />
              Rooftop Cafe Menu
            </div>

            <h3 className="mt-6 text-3xl font-black leading-tight sm:text-4xl">
              Play. Eat. Chill.
              <span className="block text-red-500">Repeat.</span>
            </h3>

            <p className="mt-6 max-w-xl leading-8 text-gray-300">
              Friends ke saath gaming karo, snacks order karo aur rooftop par
              relaxed vibes enjoy karo. Food availability aur latest prices ke
              liye WhatsApp par contact kar sakte ho.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                <Coffee className="text-orange-400" size={29} />

                <h4 className="mt-4 text-lg font-bold">Cafe Vibes</h4>

                <p className="mt-2 text-sm leading-6 text-gray-500">
                  Rooftop atmosphere ke saath food aur beverages.
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5">
                <UtensilsCrossed className="text-red-500" size={29} />

                <h4 className="mt-4 text-lg font-bold">Quick Bites</h4>

                <p className="mt-2 text-sm leading-6 text-gray-500">
                  Gaming sessions ke beech tasty snacks aur meals.
                </p>
              </div>
            </div>

            <a
              href="https://wa.me/918800958992?text=Hello%20Mehfil%20Gaming%20Zone%2C%20please%20share%20your%20latest%20food%20menu."
              target="_blank"
              rel="noreferrer"
              className="mt-9 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-orange-500 to-red-600 px-8 py-4 font-bold text-white transition duration-300 hover:scale-105 hover:shadow-[0_0_35px_rgba(249,115,22,0.35)]"
            >
              <MessageCircleMore size={21} />
              Ask on WhatsApp
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="relative mx-auto w-full max-w-2xl"
          >
            <div className="absolute -inset-5 rounded-[36px] bg-gradient-to-r from-orange-500/20 via-red-500/20 to-yellow-500/20 blur-3xl" />

            <div className="relative overflow-hidden rounded-[30px] border border-white/10 bg-[#111] p-3 shadow-2xl">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[23px] bg-white">
                <Image
                  src="/images/menu/menu.jpeg"
                  alt="Mehfil Rooftop Cafe Food Menu"
                  fill
                  quality={100}
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="object-contain object-center"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}