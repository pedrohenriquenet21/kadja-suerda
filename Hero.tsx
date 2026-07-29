'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Button from './Button';
import { SITE, waLink } from '@/lib/constants';

export default function Hero() {
  return (
    <section id="topo" className="relative min-h-screen flex items-center pt-[84px] overflow-hidden">
      {/* Fundo com gradiente radial sutil em tom rosé gold */}
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(circle at 78% 30%, rgba(184,132,95,0.18), transparent 55%), #FBF8F4',
        }}
      />

      <div className="max-w-content mx-auto px-6 md:px-10 py-20 md:py-0 grid md:grid-cols-2 gap-14 items-center w-full">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="font-body text-xs uppercase tracking-[0.3em] text-gold-deep font-medium"
          >
            Salão de beleza · Natal, RN
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12 }}
            className="font-display text-ink mt-4 leading-[1.05]"
            style={{ fontSize: 'clamp(2.6rem, 5.4vw, 4.4rem)' }}
          >
            Beleza que se sente
            <br /> antes de se ver.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.24 }}
            className="font-body text-ink-soft mt-6 max-w-md text-base leading-relaxed"
          >
            No {SITE.name}, cada visita é pensada para devolver a você aquela sensação boa de se
            olhar no espelho e reconhecer o seu melhor. Em {SITE.neighborhood}, {SITE.city} — com
            quem entende de cuidado de verdade.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.36 }}
            className="flex flex-wrap items-center gap-4 mt-10"
          >
            <Button
              href={waLink(`Olá! Quero agendar um horário no ${SITE.name}.`)}
              external
              variant="primary"
              showArrow
            >
              Agendar pelo WhatsApp
            </Button>
            <Button href="#servicos" variant="outline">
              Ver serviços
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.48 }}
            className="flex items-center gap-3 mt-10"
          >
            <span className="text-gold tracking-wider">★★★★</span>
            <span className="text-line">★</span>
            <p className="font-body text-sm text-ink-soft">
              {SITE.rating} de avaliação · +{SITE.reviewCount} avaliações no Google
            </p>
          </motion.div>
        </div>

        {/* Imagem — TODO: substituir por foto real de destaque do salão (proporção 4:5) */}
        <motion.div
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.2 }}
          className="relative hidden md:block"
        >
          <div
            className="rounded-xl2 overflow-hidden border border-line flex items-center justify-center"
            style={{
              aspectRatio: '4/5',
              background: 'linear-gradient(155deg, #F1E9E0, #D9BE9F)',
            }}
          >
            {/* TODO: <Image src="/foto-hero.jpg" alt="Interior do salão Kadja Suerda" fill className="object-cover" /> */}
            <span className="font-display text-gold-deep text-lg text-center px-6">
              espaço reservado
              <br /> para foto de capa
            </span>
          </div>

          <div className="absolute -bottom-8 -left-8 rounded-2xl p-6 bg-cream border border-line shadow-[0_24px_48px_-24px_rgba(42,33,28,0.16)] max-w-[230px]">
            <p className="font-display text-4xl text-gold-deep leading-none">{SITE.rating}</p>
            <p className="font-body text-xs text-ink-soft mt-2">
              nota média de mais de {SITE.reviewCount} clientes em {SITE.city}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
