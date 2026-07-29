'use client';

import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { SITE, waLink } from '@/lib/constants';

export default function WhatsAppFloat() {
  return (
    <motion.a
      href={waLink(`Olá! Quero agendar um horário no ${SITE.name}.`)}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 1 }}
      whileHover={{ y: -3 }}
      className="fixed right-5 bottom-5 z-[60] flex items-center gap-2 rounded-full bg-ink text-cream px-5 py-4 shadow-[0_16px_32px_-12px_rgba(42,33,28,0.4)] font-body text-sm transition-colors duration-300 hover:bg-gold-deep"
      aria-label="Agendar pelo WhatsApp"
    >
      <MessageCircle size={20} />
      <span className="hidden sm:inline">Agendar</span>
    </motion.a>
  );
}
