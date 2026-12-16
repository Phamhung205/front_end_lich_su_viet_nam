import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { ReactNode } from 'react';

interface ButtonProps {
  children: ReactNode;
  to?: string;
  onClick?: () => void;
  variant?: 'primary' | 'outline' | 'ghost';
  className?: string;
  type?: 'button' | 'submit';
}

export default function Button({ children, to, onClick, variant = 'primary', className = '', type = 'button' }: ButtonProps) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-sm px-6 py-3 text-sm font-semibold tracking-wide transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A45C]';
  const styles = {
    primary:
      'bg-[#641E24] text-[#F5F0E6] hover:bg-[#7E2A30] dark:bg-[#C9A45C] dark:text-[#171717] dark:hover:bg-[#D9BC7E] shadow-[0_8px_24px_-8px_rgba(100,30,36,0.6)]',
    outline:
      'border border-[#641E24]/40 text-inherit hover:border-[#C9A45C] hover:text-[#C9A45C] dark:border-[#C9A45C]/50 dark:hover:border-[#C9A45C]',
    ghost: 'text-inherit hover:text-[#641E24] dark:hover:text-[#C9A45C]',
  };

  const cls = `${base} ${styles[variant]} ${className}`;

  if (to) {
    return (
      <Link to={to} className={cls}>
        {children}
      </Link>
    );
  }
  return (
    <button type={type} onClick={onClick} className={cls}>
      {children}
    </button>
  );
}

export function ButtonArrow({ children, to, variant = 'primary', className = '' }: Omit<ButtonProps, 'children'> & { children: ReactNode }) {
  return (
    <Button to={to} variant={variant} className={className}>
      {children}
      <ArrowRight className="h-4 w-4" />
    </Button>
  );
}
