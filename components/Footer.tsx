"use client";

import { motion } from "framer-motion";
import {
  Clock3,
  ExternalLink,
  Gamepad2,
  MapPin,
  MessageCircleMore,
  Phone,
} from "lucide-react";
import Link from "next/link";

const quickLinks = [
  {
    label: "Home",
    href: "#home",
  },
  {
    label: "Games",
    href: "#games",
  },
  {
    label: "Pricing",
    href: "#pricing",
  },
  {
    label: "Gallery",
    href: "#gallery",
  },
  {
    label: "Contact",
    href: "#contact",
  },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#030303]">
      <div className="absolute -left-40 top-0 h-[420px] w-[420px] rounded-full bg-red-600/10 blur-[160px]" />
      <div className="absolute -right-40 bottom-0 h-[420px] w-[420px] rounded-full bg-purple-600/10 blur-[160px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 pb-8 pt-16 sm:px-6 sm:pt-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Link
              href="#home"
              className="inline-flex items-center gap-3"
              aria-label="Mehfil Gaming Zone"
            >
              <div className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-2xl border border-red-500/30 bg-red-500/10">
                <img
                  src="/images/hero/logo.jpeg"
                  alt="Mehfil Gaming Zone logo"
                  className="h-full w-full object-cover"
                />
              </div>

              <div>
                <p className="text-xl font-black text-white">MEHFIL</p>

                <p className="text-xs font-semibold uppercase tracking-[2px] text-red-500">
                  Gaming Zone
                </p>
              </div>
            </Link>

            <p className="mt-6 max-w-sm text-sm leading-7 text-gray-400">
              Jaunpur ka premium gaming, snooker, pool, rooftop aur cafe
              destination. Friends ke saath game, chill aur unforgettable
              moments enjoy karo.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <a
                href="https://www.instagram.com/mehfil_gamingzone.110"
                target="_blank"
                rel="noreferrer"
                aria-label="Open Instagram"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-gray-300 transition hover:border-pink-500/50 hover:bg-pink-500/10 hover:text-pink-400"
              >
                <ExternalLink size={20} />
              </a>

              <a
                href="https://wa.me/918800958992?text=Hello%20Mehfil%20Gaming%20Zone%2C%20I%20want%20to%20book%20a%20gaming%20slot."
                target="_blank"
                rel="noreferrer"
                aria-label="Open WhatsApp"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-gray-300 transition hover:border-green-500/50 hover:bg-green-500/10 hover:text-green-400"
              >
                <MessageCircleMore size={20} />
              </a>

              <a
                href="tel:+919555223457"
                aria-label="Call Mehfil Gaming Zone"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-gray-300 transition hover:border-blue-500/50 hover:bg-blue-500/10 hover:text-blue-400"
              >
                <Phone size={20} />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.6,
              delay: 0.1,
            }}
          >
            <h3 className="text-lg font-bold text-white">Quick Links</h3>

            <div className="mt-6 space-y-4">
              {quickLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="group flex items-center gap-3 text-sm text-gray-400 transition hover:text-white"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-red-500 transition group-hover:scale-150" />

                  {link.label}
                </Link>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.6,
              delay: 0.2,
            }}
          >
            <h3 className="text-lg font-bold text-white">Gaming Experiences</h3>

            <div className="mt-6 space-y-4 text-sm text-gray-400">
              <div className="flex items-center gap-3">
                <Gamepad2 size={18} className="text-red-500" />
                PlayStation 5
              </div>

              <div className="flex items-center gap-3">
                <Gamepad2 size={18} className="text-purple-400" />
                Premium Snooker
              </div>

              <div className="flex items-center gap-3">
                <Gamepad2 size={18} className="text-blue-400" />
                8 Ball Pool
              </div>

              <div className="flex items-center gap-3">
                <Gamepad2 size={18} className="text-yellow-400" />
                Rooftop Cafe
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.6,
              delay: 0.3,
            }}
          >
            <h3 className="text-lg font-bold text-white">Visit Us</h3>

            <div className="mt-6 space-y-5">
              <div className="flex items-start gap-3">
                <MapPin
                  size={19}
                  className="mt-1 shrink-0 text-red-500"
                />

                <p className="text-sm leading-7 text-gray-400">
                  1st Floor, Mehfil Building, Kaghara, Badlapur Padav, Jaunpur –
                  222002
                </p>
              </div>

              <div className="flex items-center gap-3">
                <Clock3 size={19} className="shrink-0 text-orange-400" />

                <p className="text-sm text-gray-400">
                  Open Daily: 12 PM – 12 AM
                </p>
              </div>

              <a
                href="https://www.google.com/maps/search/?api=1&query=Mehfil+Gaming+Zone+Kaghara+Badlapur+Padav+Jaunpur+222002"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-5 py-3 text-sm font-semibold text-red-400 transition hover:bg-red-500 hover:text-white"
              >
                Open Directions
                <ExternalLink size={16} />
              </a>
            </div>
          </motion.div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-7">
          <div className="flex flex-col gap-4 text-center text-sm text-gray-500 sm:flex-row sm:items-center sm:justify-between sm:text-left">
            <p>
              © {new Date().getFullYear()} Mehfil Gaming Zone & Rooftop Cafe.
              All rights reserved.
            </p>

            <p>
              Built for the ultimate gaming experience.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}