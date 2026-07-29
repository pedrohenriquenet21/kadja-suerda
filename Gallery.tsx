'use client';

import RevealOnScroll from './RevealOnScroll';
import SectionHeading from './SectionHeading';
import { GALLERY } from '@/lib/constants';

export default function Gallery() {
  return (
    <section id="galeria" className="py-24 md:py-28 bg-sand">
      <div className="max-w-content mx-auto px-6 md:px-10">
        <SectionHeading
          eyebrow="Galeria"
          title="Trabalhos que contam a nossa história"
          description="Espaço reservado para as fotos reais dos nossos atendimentos — em breve."
        />

        {/* TODO: substituir cada bloco por <Image src="..." alt="..." fill className="object-cover" /> */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-14">
          {GALLERY.map((item, index) => (
            <RevealOnScroll
              key={item.label}
              delay={(index % 3) * 0.08}
              className={`group relative overflow-hidden rounded-xl2 border border-line ${
                item.tall ? 'row-span-2' : ''
              }`}
            >
              <div
                className="w-full h-full flex items-center justify-center transition-transform duration-700 group-hover:scale-105"
                style={{
                  aspectRatio: item.tall ? '3/4' : '1/1',
                  background: 'linear-gradient(155deg, #F1E9E0, #D9BE9F)',
                }}
              >
                <span className="font-display text-gold-deep">{String(index + 1).padStart(2, '0')}</span>
              </div>
              <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-ink/60 to-transparent opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                <p className="font-body text-sm text-cream">{item.label}</p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
