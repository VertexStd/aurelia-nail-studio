"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { Reveal } from "./Reveal";
import { cn } from "@/lib/utils";

const faqs = [
  { q: "How do I book an appointment?", a: "Use the booking form below, WhatsApp, or call the studio. We usually confirm within one business day." },
  { q: "How long do gel nails last?", a: "A properly applied gel manicure typically wears beautifully for 2–3 weeks." },
  { q: "What is BIAB and is it right for me?", a: "BIAB strengthens natural nails with a flexible overlay — ideal for weak or peeling plates." },
  { q: "What hygiene standards do you follow?", a: "All metal tools are sterilized, files are single-client use, and stations are sanitized between appointments." },
  { q: "What is your cancellation policy?", a: "Please give at least 24 hours' notice to reschedule or cancel without charge." },
  { q: "Is parking available near the studio?", a: "Yes — street parking and nearby garages surround Via della Spiga." },
  { q: "Do you offer gift cards?", a: "Digital and printable gift cards are available for any service amount or membership package." },
  { q: "What aftercare do you recommend?", a: "Apply cuticle oil daily, wear gloves for cleaning, and book refills before lifting begins." },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  return (
    <section id="faq" className="section-padding">
      <div className="max-w-container mx-auto px-5 sm:px-7">
        <Reveal className="section-header mx-auto text-center">
          <div className="eyebrow">Good to Know</div>
          <h2 className="section-title">Frequently asked questions</h2>
        </Reveal>
        <Reveal className="max-w-3xl mx-auto">
          {faqs.map((item, i) => {
            const open = openIndex === i;
            return (
              <div key={item.q} className="border-b border-borderline dark:border-white/10">
                <button type="button" onClick={() => setOpenIndex(open ? null : i)} aria-expanded={open} className="w-full flex justify-between items-center py-5 sm:py-6 text-left font-display text-base sm:text-lg text-strong min-h-[56px]">
                  {item.q}
                  <Plus size={20} className={cn("shrink-0 ml-5 transition-transform duration-300", open && "rotate-45 text-gold")} />
                </button>
                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35 }} className="overflow-hidden">
                      <p className="text-sm leading-relaxed max-w-xl pb-6">{item.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
