'use client';

import RevealOnScroll from './RevealOnScroll';
import SectionHeading from './SectionHeading';
import { SITE } from '@/lib/constants';

export default function About() {
  return (
    <section id="sobre" className="py-24 md:py-32 bg-cream">
      <div className="max-w-content mx-auto px-6 md:px-10 grid md:grid-cols-2 gap-16 items-center">
        <RevealOnScroll>
          {/* TODO: substituir por foto real do salão (proporção 1:1 ou 4:5) */}
          <div
            className="rounded-xl2 overflow-hidden border border-line flex items-center justify-center"
            style={{
              aspectRatio: '1/1',
              background: 'linear-gradient(155deg, #F1E9E0, #D9BE9F)',
            }}
          >
            {/* TODO: <Image src="/foto-salao.jpg" alt="Ambiente interno do salão Kadja Suerda" fill className="object-cover" /> */}
            <span className="font-display text-gold-deep text-base">foto do salão em breve</span>
          </div>
        </RevealOnScroll>

        <div>
          <SectionHeading
            eyebrow={`Sobre o ${SITE.name}`}
            title="Um salão feito para quem não abre mão de se sentir bem cuidada."
          />

          <RevealOnScroll delay={0.15}>
            <p className="font-body text-ink-soft mt-6 text-base leading-relaxed max-w-md">
              O {SITE.name} nasceu em {SITE.neighborhood}, na zona norte de {SITE.city}, com um
              propósito simples: fazer com que cada cliente saia mais confiante do que entrou.
              Aqui, técnica e sensibilidade caminham juntas — cada procedimento é conduzido com
              atenção aos detalhes que realmente fazem diferença no resultado final.
            </p>
            <p className="font-body text-ink-soft mt-4 text-base leading-relaxed max-w-md">
              Nossa missão é transformar o momento de cuidado pessoal em uma experiência de
              acolhimento genuíno, com profissionais que se atualizam constantemente e produtos
              selecionados para preservar a saúde dos fios e da pele.
            </p>
          </RevealOnScroll>

          <RevealOnScroll delay={0.25} className="grid grid-cols-2 gap-6 mt-9">
            <div>
              <p className="font-display text-4xl text-gold-deep">{SITE.reviewCount}+</p>
              <p className="font-body text-xs text-ink-soft mt-1">avaliações reais no Google</p>
            </div>
            <div>
              <p className="font-display text-4xl text-gold-deep">6 dias</p>
              <p className="font-body text-xs text-ink-soft mt-1">por semana à disposição</p>
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
