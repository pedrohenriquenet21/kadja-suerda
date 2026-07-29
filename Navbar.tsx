'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, SITE, waLink } from '@/lib/constants';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-cream/90 backdrop-blur-md shadow-[0_1px_0_rgba(42,33,28,0.06)]' : 'bg-transparent'
      }`}
    >
      <div className="max-w-content mx-auto px-6 md:px-10 h-[84px] flex items-center justify-between">
        <Link href="#topo" className="font-display italic text-2xl text-ink">
          {SITE.name}
        </Link>

        <nav className="hidden md:flex items-center gap-9">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="relative font-body text-sm text-ink group"
            >
              {link.label}
              <span className="absolute left-0 -bottom-1 h-px w-0 bg-gold-deep transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </nav>

        <a
          href={waLink(`Olá! Quero agendar um horário no ${SITE.name}.`)}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:inline-flex items-center rounded-full bg-ink text-cream text-xs uppercase tracking-wider px-6 py-3 font-body transition-all duration-300 hover:bg-gold-deep hover:-translate-y-0.5"
        >
          Agendar
        </a>

        <button
          aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          onClick={() => setMenuOpen((v) => !v)}
          className="md:hidden text-ink"
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 0.8, 0.3, 1] }}
            className="md:hidden overflow-hidden bg-cream border-t border-line"
          >
            <div className="flex flex-col px-6 py-5 gap-4">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="font-body text-sm text-ink py-1"
                >
                  {link.label}
                </Link>
              ))}
              <a
                href={waLink(`Olá! Quero agendar um horário no ${SITE.name}.`)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="mt-2 inline-flex justify-center rounded-full bg-ink text-cream text-xs uppercase tracking-wider px-6 py-4 font-body"
              >
                Agendar pelo WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
