import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { ReactNode } from 'react';

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: 'primary' | 'outline' | 'gold';
  showArrow?: boolean;
  external?: boolean;
  className?: string;
};

const base =
  'inline-flex items-center justify-center gap-2 rounded-full font-body text-sm uppercase tracking-wider px-8 py-4 transition-all duration-300';

const variants = {
  primary: 'bg-ink text-cream border border-ink hover:bg-gold-deep hover:border-gold-deep hover:-translate-y-0.5',
  outline: 'bg-transparent text-ink border border-ink hover:bg-ink hover:text-cream hover:-translate-y-0.5',
  gold: 'bg-gold text-ink border border-gold hover:bg-gold-deep hover:border-gold-deep hover:text-cream hover:-translate-y-0.5',
};

export default function Button({
  href,
  children,
  variant = 'primary',
  showArrow = false,
  external = false,
  className = '',
}: ButtonProps) {
  const classes = `${base} ${variants[variant]} ${className}`;

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
        {showArrow && <ArrowRight size={16} />}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
      {showArrow && <ArrowRight size={16} />}
    </Link>
  );
}
