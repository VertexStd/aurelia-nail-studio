"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { Reveal } from "./Reveal";
import { Visual } from "./Visual";
import { images } from "@/lib/brand";

const gallery = [
  { src: images.manicure, label: "Luxury Manicure", big: true },
  { src: images.pedicure, label: "Spa Pedicure" },
  { src: images.nailArt, label: "Nail Art" },
  { src: images.french, label: "French Nails", tall: true },
  { src: images.chrome, label: "Chrome Nails" },
  { src: images.interior, label: "Luxury Interior" },
  { src: images.extensions, label: "Gel Extensions" },
  { src: images.bridal, label: "Bridal Nails", big: true },
  { src: images.handSpa, label: "Hand Spa" },
  { src: images.footSpa, label: "Foot Spa" },
  { src: images.waiting, label: "Waiting Lounge" },
];

export function Gallery() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section id="gallery" className="section-padding section-alt">
      <div className="max-w-container mx-auto px-5 sm:px-7">
        <Reveal className="section-header">
          <div className="eyebrow">Luxury Gallery</div>
          <h2 className="section-title">An editorial look inside the atelier</h2>
          <p className="mt-4 text-sm sm:text-base leading-relaxed max-w-lg">
            Tap any image to explore our manicures, spa rituals, and studio atmosphere.
          </p>
        </Reveal>
        <Reveal>
          <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[130px] xs:auto-rows-[150px] sm:auto-rows-[170px] md:auto-rows-[190px] gap-2.5 sm:gap-3.5">
            {gallery.map((img, i) => (
              <Visual
                key={img.label}
                src={img.src}
                label={img.label}
                alt={img.label}
                onClick={() => setActive(i)}
                className={`h-full min-h-0 ${img.tall ? "row-span-2" : ""} ${img.big ? "col-span-2" : ""}`}
              />
            ))}
          </div>
        </Reveal>
      </div>

      <AnimatePresence>
        {active !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            className="fixed inset-0 bg-primary/95 backdrop-blur-sm z-[200] flex items-center justify-center p-4 sm:p-10"
          >
            <button
              type="button"
              onClick={() => setActive(null)}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 text-white text-xs sm:text-sm uppercase tracking-wide flex items-center gap-2 min-h-[44px] px-3 rounded-full hover:bg-white/10 transition-colors"
            >
              Close <X size={16} />
            </button>
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              className="relative w-full max-w-[860px] aspect-[4/3] sm:aspect-[16/11]"
              onClick={(e) => e.stopPropagation()}
            >
              <Visual
                src={gallery[active].src}
                label={gallery[active].label}
                alt={gallery[active].label}
                className="w-full h-full rounded-lux min-h-0"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
