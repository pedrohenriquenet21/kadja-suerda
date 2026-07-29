'use client';

import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: ReactNode;
  align?: 'left' | 'center';
  dark?: boolean;
  className?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  dark = false,
  className = '',
}: SectionHeadingProps) {
  const alignment = align === 'center' ? 'items-center text-center mx-auto' : 'items-start text-left';

  return (
    <div className={`flex flex-col max-w-xl ${alignment} ${className}`}>
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className={`font-body text-xs uppercase tracking-[0.3em] font-medium ${
          dark ? 'text-gold' : 'text-gold-deep'
        }`}
      >
        {eyebrow}
      </motion.p>

      {/* Linha-assinatura: traço dourado que "desenha" ao entrar em viewport */}
      <motion.div
        initial={{ width: 0, opacity: 0 }}
        whileInView={{ width: 64, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: [0.16, 0.8, 0.3, 1], delay: 0.15 }}
        className={`h-px my-4 ${dark ? 'bg-gold' : 'bg-gold'}`}
      />

      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.1 }}
        className={`font-display text-[clamp(1.9rem,3.2vw,2.6rem)] leading-tight ${
          dark ? 'text-cream' : 'text-ink'
        }`}
      >
        {title}
      </motion.h2>

      {description && (
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className={`font-body mt-4 text-base leading-relaxed ${dark ? 'text-line' : 'text-ink-soft'}`}
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}
