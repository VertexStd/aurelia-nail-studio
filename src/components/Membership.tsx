"use client";

import { Reveal } from "./Reveal";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const plans = [
  { name: "Luxury Manicure Membership", price: "79", period: "per month", featured: false, features: ["One luxury manicure monthly", "Priority booking window", "10% off nail art add-ons", "Complimentary cuticle oil"] },
  { name: "VIP Nail Club", price: "169", period: "per month", featured: true, features: ["Monthly manicure + pedicure", "One gel refill included", "15% off extensions & art", "Dedicated artist preference"] },
  { name: "Bridal Nail Package", price: "320", period: "package", featured: false, features: ["Trial set + wedding day set", "Pearl or soft gold artistry", "Guest-of-honor polish gift", "Flexible rehearsal timing"] },
];

export function Membership() {
  return (
    <section id="membership" className="section-padding bg-primary text-white/85">
      <div className="max-w-container mx-auto px-5 sm:px-7">
        <Reveal className="section-header mx-auto text-center">
          <div className="eyebrow text-gold-soft">Membership &amp; Packages</div>
          <h2 className="section-title text-white">Stay polished, season after season</h2>
        </Reveal>
        <Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            {plans.map((plan) => (
              <div key={plan.name} className={cn("relative p-6 sm:p-8 md:p-9 flex flex-col rounded-lux border transition-transform duration-500 hover:-translate-y-1", plan.featured ? "bg-[#283345] border-gold/40 md:scale-[1.02]" : "bg-[#232d3d] border-white/10")}>
                {plan.featured && <div className="absolute top-0 right-0 bg-gold text-primary text-[0.65rem] uppercase tracking-wide font-semibold px-3.5 py-1.5 rounded-bl-lux rounded-tr-lux">Most Loved</div>}
                <h3 className="font-display font-medium text-white text-xl mb-1.5 pr-16">{plan.name}</h3>
                <div className="font-display text-gold-soft text-[2rem] my-4"><sup className="text-base font-sans">€</sup>{plan.price}<span className="block text-[0.75rem] font-sans text-white/55 mt-1">{plan.period}</span></div>
                <ul className="mb-8 flex-1">{plan.features.map((f) => (<li key={f} className="text-sm py-2.5 border-t border-white/10 first:border-t-0 flex gap-2.5 text-white/80"><Check size={14} className="text-gold shrink-0 mt-0.5" />{f}</li>))}</ul>
                <a href="#contact" className={cn("text-center rounded-full px-6 py-3.5 text-xs uppercase tracking-wider font-medium transition-all min-h-[48px] flex items-center justify-center", plan.featured ? "bg-gold text-primary hover:brightness-95" : "border border-white/45 text-white hover:bg-white/10")}>Book Now</a>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
