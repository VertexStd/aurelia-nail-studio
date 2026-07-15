"use client";

import { Reveal } from "./Reveal";
import { Sparkles, BadgeCheck, ShieldCheck, Gem, Palette, Timer, HeartHandshake, CalendarHeart, Award, Wand2, Leaf, Camera } from "lucide-react";

const items = [
  { icon: Sparkles, title: "Luxury Nail Experience", text: "A calm, couture setting where every appointment feels like a private atelier session." },
  { icon: BadgeCheck, title: "Certified Nail Artists", text: "Professionals trained in Russian manicure, BIAB, sculpting, and advanced nail artistry." },
  { icon: ShieldCheck, title: "Medical-Grade Hygiene", text: "Sterilized tools, single-use files, and hospital-level protocols at every station." },
  { icon: Gem, title: "Premium International Products", text: "Gel systems and care lines sourced from leading European and Japanese houses." },
  { icon: Palette, title: "Customized Nail Designs", text: "From quiet nude perfection to runway chrome — designed around your wardrobe and moment." },
  { icon: Timer, title: "Long-lasting Results", text: "Techniques engineered for wear that stays flawless between appointments." },
  { icon: HeartHandshake, title: "Relaxing Luxury Studio", text: "Marble stations, soft lighting, and unhurried pacing from the moment you arrive." },
  { icon: CalendarHeart, title: "Flexible Appointments", text: "Early evening slots, bridal blocks, and VIP scheduling when your calendar demands it." },
  { icon: Award, title: "Exceptional Customer Care", text: "Thoughtful aftercare, warm hospitality, and follow-ups that feel personal — never rushed." },
  { icon: Wand2, title: "Latest Nail Techniques", text: "BIAB, soft gel tips, cat-eye, and sculpted extensions executed with current industry craft." },
  { icon: Leaf, title: "Safe Nail Products", text: "HEMA-aware options and gentle formulas selected for nail plate health over shortcuts." },
  { icon: Camera, title: "Instagram-worthy Designs", text: "Editorial finishes that photograph beautifully — and look even better in person." },
];

export function WhyChooseUs() {
  return (
    <section id="why" className="section-padding">
      <div className="max-w-container mx-auto px-5 sm:px-7">
        <Reveal className="section-header">
          <div className="eyebrow">Why Aurelia</div>
          <h2 className="section-title">Craftsmanship you can feel in every detail</h2>
          <p className="mt-5 leading-[1.75]">We redefine luxury nail care through artistry, premium products, exceptional hygiene, and experiences tailored to each client.</p>
        </Reveal>
        <Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-borderline dark:bg-white/10 border border-borderline dark:border-white/10 rounded-lux overflow-hidden">
            {items.map((item) => (
              <div key={item.title} className="bg-cream dark:bg-[#1a222d] hover:bg-white dark:hover:bg-[#222b38] transition-colors p-6 sm:p-8 md:p-10">
                <item.icon size={24} strokeWidth={1.4} className="text-gold mb-5" />
                <h3 className="font-medium text-strong mb-2">{item.title}</h3>
                <p className="text-sm leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
