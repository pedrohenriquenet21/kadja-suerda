'use client';

import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

type RevealOnScrollProps = {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
};

/**
 * Envolve qualquer bloco de conteúdo com uma animação leve de
 * fade + subida ao entrar na viewport. Usado em cards, imagens e
 * blocos de texto em toda a página para manter consistência.
 */
export default function RevealOnScroll({
  children,
  delay = 0,
  y = 24,
  className = '',
}: RevealOnScrollProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay, ease: [0.16, 0.8, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
