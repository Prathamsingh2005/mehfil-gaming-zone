"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Bell, Gamepad2, Sparkles } from "lucide-react";

export default function GtaSection() {
  return (
    <section className="relative overflow-hidden bg-[#050505] py-24 sm:py-32">
      {/* Background image */}
      <Image
        src="/images/gta/gta6.png"
        alt="GTA VI background"
        fill
        priority
        quality={100}
        sizes="100vw"
        className="object-cover object-center opacity-35"
      />

      <div className="absolute inset-0 bg-black/65" />
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-black/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505]" />

      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.25, 0.45, 0.25],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -left-36 top-1/2 h-[450px] w-[450px] -translate-y-1/2 rounded-full bg-pink-600/25 blur-[140px]"
      />

      <motion.div
        animate={{
          scale: [1.2, 1, 1.2],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -right-36 bottom-0 h-[450px] w-[450px] rounded-full bg-purple-600/25 blur-[140px]"
      />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-6 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -70 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-pink-500/30 bg-pink-500/10 px-5 py-2 text-sm font-semibold uppercase tracking-[3px] text-pink-400">
            <Sparkles size={16} />
            Coming Soon
          </div>

          <h2 className="mt-7 text-5xl font-black leading-none sm:text-6xl lg:text-8xl">
            GTA
            <span className="bg-gradient-to-r from-pink-500 via-purple-500 to-orange-400 bg-clip-text text-transparent">
              {" "}
              VI
            </span>
          </h2>

          <h3 className="mt-5 text-2xl font-bold text-white sm:text-3xl">
            The Next Level of Gaming
          </h3>

          <p className="mt-6 max-w-xl text-base leading-8 text-gray-300 sm:text-lg">
            Get ready to experience GTA VI on PS5 at Mehfil Gaming Zone.
            Premium setup, immersive gameplay and an unforgettable gaming
            atmosphere.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/40 px-5 py-4 backdrop-blur-xl">
              <Gamepad2 className="text-pink-400" size={25} />

              <div>
                <p className="text-xs uppercase tracking-wider text-gray-500">
                  Platform
                </p>
                <p className="font-bold text-white">PlayStation 5</p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/40 px-5 py-4 backdrop-blur-xl">
              <Sparkles className="text-purple-400" size={25} />

              <div>
                <p className="text-xs uppercase tracking-wider text-gray-500">
                  Experience
                </p>
                <p className="font-bold text-white">4K Gaming</p>
              </div>
            </div>
          </div>

          <a
            href="https://wa.me/918800958992?text=Hello%20Mehfil%20Gaming%20Zone%2C%20please%20notify%20me%20when%20GTA%20VI%20is%20available."
            target="_blank"
            rel="noreferrer"
            className="mt-10 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-pink-600 to-purple-600 px-8 py-4 font-bold text-white transition duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(219,39,119,0.45)]"
          >
            <Bell size={20} />
            Notify Me on WhatsApp
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 70 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.9 }}
          className="relative mx-auto w-full max-w-lg"
        >
          <div className="absolute -inset-5 rounded-[40px] bg-gradient-to-r from-pink-600/30 via-purple-600/30 to-orange-500/30 blur-3xl" />

          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="relative overflow-hidden rounded-[32px] border border-white/15 bg-[#120815] p-3 shadow-2xl"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-[25px] bg-black">
              <Image
                src="/images/gta/gta6.png"
                alt="Grand Theft Auto VI"
                fill
                priority
                quality={100}
                sizes="(max-width: 1024px) 100vw, 500px"
                className="object-contain object-center"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 p-7">
                <p className="text-sm font-semibold uppercase tracking-[4px] text-pink-400">
                  Coming Soon at Mehfil
                </p>

                <p className="mt-3 text-3xl font-black text-white">
                  Grand Theft Auto VI
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}