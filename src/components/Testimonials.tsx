"use client";

import { Reveal } from "./Reveal";
import { Visual } from "./Visual";
import { images } from "@/lib/brand";

const testimonials = [
  { quote: "The Russian manicure alone was worth the visit — flawless cuticles, perfect shape, and polish that still looks new two weeks later.", name: "Alessia F.", service: "Russian Manicure", src: images.client1 },
  { quote: "My bridal set photographed like jewelry. Soft pearl tips with the tiniest gold detail — exactly what I imagined.", name: "Chiara L.", service: "Bridal Nail Design", src: images.client2 },
  { quote: "After months of damage, BIAB brought my nails back. Strong, natural, and never heavy.", name: "Marta R.", service: "BIAB Treatment", src: images.client3 },
  { quote: "Chrome cat-eye for a fashion week dinner — every nail was identical, every edge refined.", name: "Sofia B.", service: "Luxury Nail Art", src: images.client4 },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="section-padding">
      <div className="max-w-container mx-auto px-5 sm:px-7">
        <Reveal className="section-header">
          <div className="eyebrow">Client Stories</div>
          <h2 className="section-title">Trusted by women who notice every detail</h2>
        </Reveal>
        <Reveal>
          <div className="flex gap-4 sm:gap-6 overflow-x-auto pb-4 -mx-5 px-5 sm:mx-0 sm:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden snap-x snap-mandatory scroll-smooth">
            {testimonials.map((t) => (
              <article
                key={t.name}
                className="shrink-0 w-[min(300px,82vw)] sm:w-[380px] snap-start rounded-lux bg-white dark:bg-[#1a222d] border border-borderline dark:border-white/10 p-6 sm:p-9 shadow-glass hover:-translate-y-1 transition-transform"
              >
                <div className="text-gold tracking-[3px] mb-4 text-sm">★★★★★</div>
                <p className="font-display italic text-strong text-base sm:text-lg leading-relaxed mb-6">&ldquo;{t.quote}&rdquo;</p>
                <div className="flex items-center gap-3.5">
                  <Visual src={t.src} alt={t.name} className="w-[44px] h-[44px] sm:w-[48px] sm:h-[48px] rounded-full shrink-0 min-h-0 min-w-[44px]" />
                  <div>
                    <strong className="block text-sm text-strong">{t.name}</strong>
                    <span className="text-[0.68rem] sm:text-[0.72rem] uppercase tracking-wide text-gold">{t.service}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
