'use client';

import { Star } from 'lucide-react';
import RevealOnScroll from './RevealOnScroll';
import SectionHeading from './SectionHeading';
import { SITE, TESTIMONIALS } from '@/lib/constants';

export default function Testimonials() {
  return (
    <section id="depoimentos" className="py-24 md:py-32 bg-cream">
      <div className="max-w-content mx-auto px-6 md:px-10">
        <SectionHeading
          eyebrow="O que dizem sobre nós"
          title="Vozes de quem já passou por aqui"
          align="center"
          className="mx-auto"
        />

        {/*
          Mobile: scroll horizontal com snap (arraste com o dedo).
          Desktop (md+): grid de 3 colunas lado a lado.
        */}
        <div className="mt-14 flex md:grid md:grid-cols-3 gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory pb-4 md:pb-0 -mx-6 px-6 md:mx-0 md:px-0">
          {TESTIMONIALS.map((t, index) => (
            <RevealOnScroll
              key={t.quote}
              delay={index * 0.1}
              className="min-w-[85%] sm:min-w-[360px] md:min-w-0 snap-center"
            >
              <div className="h-full rounded-xl2 border border-line bg-sand p-8">
                <div className="flex gap-0.5 text-gold">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={16} fill={i < t.stars ? 'currentColor' : 'none'} strokeWidth={1.5} />
                  ))}
                </div>
                <p className="font-display italic text-lg text-ink mt-4 leading-snug">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <p className="font-body text-xs text-ink-soft mt-5">{t.source}</p>
              </div>
            </RevealOnScroll>
          ))}
        </div>

        <RevealOnScroll className="flex items-center justify-center gap-3 mt-12">
          <span className="text-gold text-lg tracking-wider">★★★★</span>
          <span className="text-line text-lg">★</span>
          <p className="font-body text-sm text-ink-soft">
            {SITE.rating} · baseado em mais de {SITE.reviewCount} avaliações no Google
          </p>
        </RevealOnScroll>
      </div>
    </section>
  );
}
