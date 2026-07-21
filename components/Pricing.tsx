"use client";

import { motion } from "framer-motion";
import { CircleDot, Gamepad2, Trophy } from "lucide-react";


const pricingPlans = [
  {
    title: "8 Ball Pool",
    icon: CircleDot,
    accent: "text-blue-400",
    glow: "bg-blue-500/15",
    border: "hover:border-blue-500/50",
    prices: [
      { duration: "30 Minutes", price: "₹60" },
      { duration: "1 Hour", price: "₹120" },
    ],
  },
  {
    title: "Snooker",
    icon: Trophy,
    accent: "text-green-400",
    glow: "bg-green-500/15",
    border: "hover:border-green-500/50",
    prices: [
      { duration: "30 Minutes", price: "₹90" },
      { duration: "1 Hour", price: "₹180" },
    ],
  },
  {
    title: "PS5 Gaming",
    icon: Gamepad2,
    accent: "text-red-500",
    glow: "bg-red-500/15",
    border: "hover:border-red-500/50",
    featured: true,
    prices: [
      { duration: "30 Minutes", price: "₹100" },
      { duration: "1 Hour", price: "₹180" },
    ],
  },
];

export default function Pricing() {
  return (
    <section
      id="pricing"
      className="relative overflow-hidden bg-[#080808] py-24 sm:py-28"
    >
      <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-600/10 blur-[160px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="text-sm font-semibold uppercase tracking-[4px] text-red-500 sm:tracking-[6px]">
            Our Pricing
          </span>

          <h2 className="mt-4 text-4xl font-black sm:text-5xl lg:text-6xl">
            Choose Your Game
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-7 text-gray-400">
            Premium gaming experience at affordable prices. Pick your game,
            book your slot and enjoy the Mehfil vibe.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-7 lg:grid-cols-3">
          {pricingPlans.map((plan, index) => {
            const Icon = plan.icon;

            return (
              <motion.article
                key={plan.title}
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
                className={`group relative overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.04] p-7 backdrop-blur-xl transition duration-500 ${plan.border} ${
                  plan.featured ? "lg:-translate-y-5" : ""
                }`}
              >
                {plan.featured && (
                  <div className="absolute right-5 top-5 rounded-full bg-red-600 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white">
                    Most Popular
                  </div>
                )}

                <div
                  className={`absolute -right-16 -top-16 h-44 w-44 rounded-full ${plan.glow} blur-3xl transition duration-500 group-hover:scale-150`}
                />

                <div className="relative">
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/5 ${plan.accent}`}
                  >
                    <Icon size={28} />
                  </div>

                  <h3 className="mt-6 text-2xl font-black">{plan.title}</h3>

                  <p className="mt-2 text-sm text-gray-500">
                    Premium setup and comfortable environment
                  </p>

                  <div className="mt-8 space-y-4">
                    {plan.prices.map((item) => (
                      <div
                        key={item.duration}
                        className="flex items-center justify-between rounded-2xl border border-white/10 bg-black/30 px-5 py-4"
                      >
                        <span className="text-gray-300">{item.duration}</span>

                        <span className={`text-2xl font-black ${plan.accent}`}>
                          {item.price}
                        </span>
                      </div>
                    ))}
                  </div>

                  <a
                    href={`https://wa.me/918800958992?text=${encodeURIComponent(
                      `Hello Mehfil Gaming Zone, I want to book ${plan.title}.`
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className={`mt-8 flex w-full items-center justify-center rounded-full py-4 font-bold transition duration-300 ${
                      plan.featured
                        ? "bg-red-600 text-white hover:bg-red-500"
                        : "border border-white/15 bg-white/5 text-white hover:border-red-500 hover:bg-red-600"
                    }`}
                  >
                    Book This Game
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-10 text-center text-sm text-gray-500"
        >
          Open daily from{" "}
          <span className="font-semibold text-white">12 PM to 12 AM</span>
        </motion.div>
      </div>
    </section>
  );
}