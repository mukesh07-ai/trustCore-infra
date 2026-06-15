import React from 'react';
import { cn } from '@/lib/utils';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'gold' | 'navy' | 'red' | 'green' | 'outline';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'gold',
  className
}) => {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-accent font-bold uppercase tracking-wider",
        {
          "bg-gold/15 text-gold border border-gold/30": variant === 'gold',
          "bg-navy text-warm border border-navy/20 dark:bg-warm dark:text-navy": variant === 'navy',
          "bg-red-500/15 text-red-600 dark:text-red-400 border border-red-500/30": variant === 'red',
          "bg-green-500/15 text-green-600 dark:text-green-400 border border-green-500/30": variant === 'green',
          "bg-transparent text-text-secondary border border-border-default": variant === 'outline',
        },
        className
      )}
    >
      {children}
    </span>
  );
};
