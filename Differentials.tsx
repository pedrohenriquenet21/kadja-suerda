'use client';

import { HeartHandshake, GraduationCap, Sparkles, Snowflake, Smile, MapPin } from 'lucide-react';
import RevealOnScroll from './RevealOnScroll';
import SectionHeading from './SectionHeading';
import { DIFFERENTIALS } from '@/lib/constants';

// Mapa de nome (string, vindo de lib/constants.ts) -> componente de ícone
const ICONS = {
  HeartHandshake,
  GraduationCap,
  Sparkles,
  Snowflake,
  Smile,
  MapPin,
} as const;

export default function Differentials() {
  return (
    <section className="py-24 md:py-28 bg-sand">
      <div className="max-w-content mx-auto px-6 md:px-10">
        <SectionHeading eyebrow="Por que Kadja Suerda" title="O que torna cada visita diferente" />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-14">
          {DIFFERENTIALS.map((item, index) => {
            const Icon = ICONS[item.icon as keyof typeof ICONS];
            return (
              <RevealOnScroll key={item.title} delay={(index % 3) * 0.1}>
                <div className="h-full rounded-xl2 border border-line bg-cream p-8 transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-[0_24px_48px_-24px_rgba(42,33,28,0.16)]">
                  <Icon size={28} strokeWidth={1.5} className="text-gold-deep" />
                  <h3 className="font-display text-xl text-ink mt-5">{item.title}</h3>
                  <p className="font-body text-sm text-ink-soft mt-2.5 leading-relaxed">
                    {item.text}
                  </p>
                </div>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
