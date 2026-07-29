'use client';

import { motion } from 'framer-motion';
import Button from './Button';
import SectionHeading from './SectionHeading';
import { SITE, waLink } from '@/lib/constants';

export default function FinalCTA() {
  return (
    <section className="py-24 md:py-32 bg-ink">
      <div className="max-w-3xl mx-auto px-6 text-center">
        <SectionHeading
          eyebrow="Seu momento é agora"
          title="Marque um horário e sinta a diferença de ser bem cuidada."
          align="center"
          dark
          className="mx-auto"
        />

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="font-body text-[#C9C0B5] mt-5 max-w-lg mx-auto leading-relaxed"
        >
          Sem filas de espera confusas, sem atendimento apressado. Fale agora com a gente pelo
          WhatsApp e garanta seu horário no {SITE.name}.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-10"
        >
          <Button
            href={waLink(`Olá! Quero agendar um horário no ${SITE.name}.`)}
            external
            variant="gold"
          >
            Agendar pelo WhatsApp
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
