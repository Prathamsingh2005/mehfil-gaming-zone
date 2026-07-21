"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  Clock3,
  MapPin,
  Menu,
  MessageCircleMore,
  X,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

const navLinks = [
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
    label: "Food Menu",
    href: "#food-menu",
  },
  {
    label: "Contact",
    href: "#contact",
  },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <>
      <motion.header
        initial={{
          opacity: 0,
          y: -30,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.7,
          ease: "easeOut",
        }}
        className={`fixed left-0 right-0 top-0 z-[100] border-b transition-all duration-500 ${
          isScrolled
            ? "border-white/10 bg-black/85 shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-2xl"
            : "border-white/10 bg-black/35 backdrop-blur-md"
        }`}
      >
        <div className="mx-auto flex h-[92px] max-w-7xl items-center justify-between gap-5 px-5 sm:px-6 lg:px-8">
          <Link
            href="#home"
            onClick={closeMenu}
            className="group flex min-w-0 shrink-0 items-center gap-3"
            aria-label="Mehfil Gaming Zone home"
          >
            <motion.div
              whileHover={{
                rotate: 4,
                scale: 1.06,
              }}
              transition={{
                duration: 0.25,
              }}
              className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border border-red-500/40 bg-black shadow-[0_0_25px_rgba(239,68,68,0.25)]"
            >
              <img
                src="/images/hero/logo.jpeg"
                alt="Mehfil Gaming Zone logo"
                className="h-full w-full object-cover"
              />

              <div className="absolute inset-0 rounded-full ring-1 ring-inset ring-white/10" />
            </motion.div>

            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <p className="whitespace-nowrap text-[21px] font-black leading-none tracking-[-0.7px] sm:text-[23px]">
                  <span className="bg-gradient-to-r from-red-500 via-red-400 to-amber-400 bg-clip-text text-transparent">
                    MEHFIL
                  </span>

                  <span className="ml-2 text-white">Gaming</span>
                </p>

                <span className="hidden rounded-full border border-cyan-400/25 bg-cyan-400/10 px-2 py-1 text-[9px] font-bold uppercase tracking-[1.4px] text-cyan-300 xl:inline-flex">
                  Jaunpur
                </span>
              </div>

              <div className="mt-1.5 flex items-center gap-2">
                <span className="h-[2px] w-6 rounded-full bg-gradient-to-r from-red-500 to-amber-400" />

                <p className="whitespace-nowrap text-[10px] font-semibold uppercase tracking-[1.7px] text-gray-400 transition group-hover:text-gray-300 sm:text-[11px]">
                  Snooker • Gaming • Cafe
                </p>
              </div>
            </div>
          </Link>

          <nav className="hidden items-center gap-7 lg:flex xl:gap-9">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="group relative py-3 text-sm font-semibold text-gray-300 transition hover:text-white xl:text-base"
              >
                {link.label}

                <span className="absolute bottom-1 left-0 h-[2px] w-0 rounded-full bg-gradient-to-r from-red-500 to-amber-400 transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-5 xl:flex">
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <Clock3 size={17} className="text-gray-500" />
              <span>12 PM - 12 AM</span>
            </div>

            <div className="flex items-center gap-2 text-sm text-gray-400">
              <MapPin size={17} className="text-gray-500" />
              <span>Jaunpur</span>
            </div>

            <motion.a
              href="https://wa.me/918800958992?text=Hello%20Mehfil%20Gaming%20Zone%2C%20I%20want%20to%20book%20a%20gaming%20slot."
              target="_blank"
              rel="noreferrer"
              whileHover={{
                y: -3,
                scale: 1.03,
              }}
              whileTap={{
                scale: 0.96,
              }}
              className="inline-flex items-center gap-2 rounded-full bg-red-600 px-6 py-3 font-bold text-white shadow-[0_12px_35px_rgba(220,38,38,0.3)] transition hover:bg-red-500"
            >
              <MessageCircleMore size={18} />
              Book Now
            </motion.a>
          </div>

          <button
            type="button"
            onClick={() => setIsOpen((current) => !current)}
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.05] text-white backdrop-blur-xl transition hover:border-red-500/40 hover:bg-red-500/10 lg:hidden"
          >
            {isOpen ? <X size={24} /> : <Menu size={25} />}
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.button
              type="button"
              aria-label="Close navigation overlay"
              onClick={closeMenu}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[90] bg-black/75 backdrop-blur-sm lg:hidden"
            />

            <motion.aside
              initial={{
                opacity: 0,
                x: "100%",
              }}
              animate={{
                opacity: 1,
                x: 0,
              }}
              exit={{
                opacity: 0,
                x: "100%",
              }}
              transition={{
                duration: 0.35,
                ease: "easeOut",
              }}
              className="fixed bottom-0 right-0 top-0 z-[110] w-[88%] max-w-sm overflow-y-auto border-l border-white/10 bg-[#080808] p-6 shadow-2xl lg:hidden"
            >
              <div className="flex items-center justify-between">
                <Link
                  href="#home"
                  onClick={closeMenu}
                  className="flex items-center gap-3"
                >
                  <div className="h-12 w-12 overflow-hidden rounded-full border border-red-500/40">
                    <img
                      src="/images/hero/logo.jpeg"
                      alt="Mehfil Gaming Zone logo"
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div>
                    <p className="text-lg font-black">
                      <span className="bg-gradient-to-r from-red-500 to-amber-400 bg-clip-text text-transparent">
                        MEHFIL
                      </span>

                      <span className="ml-2 text-white">Gaming</span>
                    </p>

                    <p className="mt-1 text-[10px] font-semibold uppercase tracking-[1.8px] text-gray-500">
                      Snooker • Gaming • Cafe
                    </p>
                  </div>
                </Link>

                <button
                  type="button"
                  onClick={closeMenu}
                  aria-label="Close menu"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-white"
                >
                  <X size={22} />
                </button>
              </div>

              <div className="mt-10 space-y-2">
                {navLinks.map((link, index) => (
                  <motion.div
                    key={link.label}
                    initial={{
                      opacity: 0,
                      x: 25,
                    }}
                    animate={{
                      opacity: 1,
                      x: 0,
                    }}
                    transition={{
                      delay: index * 0.06,
                    }}
                  >
                    <Link
                      href={link.href}
                      onClick={closeMenu}
                      className="flex items-center justify-between rounded-2xl border border-transparent px-4 py-4 text-base font-bold text-gray-300 transition hover:border-red-500/25 hover:bg-red-500/[0.08] hover:text-white"
                    >
                      {link.label}

                      <span className="h-2 w-2 rounded-full bg-red-500" />
                    </Link>
                  </motion.div>
                ))}
              </div>

              <div className="mt-8 space-y-3 rounded-[24px] border border-white/10 bg-white/[0.04] p-5">
                <div className="flex items-center gap-3 text-sm text-gray-300">
                  <Clock3 size={18} className="text-orange-400" />
                  Open Daily: 12 PM - 12 AM
                </div>

                <div className="flex items-center gap-3 text-sm text-gray-300">
                  <MapPin size={18} className="text-red-400" />
                  Jaunpur, Uttar Pradesh
                </div>
              </div>

              <a
                href="https://wa.me/918800958992?text=Hello%20Mehfil%20Gaming%20Zone%2C%20I%20want%20to%20book%20a%20gaming%20slot."
                target="_blank"
                rel="noreferrer"
                onClick={closeMenu}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-red-600 px-6 py-4 font-bold text-white shadow-[0_15px_40px_rgba(220,38,38,0.3)] transition hover:bg-red-500"
              >
                <MessageCircleMore size={20} />
                Book Your Slot
              </a>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}