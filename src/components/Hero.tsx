"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { brand, images } from "@/lib/brand";
import { Star, Shield, Award } from "lucide-react";

const stats = [
  { icon: Star, value: "4.9", label: "Client Rating" },
  { icon: Shield, value: "100%", label: "Sterile Tools" },
  { icon: Award, value: "12+", label: "Years Craft" },
];

export function Hero() {
  return (
    <section id="hero" className="relative min-h-[100svh] flex items-end md:items-center overflow-hidden">
      <Image
        src={images.hero}
        alt="Luxury Aurelia nail studio interior"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/72 to-primary/40" />
      <div className="absolute inset-0 bg-gradient-to-t from-primary/85 via-transparent to-primary/25" />
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden>
        <div
          className="absolute rounded-full blur-3xl animate-float opacity-60"
          style={{
            width: 320,
            height: 320,
            top: "10%",
            right: "-8%",
            background: "radial-gradient(circle, rgba(200,169,106,0.5), transparent 70%)",
          }}
        />
      </div>

      <div className="relative z-[2] max-w-container mx-auto w-full px-5 sm:px-7 pt-28 pb-20 sm:pt-32 sm:pb-24 md:py-28">
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="font-display text-[clamp(2.5rem,10vw,5.5rem)] leading-[0.95] text-white tracking-wide mb-4 sm:mb-6"
        >
          {brand.name}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="eyebrow text-gold-soft mb-4 sm:mb-5"
        >
          {brand.tagline}
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.45 }}
          className="font-display font-medium text-white leading-[1.1] mb-4 sm:mb-5 max-w-[720px] text-[clamp(1.65rem,5.5vw,3.25rem)]"
        >
          Beautiful Nails. <em className="italic text-gold-soft">Luxury Experience.</em>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.6 }}
          className="text-white/80 max-w-[440px] leading-[1.7] mb-8 sm:mb-10 text-[0.95rem] sm:text-[1.02rem]"
        >
          Experience premium nail care tailored to your personal style — manicures, pedicures, extensions, and bespoke artistry in the heart of Milan.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.75 }}
          className="flex flex-col xs:flex-row gap-3 sm:gap-4 sm:flex-wrap"
        >
          <a href="#contact" className="btn-primary bg-white text-primary hover:bg-gold text-center">
            Book Appointment
          </a>
          <a
            href="#services"
            className="inline-flex items-center justify-center min-h-[48px] rounded-full border border-white/50 text-white px-7 sm:px-8 py-3 text-xs sm:text-sm uppercase tracking-wider font-medium transition-all hover:bg-white/10 text-center"
          >
            Explore Services
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.95 }}
          className="mt-10 sm:mt-14 pt-8 border-t border-white/15 grid grid-cols-3 gap-3 sm:gap-6 max-w-md"
        >
          {stats.map(({ icon: Icon, value, label }) => (
            <div key={label} className="text-center sm:text-left">
              <div className="flex items-center justify-center sm:justify-start gap-1.5 mb-1">
                <Icon size={14} className="text-gold-soft hidden sm:block" />
                <span className="font-display text-xl sm:text-2xl text-white">{value}</span>
              </div>
              <span className="text-[0.62rem] sm:text-[0.7rem] uppercase tracking-wider text-white/55">{label}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
