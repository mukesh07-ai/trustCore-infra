import React from 'react';
import { cn } from '@/lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  className,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  ...props
}) => {
  return (
    <button
      className={cn(
        // Base premium button styling
        "inline-flex items-center justify-center font-body font-medium transition-all duration-300 rounded-[6px] focus:outline-none disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98]",
        
        // Variants
        {
          // Gold variant
          "bg-gold text-navy hover:bg-gold-light hover:text-navy hover:shadow-[0_4px_16px_rgba(184,151,58,0.25)] border border-gold": variant === 'primary',
          
          // Navy variant
          "bg-navy text-warm hover:bg-navy-dark hover:shadow-[0_4px_16px_rgba(13,27,42,0.15)] border border-navy": variant === 'secondary',
          
          // Outline variant
          "bg-transparent text-navy dark:text-warm border border-border-default hover:bg-parchment dark:hover:bg-navy-surface hover:border-gold": variant === 'outline',
          
          // Ghost variant
          "bg-transparent text-navy dark:text-warm hover:bg-parchment/50 dark:hover:bg-navy-surface/30": variant === 'ghost',
        },
        
        // Sizes
        {
          "px-3 py-1.5 text-sm": size === 'sm',
          "px-5 py-2.5 text-base": size === 'md',
          "px-7 py-3 text-lg": size === 'lg',
        },
        
        // Full width modifier
        fullWidth ? "w-full flex" : "w-fit",
        
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};
