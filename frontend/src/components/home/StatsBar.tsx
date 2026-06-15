"use client";

import React from 'react';
import { useInView } from '@/hooks/useInView';
import { useCountUp } from '@/hooks/useCountUp';

export const StatsBar: React.FC = () => {
  const [ref, inView] = useInView({ threshold: 0.1 });

  const clients = useCountUp(500, 2000, inView);
  const brands = useCountUp(4, 1500, inView);
  const years = useCountUp(10, 1500, inView);
  const projects = useCountUp(150, 2000, inView);

  const stats = [
    { value: `${clients}+`, label: 'Happy Clients' },
    { value: `${brands}`, label: 'Top Brands' },
    { value: `${years}+`, label: 'Years Active' },
    { value: `${projects}+`, label: 'Projects Represented' },
  ];

  return (
    <div
      ref={ref as any}
      className="bg-parchment dark:bg-navy border-y border-border-default dark:border-border-default/20 py-8 md:py-12 z-10"
    >
      <div className="max-w-[1360px] mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 divide-y md:divide-y-0 md:divide-x divide-border-default/60 dark:divide-border-default/20">
        
        {stats.map((stat, index) => (
          <div
            key={index}
            className="flex flex-col items-center justify-center text-center p-3 first:pt-0 md:first:pt-3 md:first:pl-0 border-border-default/60 dark:border-border-default/20"
          >
            <span className="font-display font-bold text-4xl md:text-5xl text-gold mb-1">
              {inView ? stat.value : '0'}
            </span>
            <span className="font-accent font-bold text-[10px] md:text-xs uppercase tracking-widest text-text-secondary dark:text-text-secondary">
              {stat.label}
            </span>
          </div>
        ))}

      </div>
    </div>
  );
};
