"use client";

import { motion } from "framer-motion";
import {
  CircleDot,
  Gamepad2,
  MessageCircleMore,
  Sparkles,
  Trophy,
} from "lucide-react";

const games = [
  {
    title: "Professional Snooker",
    subtitle: "Jaunpur’s First Snooker Club",
    description:
      "Premium snooker tables, professional playing setup and a comfortable environment for serious players and friends.",
    image: "/images/games/snooker.png",
    icon: Trophy,
    accent: "text-emerald-400",
    border: "hover:border-emerald-500/50",
    glow: "bg-emerald-500/15",
    badge: "Jaunpur’s First Snooker Club",
  },
  {
    title: "8 Ball Pool",
    subtitle: "Play. Compete. Win.",
    description:
      "Challenge your friends and enjoy exciting 8 Ball Pool matches in Mehfil’s energetic gaming atmosphere.",
    image: "/images/games/8ballpool.png",
    icon: CircleDot,
    accent: "text-blue-400",
    border: "hover:border-blue-500/50",
    glow: "bg-blue-500/15",
    badge: "Premium Pool Experience",
  },
  {
    title: "PS5 Gaming",
    subtitle: "Next-Gen Gaming Experience",
    description:
      "Play GTA V, WWE, FIFA, Tekken, Forza Horizon and many more premium games on PlayStation 5.",
    image: "/images/games/ps52.png",
    icon: Gamepad2,
    accent: "text-red-400",
    border: "hover:border-red-500/50",
    glow: "bg-red-500/15",
    badge: "Latest PS5 Games",
  },
];

export default function GamingCards() {
  return (
    <section
      id="games"
      className="relative overflow-hidden bg-[#050505] py-24 sm:py-28"
    >
      <div className="absolute -left-32 top-24 h-[380px] w-[380px] rounded-full bg-red-600/10 blur-[150px]" />
      <div className="absolute -right-32 bottom-16 h-[380px] w-[380px] rounded-full bg-amber-500/[0.07] blur-[150px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 45 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-4 py-2 text-xs font-bold uppercase tracking-[3px] text-red-400">
            <Sparkles size={15} />
            Premium Gaming Experiences
          </div>

          <h2 className="mt-6 text-4xl font-black leading-tight text-white sm:text-5xl lg:text-6xl">
            Choose Your
            <span className="bg-gradient-to-r from-red-500 to-amber-400 bg-clip-text text-transparent">
              {" "}
              Game
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-gray-400 sm:text-lg">
            Jaunpur’s first premium snooker club with 8 Ball Pool, PS5 gaming,
            rooftop cafe and an unforgettable entertainment experience.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-7 lg:grid-cols-3">
          {games.map((game, index) => {
            const Icon = game.icon;

            return (
              <motion.article
                key={game.title}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.7,
                  delay: index * 0.12,
                }}
                whileHover={{
                  y: -12,
                }}
                className={`group relative overflow-hidden rounded-[30px] border border-white/10 bg-[#101010] shadow-[0_20px_70px_rgba(0,0,0,0.35)] transition duration-500 ${game.border}`}
              >
                <div className="relative h-[310px] overflow-hidden sm:h-[340px]">
                  <motion.img
                    src={game.image}
                    alt={game.title}
                    className="h-full w-full object-cover"
                    whileHover={{ scale: 1.08 }}
                    transition={{ duration: 0.7 }}
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#101010] via-transparent to-black/10" />

                  <div
                    className={`absolute -right-12 -top-12 h-36 w-36 rounded-full ${game.glow} blur-3xl`}
                  />

                  <div className="absolute left-5 top-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-black/70 backdrop-blur-xl">
                    <Icon size={27} className={game.accent} />
                  </div>

                  <div className="absolute bottom-5 left-5 right-5">
                    <span className="inline-flex rounded-full border border-white/15 bg-black/65 px-4 py-2 text-xs font-bold uppercase tracking-[1.5px] text-white backdrop-blur-xl">
                      {game.badge}
                    </span>
                  </div>
                </div>

                <div className="relative p-7 sm:p-8">
                  <div
                    className={`absolute -right-12 top-0 h-32 w-32 rounded-full ${game.glow} blur-3xl opacity-50`}
                  />

                  <div className="relative flex items-center gap-3">
                    <Icon size={25} className={game.accent} />

                    <h3 className="text-2xl font-black text-white sm:text-3xl">
                      {game.title}
                    </h3>
                  </div>

                  <p
                    className={`relative mt-3 text-sm font-bold uppercase tracking-[2px] ${game.accent}`}
                  >
                    {game.subtitle}
                  </p>

                  <p className="relative mt-5 min-h-[96px] text-base leading-8 text-gray-400">
                    {game.description}
                  </p>

                  <a
                    href="https://wa.me/918800958992?text=Hello%20Mehfil%20Gaming%20Zone%2C%20I%20want%20to%20book%20a%20gaming%20slot."
                    target="_blank"
                    rel="noreferrer"
                    className="relative mt-7 inline-flex items-center justify-center gap-2 rounded-full border border-red-500/50 bg-red-500/10 px-6 py-3.5 font-bold text-white transition duration-300 hover:border-red-500 hover:bg-red-600"
                  >
                    <MessageCircleMore size={19} />
                    Book Now
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}