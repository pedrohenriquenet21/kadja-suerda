'use client';

import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { SITE } from '@/lib/constants';

export default function TrustBar() {
  return (
    <section className="bg-sand py-5">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-content mx-auto px-6 flex items-center justify-center gap-3 text-center"
      >
        <div className="flex items-center gap-0.5 text-gold">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              size={16}
              fill={i < Math.round(SITE.rating) ? 'currentColor' : 'none'}
              strokeWidth={1.5}
            />
          ))}
        </div>
        <p className="font-body text-sm font-medium text-ink">
          {SITE.rating} de avaliação · +{SITE.reviewCount} avaliações no Google
        </p>
      </motion.div>
    </section>
  );
}
