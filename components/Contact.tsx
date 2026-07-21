"use client";

import { motion } from "framer-motion";
import {
  Clock3,
  MapPin,
  MessageCircleMore,
  Phone,
  UserRound,
} from "lucide-react";

const contactCards = [
  {
    icon: MessageCircleMore,
    title: "WhatsApp",
    value: "+91 88009 58992",
    href: "https://wa.me/918800958992?text=Hello%20Mehfil%20Gaming%20Zone%2C%20I%20want%20to%20book%20a%20gaming%20slot.",
    iconClass: "text-green-400",
    glowClass: "bg-green-500/15",
  },
  {
    icon: Phone,
    title: "Call Us",
    value: "+91 95552 23457",
    href: "tel:+919555223457",
    iconClass: "text-blue-400",
    glowClass: "bg-blue-500/15",
  },
  {
    icon: Clock3,
    title: "Opening Hours",
    value: "12 PM – 12 AM",
    href: "#",
    iconClass: "text-orange-400",
    glowClass: "bg-orange-500/15",
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#080808] py-24 sm:py-28"
    >
      <div className="absolute -left-40 top-1/3 h-[450px] w-[450px] rounded-full bg-red-600/10 blur-[160px]" />
      <div className="absolute -right-40 bottom-0 h-[450px] w-[450px] rounded-full bg-purple-600/10 blur-[160px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="text-sm font-semibold uppercase tracking-[4px] text-red-500 sm:tracking-[6px]">
            Contact & Location
          </span>

          <h2 className="mt-4 text-4xl font-black sm:text-5xl lg:text-6xl">
            Visit The
            <span className="text-red-500"> Mehfil</span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-7 text-gray-400">
            Apna gaming slot book karo aur friends ke saath premium gaming,
            food aur rooftop experience enjoy karo.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="space-y-5"
          >
            {contactCards.map((card, index) => {
              const Icon = card.icon;

              return (
                <motion.a
                  key={card.title}
                  href={card.href}
                  target={card.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    card.href.startsWith("http") ? "noreferrer" : undefined
                  }
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: index * 0.1,
                    duration: 0.6,
                  }}
                  whileHover={{ x: 8 }}
                  className="group relative flex items-center gap-5 overflow-hidden rounded-[24px] border border-white/10 bg-white/[0.04] p-5 backdrop-blur-xl transition duration-300 hover:border-red-500/30"
                >
                  <div
                    className={`absolute -right-10 -top-10 h-28 w-28 rounded-full ${card.glowClass} blur-3xl transition duration-500 group-hover:scale-150`}
                  />

                  <div
                    className={`relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-black/30 ${card.iconClass}`}
                  >
                    <Icon size={27} />
                  </div>

                  <div className="relative">
                    <p className="text-sm uppercase tracking-[2px] text-gray-500">
                      {card.title}
                    </p>

                    <p className="mt-1 text-lg font-bold text-white">
                      {card.value}
                    </p>
                  </div>
                </motion.a>
              );
            })}

            <div className="rounded-[26px] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-red-500/10 text-red-500">
                  <MapPin size={25} />
                </div>

                <div>
                  <p className="text-sm uppercase tracking-[2px] text-gray-500">
                    Address
                  </p>

                  <p className="mt-2 leading-7 text-white">
                    1st Floor, Mehfil Building, Kaghara, Badlapur Padav,
                    Jaunpur – 222002
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Mehfil+Gaming+Zone+Kaghara+Badlapur+Padav+Jaunpur+222002"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full bg-red-600 px-6 py-3 font-semibold text-white transition hover:bg-red-500"
                >
                  Get Directions
                </a>

                <a
                  href="https://www.instagram.com/mehfil_gamingzone.110"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-white/15 px-6 py-3 font-semibold text-white transition hover:border-red-500 hover:bg-white/5"
                >
                  Instagram
                </a>
              </div>
            </div>

            <div className="rounded-[26px] border border-white/10 bg-gradient-to-r from-red-600/10 to-purple-600/10 p-6">
              <div className="flex items-start gap-4">
                <UserRound className="mt-1 text-red-500" size={25} />

                <div>
                  <p className="font-bold text-white">
                    Managed By Mehfil Team
                  </p>

                  <p className="mt-2 text-sm leading-6 text-gray-400">
                    Owners: Talib Abbas & Liaqat Zaidi
                    <br />
                    Admin: Murtuza Abbas
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="relative min-h-[520px] overflow-hidden rounded-[30px] border border-white/10 bg-white/[0.04] p-3"
          >
            <iframe
              title="Mehfil Gaming Zone Location"
              src="https://www.google.com/maps?q=Mehfil%20Gaming%20Zone%20Kaghara%20Badlapur%20Padav%20Jaunpur%20222002&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full min-h-[500px] w-full rounded-[24px] border-0"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}