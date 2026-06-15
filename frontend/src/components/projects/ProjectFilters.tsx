"use client";

import React from 'react';
import { cn } from '@/lib/utils';

interface ProjectFiltersProps {
  activeType: string;
  setActiveType: (type: string) => void;
  activeDeveloper: string;
  setActiveDeveloper: (developer: string) => void;
  className?: string;
}

export const ProjectFilters: React.FC<ProjectFiltersProps> = ({
  activeType,
  setActiveType,
  activeDeveloper,
  setActiveDeveloper,
  className
}) => {
  const propertyTypes = [
    { slug: 'all', name: 'All Types' },
    { slug: 'residential', name: 'Residential' },
    { slug: 'commercial', name: 'Commercial' },
  ];

  const developers = [
    { slug: 'all', name: 'All Builders' },
    { slug: 'gaur', name: 'Gaur Group' },
    { slug: 'bhutani', name: 'Bhutani Infra' },
    { slug: 'nirala', name: 'Nirala World' },
    { slug: 'm3m', name: 'M3M India' },
  ];

  return (
    <div className={cn("flex flex-col gap-6", className)}>
      
      {/* Property Types filter */}
      <div className="flex flex-col gap-2">
        <span className="text-xs font-accent font-bold uppercase tracking-wider text-text-muted">
          Property Type
        </span>
        <div className="flex flex-wrap gap-2 overflow-x-auto pb-1 no-scrollbar">
          {propertyTypes.map((t) => (
            <button
              key={t.slug}
              onClick={() => setActiveType(t.slug)}
              className={cn(
                "px-4 py-2 text-xs font-accent font-bold uppercase tracking-wider rounded-[4px] border transition-all duration-300 cursor-pointer whitespace-nowrap",
                activeType === t.slug
                  ? "bg-gold text-white border-gold shadow-[0_2px_8px_rgba(0,82,204,0.2)]"
                  : "bg-white dark:bg-navy-card text-text-secondary dark:text-text-secondary border-border-default hover:border-gold dark:border-border-default/50 hover:bg-parchment/30 dark:hover:bg-navy-surface/30"
              )}
            >
              {t.name}
            </button>
          ))}
        </div>
      </div>

      {/* Developers filter */}
      <div className="flex flex-col gap-2">
        <span className="text-xs font-accent font-bold uppercase tracking-wider text-text-muted">
          Developer / Builder
        </span>
        <div className="flex flex-wrap gap-2 overflow-x-auto pb-1 no-scrollbar">
          {developers.map((d) => (
            <button
              key={d.slug}
              onClick={() => setActiveDeveloper(d.slug)}
              className={cn(
                "px-4 py-2 text-xs font-accent font-bold uppercase tracking-wider rounded-[4px] border transition-all duration-300 cursor-pointer whitespace-nowrap",
                activeDeveloper === d.slug
                  ? "bg-gold text-white border-gold shadow-[0_2px_8px_rgba(0,82,204,0.2)]"
                  : "bg-white dark:bg-navy-card text-text-secondary dark:text-text-secondary border-border-default hover:border-gold dark:border-border-default/50 hover:bg-parchment/30 dark:hover:bg-navy-surface/30"
              )}
            >
              {d.name}
            </button>
          ))}
        </div>
      </div>

    </div>
  );
};
