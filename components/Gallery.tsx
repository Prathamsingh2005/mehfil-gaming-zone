"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Camera, ExternalLink } from "lucide-react";

const galleryImages = [
  {
    src: "/images/gallery/gamingphoto.jpeg",
    alt: "Mehfil Gaming Zone",
    title: "Gaming Zone",
    className: "md:col-span-2 md:row-span-2",
  },
  {
    src: "/images/gallery/snooker1.jpeg",
    alt: "Snooker table at Mehfil Gaming Zone",
    title: "Premium Snooker",
    className: "",
  },
  {
    src: "/images/gallery/8ballpool.png",
    alt: "8 Ball Pool at Mehfil Gaming Zone",
    title: "8 Ball Pool",
    className: "",
  },
];

export default function Gallery() {
  return (
    <section
      id="gallery"
      className="relative overflow-hidden bg-[#080808] py-24 sm:py-28"
    >
      <div className="absolute -left-40 top-1/3 h-[450px] w-[450px] rounded-full bg-purple-600/10 blur-[160px]" />
      <div className="absolute -right-40 bottom-0 h-[450px] w-[450px] rounded-full bg-red-600/10 blur-[160px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-5 py-2 text-sm font-semibold uppercase tracking-[3px] text-red-400">
            <Camera size={17} />
            Our Gallery
          </div>

          <h2 className="mt-6 text-4xl font-black sm:text-5xl lg:text-6xl">
            Inside The
            <span className="text-red-500"> Mehfil</span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-gray-400 sm:text-lg">
            Premium gaming setups, professional tables and unforgettable
            moments with friends.
          </p>
        </motion.div>

        <div className="mt-16 grid auto-rows-[260px] gap-5 md:grid-cols-2 lg:grid-cols-3">
          {galleryImages.map((image, index) => (
            <motion.article
              key={image.src}
              initial={{ opacity: 0, scale: 0.92, y: 40 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.7,
                delay: index * 0.12,
              }}
              className={`group relative overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.04] ${image.className}`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                quality={100}
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition duration-700 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 translate-y-2 p-6 transition duration-500 group-hover:translate-y-0">
                <p className="text-xs font-semibold uppercase tracking-[3px] text-red-400">
                  Mehfil Experience
                </p>

                <h3 className="mt-2 text-2xl font-black text-white">
                  {image.title}
                </h3>
              </div>

              <div className="absolute inset-0 border border-red-500/0 transition duration-500 group-hover:border-red-500/40" />
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <a
            href="https://www.instagram.com/mehfil_gamingzone.110"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/5 px-8 py-4 font-bold text-white transition duration-300 hover:border-pink-500 hover:bg-gradient-to-r hover:from-pink-600 hover:to-purple-600 hover:shadow-[0_0_35px_rgba(219,39,119,0.3)]"
          >
           <ExternalLink size={21} />
            View More on Instagram
          </a>
        </motion.div>
      </div>
    </section>
  );
}