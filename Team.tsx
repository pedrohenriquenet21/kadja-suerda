'use client';

import RevealOnScroll from './RevealOnScroll';
import SectionHeading from './SectionHeading';
import { TEAM } from '@/lib/constants';

export default function Team() {
  return (
    <section id="equipe" className="py-24 md:py-28 bg-sand">
      <div className="max-w-content mx-auto px-6 md:px-10">
        <SectionHeading
          eyebrow="Nossa equipe"
          title="Mãos experientes, olhar atento"
          description="Espaço reservado para apresentar cada profissional — fotos e bios em breve."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-14">
          {TEAM.map((member, index) => (
            <RevealOnScroll key={index} delay={index * 0.1}>
              {/* TODO: substituir por foto real da profissional (proporção 4:5) */}
              <div
                className="rounded-xl2 overflow-hidden border border-line flex items-center justify-center"
                style={{ aspectRatio: '4/5', background: 'linear-gradient(155deg, #F1E9E0, #D9BE9F)' }}
              >
                {/* TODO: <Image src="/equipe-1.jpg" alt={member.name} fill className="object-cover" /> */}
              </div>
              <h3 className="font-display text-xl text-ink mt-4">{member.name}</h3>
              <p className="font-body text-[11px] uppercase tracking-[0.18em] text-gold-deep mt-0.5">
                {member.role}
              </p>
              <p className="font-body text-sm text-ink-soft mt-2 leading-relaxed">{member.text}</p>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
