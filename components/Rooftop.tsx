"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Clock3, Coffee, MapPin, Sparkles } from "lucide-react";

export default function Rooftop() {
  return (
    <section
      id="cafe"
      className="relative overflow-hidden bg-[#070707] py-24 sm:py-28"
    >
      <div className="absolute left-0 top-0 h-[420px] w-[420px] rounded-full bg-orange-500/10 blur-[150px]" />
      <div className="absolute bottom-0 right-0 h-[420px] w-[420px] rounded-full bg-red-600/10 blur-[150px]" />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-6 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -70 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="absolute -inset-4 rounded-[36px] bg-gradient-to-r from-orange-500/20 via-red-500/10 to-yellow-500/20 blur-2xl" />

          <div className="relative overflow-hidden rounded-[30px] border border-white/10 bg-white/[0.04] p-3">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[24px] bg-black">
              <Image
                src="/images/gallery/gamingphoto.jpeg"
                alt="Mehfil Rooftop Cafe"
                fill
                quality={100}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition duration-700 hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                <p className="text-sm font-semibold uppercase tracking-[4px] text-orange-400">
                  Rooftop Vibes
                </p>

                <p className="mt-2 text-2xl font-black text-white sm:text-3xl">
                  Gaming, Food & Chill
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 70 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-5 py-2 text-sm font-semibold uppercase tracking-[3px] text-orange-400">
            <Sparkles size={16} />
            Rooftop Cafe
          </div>

          <h2 className="mt-6 text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
            Great Games.
            <span className="block bg-gradient-to-r from-orange-400 via-red-500 to-yellow-400 bg-clip-text text-transparent">
              Better Vibes.
            </span>
          </h2>

          <p className="mt-6 max-w-xl text-base leading-8 text-gray-300 sm:text-lg">
            Enjoy premium gaming, delicious food and a relaxed rooftop
            atmosphere with your friends at Mehfil Gaming Zone.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-5">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-500/10 text-orange-400">
                <Coffee size={24} />
              </div>

              <div>
                <p className="font-bold text-white">Food & Drinks</p>
                <p className="mt-1 text-sm text-gray-500">
                  Perfect for every mood
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-5">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-500/10 text-red-400">
                <Clock3 size={24} />
              </div>

              <div>
                <p className="font-bold text-white">Open Daily</p>
                <p className="mt-1 text-sm text-gray-500">12 PM to 12 AM</p>
              </div>
            </div>

            <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-5 sm:col-span-2">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-yellow-500/10 text-yellow-400">
                <MapPin size={24} />
              </div>

              <div>
                <p className="font-bold text-white">Jaunpur</p>
                <p className="mt-1 text-sm leading-6 text-gray-500">
                  1st Floor, Mehfil Building, Kaghara, Badlapur Padav,
                  Jaunpur – 222002
                </p>
              </div>
            </div>
          </div>

          <a
            href="https://wa.me/918800958992?text=Hello%20Mehfil%20Gaming%20Zone%2C%20I%20want%20to%20visit%20the%20Rooftop%20Cafe."
            target="_blank"
            rel="noreferrer"
            className="mt-9 inline-flex rounded-full bg-gradient-to-r from-orange-500 to-red-600 px-8 py-4 font-bold text-white transition duration-300 hover:scale-105 hover:shadow-[0_0_35px_rgba(249,115,22,0.35)]"
          >
            Plan Your Visit
          </a>
        </motion.div>
      </div>
    </section>
  );
}