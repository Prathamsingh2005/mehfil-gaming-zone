"use client";

import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
import { Clock3, Gamepad2, Star, Users } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface CounterProps {
  value: number;
  suffix?: string;
  decimals?: number;
}

function Counter({ value, suffix = "", decimals = 0 }: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, {
    once: true,
    margin: "-80px",
  });

  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, {
    stiffness: 70,
    damping: 20,
  });

  const [displayValue, setDisplayValue] = useState("0");

  useEffect(() => {
    if (isInView) {
      motionValue.set(value);
    }
  }, [isInView, motionValue, value]);

  useEffect(() => {
    const unsubscribe = springValue.on("change", (latest) => {
      setDisplayValue(latest.toFixed(decimals));
    });

    return unsubscribe;
  }, [springValue, decimals]);

  return (
    <span ref={ref}>
      {displayValue}
      {suffix}
    </span>
  );
}

const stats = [
  {
    icon: Users,
    value: 500,
    suffix: "+",
    decimals: 0,
    label: "Happy Gamers",
    description: "Gaming enthusiasts served",
    iconClass: "text-red-500",
    glowClass: "bg-red-500/15",
  },
  {
    icon: Gamepad2,
    value: 3,
    suffix: "+",
    decimals: 0,
    label: "Gaming Experiences",
    description: "PS5, Snooker and Pool",
    iconClass: "text-purple-400",
    glowClass: "bg-purple-500/15",
  },
  {
    icon: Clock3,
    value: 12,
    suffix: " Hrs",
    decimals: 0,
    label: "Open Daily",
    description: "12 PM to 12 AM",
    iconClass: "text-blue-400",
    glowClass: "bg-blue-500/15",
  },
  {
    icon: Star,
    value: 4.9,
    suffix: "",
    decimals: 1,
    label: "Customer Rating",
    description: "Loved by local gamers",
    iconClass: "text-yellow-400",
    glowClass: "bg-yellow-500/15",
  },
];

export default function Stats() {
  return (
    <section className="relative overflow-hidden bg-[#070707] py-20 sm:py-24">
      <div className="absolute left-1/2 top-1/2 h-[450px] w-[450px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-600/10 blur-[160px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 45 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="text-sm font-semibold uppercase tracking-[4px] text-red-500 sm:tracking-[6px]">
            Mehfil In Numbers
          </span>

          <h2 className="mt-4 text-4xl font-black sm:text-5xl lg:text-6xl">
            More Than Just
            <span className="text-red-500"> Gaming</span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-7 text-gray-400">
            A premium place where gaming, food and unforgettable moments come
            together.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon;

            return (
              <motion.article
                key={stat.label}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.65,
                  delay: index * 0.12,
                }}
                whileHover={{
                  y: -8,
                  scale: 1.02,
                }}
                className="group relative overflow-hidden rounded-[26px] border border-white/10 bg-white/[0.04] p-7 text-center backdrop-blur-xl transition duration-500 hover:border-red-500/30"
              >
                <div
                  className={`absolute -right-12 -top-12 h-32 w-32 rounded-full ${stat.glowClass} blur-3xl transition duration-500 group-hover:scale-150`}
                />

                <div
                  className={`relative mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-black/30 ${stat.iconClass}`}
                >
                  <Icon size={28} />
                </div>

                <p className="relative mt-6 text-4xl font-black text-white">
                  <Counter
                    value={stat.value}
                    suffix={stat.suffix}
                    decimals={stat.decimals}
                  />
                </p>

                <h3 className="relative mt-3 text-lg font-bold text-white">
                  {stat.label}
                </h3>

                <p className="relative mt-2 text-sm leading-6 text-gray-500">
                  {stat.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}