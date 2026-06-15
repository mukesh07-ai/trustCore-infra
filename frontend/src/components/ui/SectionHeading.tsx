"use client";

import React from 'react';
import { cn } from '@/lib/utils';
import { useInView } from '@/hooks/useInView';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  align?: 'left' | 'center' | 'right';
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  title,
  subtitle,
  align = 'left',
  className
}) => {
  const [ref, inView] = useInView({ threshold: 0.1 });

  return (
    <div
      ref={ref as any}
      className={cn(
        "mb-12 flex flex-col",
        {
          "items-start text-left": align === 'left',
          "items-center text-center": align === 'center',
          "items-end text-right": align === 'right',
        },
        className
      )}
    >
      {subtitle && (
        <span className="text-sm font-accent font-bold uppercase tracking-[0.15em] text-gold mb-3 animate-fade-in">
          {subtitle}
        </span>
      )}
      <h2 className="text-3xl md:text-4xl font-display font-bold text-navy dark:text-warm tracking-tight">
        {title}
      </h2>
      <span
        className={cn(
          "gold-reveal-bar mt-4",
          {
            "animate": inView
          }
        )}
      />
    </div>
  );
};
