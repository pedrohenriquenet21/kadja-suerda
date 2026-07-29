import { Instagram } from 'lucide-react';
import { SITE } from '@/lib/constants';

export default function Footer() {
  return (
    <footer className="bg-sand border-t border-line">
      <div className="max-w-content mx-auto px-6 md:px-10 py-16 grid md:grid-cols-4 gap-10">
        <div>
          <p className="font-display text-2xl text-ink">{SITE.name}</p>
          <p className="font-body text-sm text-ink-soft mt-3 leading-relaxed">
            Salão de beleza em {SITE.city}, dedicado a fazer você se sentir tão bonita por dentro
            quanto por fora.
          </p>
        </div>

        <div>
          <p className="font-body text-[11px] uppercase tracking-[0.18em] text-gold-deep">Contato</p>
          <p className="font-body text-sm text-ink-soft mt-3">{SITE.phoneDisplay}</p>
          {/* TODO: substitua SITE.instagramUrl em lib/constants.ts pelo link real do Instagram */}
          <a
            href={SITE.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-body text-sm text-ink-soft mt-2 hover:text-gold-deep transition-colors"
          >
            <Instagram size={14} /> {SITE.instagramHandle}
          </a>
        </div>

        <div>
          <p className="font-body text-[11px] uppercase tracking-[0.18em] text-gold-deep">Endereço</p>
          <p className="font-body text-sm text-ink-soft mt-3 leading-relaxed">
            {SITE.address}
            <br />
            {SITE.neighborhood}, {SITE.city} - {SITE.state}
            <br />
            CEP {SITE.zipCode}
          </p>
        </div>

        <div>
          <p className="font-body text-[11px] uppercase tracking-[0.18em] text-gold-deep">Horário</p>
          <p className="font-body text-sm text-ink-soft mt-3 leading-relaxed">
            Quarta a segunda: 09h–18h
            <br />
            Terça-feira: fechado
          </p>
        </div>
      </div>

      <div className="border-t border-line">
        <p className="max-w-content mx-auto px-6 md:px-10 py-6 font-body text-xs text-ink-soft">
          © {new Date().getFullYear()} {SITE.name}. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
