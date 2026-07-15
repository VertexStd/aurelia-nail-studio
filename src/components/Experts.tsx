"use client";

import { Instagram, Facebook, Linkedin } from "lucide-react";
import { Reveal } from "./Reveal";
import { Visual } from "./Visual";
import { images } from "@/lib/brand";

const artists = [
  { name: "Chiara Vellini", years: "14 years", specialty: "Russian Manicure · BIAB", certs: "IBX · Gelish Elite · CND Certified", src: images.artist1 },
  { name: "Sofia Marchesi", years: "11 years", specialty: "Nail Art · Chrome · Bridal", certs: "Young Nails · Swarovski Academy", src: images.artist2 },
  { name: "Elena Ricci", years: "9 years", specialty: "Extensions · Soft Gel Tips", certs: "Aprés Nail · Light Elegance", src: images.artist3 },
  { name: "Martina Conti", years: "8 years", specialty: "Spa Pedicure · Foot Therapy", certs: "Medical Pedicure · Reflexology", src: images.artist4 },
];

export function Experts() {
  return (
    <section id="artists" className="section-padding">
      <div className="max-w-container mx-auto px-5 sm:px-7">
        <Reveal className="section-header">
          <div className="eyebrow">Meet Our Nail Artists</div>
          <h2 className="section-title">The hands behind every flawless finish</h2>
        </Reveal>
        <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7">
          {artists.map((a, i) => (
            <Reveal key={a.name} delay={i * 0.08}>
              <article className="group text-center xs:text-left">
                <Visual src={a.src} alt={a.name} className="aspect-[3/3.8] mb-4 sm:mb-5 transition-shadow duration-500 group-hover:shadow-soft min-h-0" />
                <h3 className="font-display font-medium text-strong text-lg mb-1">{a.name}</h3>
                <div className="text-[0.72rem] uppercase tracking-wide text-gold mb-1">{a.years} experience</div>
                <p className="text-sm font-medium text-strong mb-1">{a.specialty}</p>
                <p className="text-[0.82rem] leading-relaxed mb-4 opacity-80">{a.certs}</p>
                <div className="flex gap-2.5 justify-center xs:justify-start">
                  {[Instagram, Facebook, Linkedin].map((Icon, idx) => (
                    <a
                      key={idx}
                      href="#"
                      aria-label={`${a.name} social`}
                      className="w-[38px] h-[38px] border border-borderline dark:border-white/15 rounded-full flex items-center justify-center transition-all hover:border-gold hover:bg-gold hover:text-white"
                    >
                      <Icon size={13} />
                    </a>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
