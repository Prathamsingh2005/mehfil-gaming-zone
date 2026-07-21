"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    name: "Gaming Customer",
    review:
      "Jaunpur me friends ke saath gaming aur chill karne ke liye bahut acchi place hai.",
  },
  {
    name: "PS5 Player",
    review:
      "PS5 setup aur gaming environment kaafi premium laga. Staff bhi helpful hai.",
  },
  {
    name: "Snooker Customer",
    review:
      "Snooker table quality acchi hai aur rooftop vibes experience ko aur better bana deti hain.",
  },
];

export default function Testimonials() {
  return (
    <section className="relative overflow-hidden bg-[#050505] py-24 sm:py-28">
      <div className="absolute -left-40 top-1/3 h-[430px] w-[430px] rounded-full bg-red-600/10 blur-[160px]" />
      <div className="absolute -right-40 bottom-0 h-[430px] w-[430px] rounded-full bg-purple-600/10 blur-[160px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="text-sm font-semibold uppercase tracking-[4px] text-red-500 sm:tracking-[6px]">
            Customer Reviews
          </span>

          <h2 className="mt-4 text-4xl font-black sm:text-5xl lg:text-6xl">
            Loved By
            <span className="text-red-500"> Gamers</span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-7 text-gray-400">
            Gaming, food aur rooftop experience ko customers kaafi pasand karte
            hain.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <motion.article
              key={testimonial.name + index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.65,
                delay: index * 0.12,
              }}
              whileHover={{
                y: -10,
              }}
              className="group relative overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.04] p-7 backdrop-blur-xl transition duration-500 hover:border-red-500/40 sm:p-8"
            >
              <div className="absolute -right-14 -top-14 h-36 w-36 rounded-full bg-red-500/10 blur-3xl transition duration-500 group-hover:scale-150" />

              <div className="relative flex items-center justify-between">
                <div className="flex gap-1 text-yellow-400">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star key={star} size={18} fill="currentColor" />
                  ))}
                </div>

                <Quote className="text-red-500/70" size={36} />
              </div>

              <p className="relative mt-7 min-h-[120px] text-base leading-8 text-gray-300">
                “{testimonial.review}”
              </p>

              <div className="relative mt-7 border-t border-white/10 pt-5">
                <p className="font-bold text-white">{testimonial.name}</p>

                <p className="mt-1 text-sm text-gray-500">
                  Mehfil Gaming Zone Visitor
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}