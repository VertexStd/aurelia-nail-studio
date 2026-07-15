"use client";

import { Reveal } from "./Reveal";
import { Visual } from "./Visual";
import { brand, images } from "@/lib/brand";

const posts = [
  { src: images.ig1, label: "Latest Nail Designs" },
  { src: images.ig2, label: "Trending Colors" },
  { src: images.ig3, label: "Seasonal Collection" },
  { src: images.ig4, label: "Luxury Nail Art" },
  { src: images.ig5, label: "Soft Gel Extensions" },
  { src: images.ig6, label: "Bridal Nails" },
];

export function Products() {
  return (
    <section id="instagram" className="section-padding bg-white dark:bg-[#161d27]">
      <div className="max-w-container mx-auto px-5 sm:px-7">
        <Reveal className="section-header">
          <div className="eyebrow">Instagram Showcase</div>
          <h2 className="section-title">Follow the atelier in real time</h2>
        </Reveal>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2.5 sm:gap-4">
          {posts.map((p, i) => (
            <Reveal key={p.label} delay={(i % 3) * 0.08}>
              <a
                href={brand.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="block relative group"
                aria-label={`View ${p.label} on Instagram`}
              >
                <Visual src={p.src} alt={p.label} className="aspect-square rounded-lux min-h-0" />
                <div className="absolute inset-0 rounded-lux bg-primary/0 group-hover:bg-primary/50 group-active:bg-primary/50 transition-colors flex items-center justify-center">
                  <span className="opacity-0 group-hover:opacity-100 group-active:opacity-100 transition-opacity text-white text-[0.7rem] sm:text-sm uppercase tracking-wider flex items-center gap-2 px-2 text-center">
                    {p.label}
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
