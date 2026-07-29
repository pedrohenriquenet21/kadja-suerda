'use client';

import RevealOnScroll from './RevealOnScroll';
import SectionHeading from './SectionHeading';
import Button from './Button';
import { SITE, waLink } from '@/lib/constants';

export default function Location() {
  return (
    <section id="localizacao" className="py-24 md:py-32 bg-cream">
      <div className="max-w-content mx-auto px-6 md:px-10 grid md:grid-cols-2 gap-14 items-center">
        <div>
          <SectionHeading eyebrow="Onde estamos" title="Fácil de chegar, fácil de voltar" />

          <RevealOnScroll delay={0.1}>
            <p className="font-body text-ink-soft mt-5 leading-relaxed">
              {SITE.address} — {SITE.neighborhood}, {SITE.city}/{SITE.state}
              <br />
              CEP {SITE.zipCode}
            </p>

            <div className="font-body text-sm text-ink-soft mt-6 space-y-2">
              <p>
                <strong className="text-ink">Quarta a segunda:</strong> 09h às 18h
              </p>
              <p>
                <strong className="text-ink">Terça-feira:</strong> fechado
              </p>
            </div>

            <div className="flex flex-wrap gap-4 mt-8">
              <Button href={SITE.mapDirectionsUrl} external variant="primary">
                Como chegar
              </Button>
              <Button href={waLink(`Olá! Quero falar sobre agendamento no ${SITE.name}.`)} external variant="outline">
                Falar no WhatsApp
              </Button>
            </div>
          </RevealOnScroll>
        </div>

        <RevealOnScroll delay={0.15} className="rounded-xl2 overflow-hidden border border-line" >
          <iframe
            title={`Mapa - ${SITE.name}`}
            src={SITE.mapEmbedUrl}
            width="100%"
            height="100%"
            style={{ border: 0, aspectRatio: '4/3', display: 'block' }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </RevealOnScroll>
      </div>
    </section>
  );
}
