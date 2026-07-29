import type { Metadata } from 'next';
import { Fraunces, Sora } from 'next/font/google';
import './globals.css';
import { SITE } from '@/lib/constants';

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-fraunces',
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  display: 'swap',
});

const sora = Sora({
  subsets: ['latin'],
  variable: '--font-sora',
  weight: ['300', '400', '500', '600'],
  display: 'swap',
});

// ============ SEO básico ============
export const metadata: Metadata = {
  metadataBase: new URL('https://kadjasuerda.com.br'), // TODO: ajustar para o domínio real
  title: `${SITE.name} | Salão de Beleza em ${SITE.city} - ${SITE.neighborhood}`,
  description: `${SITE.name}: salão de beleza em ${SITE.city} (${SITE.neighborhood}). Corte, coloração, mechas, tratamentos capilares, manicure e design de sobrancelhas. Atendimento humanizado, mais de ${SITE.reviewCount} avaliações. Agende pelo WhatsApp.`,
  keywords: [
    `salão de beleza ${SITE.city}`,
    `salão ${SITE.neighborhood}`,
    'cabeleireiro Natal RN',
    'coloração Natal',
    'mechas Natal',
    'manicure Natal',
    'design de sobrancelhas Natal',
    SITE.name,
  ],
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    siteName: SITE.name,
    title: `${SITE.name} | Salão de Beleza em ${SITE.city}`,
    description:
      'Atendimento personalizado, profissionais qualificados e ambiente pensado para o seu autocuidado. Agende pelo WhatsApp.',
    // TODO: adicionar images: [{ url: '/og-image.jpg', width: 1200, height: 630 }] quando houver foto de capa
  },
  alternates: {
    canonical: '/',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BeautySalon',
  name: SITE.name,
  telephone: `+${SITE.whatsappNumber}`,
  priceRange: '$$',
  address: {
    '@type': 'PostalAddress',
    streetAddress: SITE.address,
    addressLocality: SITE.city,
    addressRegion: SITE.state,
    postalCode: SITE.zipCode,
    addressCountry: 'BR',
  },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: String(SITE.rating),
    reviewCount: String(SITE.reviewCount),
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday', 'Monday'],
      opens: '09:00',
      closes: '18:00',
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${fraunces.variable} ${sora.variable}`}>
      <head>
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-body bg-cream text-ink antialiased">{children}</body>
    </html>
  );
}
