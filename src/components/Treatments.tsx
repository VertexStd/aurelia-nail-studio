"use client";

import { Reveal } from "./Reveal";
import { Visual } from "./Visual";
import { images } from "@/lib/brand";

const services = [
  { src: images.manicure, title: "Luxury Manicure", desc: "Precision shaping, cuticle artistry, and a lasting polish finish in a calm marble-side ritual.", duration: "60–75 min", price: "€55" },
  { src: images.pedicure, title: "Spa Pedicure", desc: "Warm soak, heel repair, massage, and polished perfection for soft, luminous feet.", duration: "75–90 min", price: "€75" },
  { src: images.extensions, title: "Gel Extensions", desc: "Soft-structure length with BIAB or soft gel tips — strong, flexible, and naturally refined.", duration: "90–120 min", price: "€110" },
  { src: images.nailArt, title: "Luxury Nail Art", desc: "Chrome, marble, cat-eye, and crystal work designed as wearable jewelry for the hands.", duration: "From 90 min", price: "€95" },
  { src: images.bridal, title: "Bridal Nail Design", desc: "Pearl whites, soft gold, and bespoke details timed to your wedding rehearsal and day.", duration: "90–120 min", price: "€130" },
  { src: images.handSpa, title: "Hand & Foot Spa", desc: "Paraffin, hydration therapy, and massage that restores softness from fingertip to heel.", duration: "45–60 min", price: "€65" },
];

export function Treatments() {
  return (
    <section id="services" className="section-padding bg-white dark:bg-[#161d27]">
      <div className="max-w-container mx-auto px-5 sm:px-7">
        <Reveal className="section-header">
          <div className="eyebrow">Featured Services</div>
          <h2 className="section-title">Manicure, pedicure &amp; artistry</h2>
        </Reveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-7 md:gap-8">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={(i % 3) * 0.1}>
              <article className="card-lux h-full flex flex-col bg-cream/40 dark:bg-[#1a222d]">
                <Visual src={s.src} alt={s.title} className="aspect-[4/3] rounded-none min-h-0" />
                <div className="p-5 sm:p-6 flex flex-col flex-1">
                  <div className="flex justify-between text-[0.68rem] sm:text-[0.72rem] uppercase tracking-wide text-gold mb-3 gap-2">
                    <span>{s.duration}</span>
                    <span className="shrink-0">From {s.price}</span>
                  </div>
                  <h3 className="font-display font-medium text-strong text-lg sm:text-xl mb-2">{s.title}</h3>
                  <p className="text-sm leading-relaxed mb-5 flex-1">{s.desc}</p>
                  <a href="#contact" className="btn-primary self-start text-[0.72rem] sm:text-[0.78rem] px-6">
                    Book Now
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
