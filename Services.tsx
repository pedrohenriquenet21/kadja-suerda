'use client';

import RevealOnScroll from './RevealOnScroll';
import SectionHeading from './SectionHeading';
import Button from './Button';
import { SERVICES, SITE, waLink } from '@/lib/constants';

export default function Services() {
  return (
    <section id="servicos" className="py-24 md:py-32 bg-cream">
      <div className="max-w-content mx-auto px-6 md:px-10">
        <SectionHeading
          eyebrow="Nossos serviços"
          title="Cuidado sob medida, do fio à unha"
          description="Uma seleção pensada para acompanhar você em cada fase — de uma escova rápida a uma transformação completa."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-14">
          {SERVICES.map((service, index) => (
            <RevealOnScroll key={service.name} delay={(index % 3) * 0.08}>
              <div className="h-full rounded-xl2 border border-line p-7 transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-[0_24px_48px_-24px_rgba(42,33,28,0.16)]">
                <p className="font-body text-[11px] uppercase tracking-[0.18em] text-ink-soft">
                  {service.category}
                </p>
                <h3 className="font-display text-xl text-ink mt-2">{service.name}</h3>
                <p className="font-body text-sm text-ink-soft mt-2 leading-relaxed">
                  {service.text}
                </p>
              </div>
            </RevealOnScroll>
          ))}
        </div>

        <RevealOnScroll className="text-center mt-14">
          <Button
            href={waLink(`Olá! Quero saber mais sobre os serviços e agendar um horário no ${SITE.name}.`)}
            external
            variant="gold"
          >
            Consultar valores e agendar
          </Button>
        </RevealOnScroll>
      </div>
    </section>
  );
}
