"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Reveal } from "./Reveal";

const steps = [
  { n: "01", title: "Consultation", text: "We discuss your lifestyle, style preferences, and any nail concerns before choosing a direction." },
  { n: "02", title: "Nail Assessment", text: "Plate health, length goals, and product suitability are evaluated with quiet precision." },
  { n: "03", title: "Shape & Preparation", text: "Expert filing, cuticle work, and prep create the clean foundation every lasting set needs." },
  { n: "04", title: "Nail Treatment", text: "Manicure, BIAB, extensions, or spa pedicure — executed with sterilized tools and premium systems." },
  { n: "05", title: "Nail Design", text: "Color, chrome, French lines, or custom artistry applied with editorial restraint." },
  { n: "06", title: "Finishing Touches", text: "Cuticle oil, hydration, and a final architectural check for symmetry and shine." },
  { n: "07", title: "Aftercare Recommendations", text: "Simple home habits and refill timing so your results remain beautiful between visits." },
];

export function Journey() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.6"] });
  const fillHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="process" className="section-padding section-alt">
      <div className="max-w-container mx-auto px-5 sm:px-7">
        <Reveal className="section-header">
          <div className="eyebrow">Our Nail Care Process</div>
          <h2 className="section-title">Seven considered steps to timeless nails</h2>
        </Reveal>
        <div ref={ref} className="relative max-w-2xl">
          <div className="absolute left-[29px] top-2 bottom-2 w-px bg-borderline dark:bg-white/15">
            <motion.div style={{ height: fillHeight }} className="absolute left-0 top-0 w-full bg-gradient-to-b from-gold to-gold-soft" />
          </div>
          {steps.map((step, i) => (
            <motion.div key={step.n} initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.55 }} transition={{ duration: 0.55, delay: i * 0.04 }} className="relative pl-[68px] sm:pl-[76px] pb-10 sm:pb-12 last:pb-0">
              <div className="absolute left-4 top-0.5 w-[27px] h-[27px] rounded-full bg-cream dark:bg-[#1a222d] border border-borderline dark:border-white/20 flex items-center justify-center font-display text-[0.78rem] z-[2]">{step.n}</div>
              <h3 className="font-display font-medium text-strong text-xl mb-2">{step.title}</h3>
              <p className="text-[0.92rem] leading-relaxed max-w-[480px]">{step.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
