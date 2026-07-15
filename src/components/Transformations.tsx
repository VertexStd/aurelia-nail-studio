"use client";

import { Reveal } from "./Reveal";
import { Visual } from "./Visual";
import { transformations } from "@/lib/brand";

export function Transformations() {
  return (
    <section id="transformations" className="section-padding bg-white dark:bg-[#161d27]">
      <div className="max-w-container mx-auto px-5 sm:px-7">
        <Reveal className="section-header">
          <div className="eyebrow">Featured Transformations</div>
          <h2 className="section-title">Before &amp; after, told with restraint</h2>
          <p className="mt-4 text-sm sm:text-base leading-relaxed max-w-lg">
            Each pair shows the same client journey — natural nails refined into a finished Aurelia set.
          </p>
        </Reveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-7 md:gap-8">
          {transformations.map((c, i) => (
            <Reveal key={c.title} delay={(i % 2) * 0.1}>
              <article className="card-lux bg-cream/30 dark:bg-[#1a222d] hover:translate-y-0 sm:hover:-translate-y-1">
                <div className="grid grid-cols-2 aspect-[4/3] min-h-[180px]">
                  <div className="relative h-full border-r border-white/20">
                    <span className="absolute top-2 left-2 sm:top-3 sm:left-3 z-10 bg-primary/85 text-white text-[0.58rem] sm:text-[0.6rem] uppercase tracking-wide px-2 py-1 rounded-full">
                      Before
                    </span>
                    <Visual
                      src={c.image}
                      alt={`${c.title} before`}
                      phase="before"
                      overlay={false}
                      className="w-full h-full rounded-none min-h-0"
                    />
                  </div>
                  <div className="relative h-full">
                    <span className="absolute top-2 right-2 sm:top-3 sm:right-3 z-10 bg-gold text-primary text-[0.58rem] sm:text-[0.6rem] uppercase tracking-wide px-2 py-1 rounded-full font-medium">
                      After
                    </span>
                    <Visual
                      src={c.image}
                      alt={`${c.title} after`}
                      phase="after"
                      className="w-full h-full rounded-none min-h-0"
                    />
                  </div>
                </div>
                <div className="p-5 sm:p-6">
                  <h3 className="font-display font-medium text-strong text-lg mb-3 sm:mb-4">{c.title}</h3>
                  <p className="text-sm mb-3 sm:mb-4">{c.service} · {c.time} · {c.products}</p>
                  <p className="text-sm mb-4">{c.result}</p>
                  <a href="#contact" className="text-[0.75rem] sm:text-[0.78rem] uppercase tracking-wide text-strong inline-flex items-center gap-1.5 hover:text-gold min-h-[44px]">
                    Book Similar Service →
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
