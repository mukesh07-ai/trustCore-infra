"use client";

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { motion, Variants } from 'framer-motion';
import { mockDevelopers } from '@/lib/developers';
import { SectionHeading } from '../ui/SectionHeading';

export const DeveloperBrands: React.FC = () => {
  // Duplicating brands list for continuous seamless infinite scroll loop
  const marqueeItems = [...mockDevelopers, ...mockDevelopers, ...mockDevelopers, ...mockDevelopers];

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  return (
    <section className="py-16 bg-white dark:bg-navy border-b border-border-default/30 dark:border-border-default/10 overflow-hidden">
      <div className="max-w-[1360px] mx-auto px-6">
        
        {/* Section title */}
        <SectionHeading
          title="Authorized Developer Partners"
          subtitle="Direct Channel Broker"
          align="center"
        />

        {/* Premium Infinite Scroll Ticker Banner */}
        <div className="relative w-full mb-16 py-6 border-y border-border-default/40 dark:border-border-default/10 bg-warm/50 dark:bg-navy-dark/30 rounded-[12px]">
          {/* Edge masking gradients for smooth fading */}
          <div className="absolute inset-y-0 left-0 w-16 sm:w-32 bg-gradient-to-r from-white dark:from-navy to-transparent z-10 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-16 sm:w-32 bg-gradient-to-l from-white dark:from-navy to-transparent z-10 pointer-events-none" />

          {/* Scrolling track */}
          <div className="flex overflow-hidden">
            <motion.div
              className="flex gap-16 whitespace-nowrap shrink-0 pr-16"
              animate={{ x: [0, -1200] }}
              transition={{
                x: {
                  repeat: Infinity,
                  repeatType: "loop",
                  duration: 25,
                  ease: "linear",
                },
              }}
            >
              {marqueeItems.map((dev, idx) => (
                <div 
                  key={`${dev.id}-${idx}`}
                  className="flex items-center gap-3 select-none"
                >
                  <span className="font-accent font-extrabold text-lg sm:text-xl tracking-wider text-text-muted/40 dark:text-text-muted/30 hover:text-gold transition-colors duration-200">
                    {dev.fullName.toUpperCase()}
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-gold/50" />
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* 4 Cards Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {mockDevelopers.map((dev) => (
            <motion.div
              key={dev.id}
              variants={cardVariants}
            >
              <Link
                href={`/projects?developer=${dev.name.toLowerCase()}`}
                className="group relative bg-parchment/35 dark:bg-navy-card rounded-[12px] p-8 border border-border-default/60 dark:border-border-default/10 text-center flex flex-col items-center justify-between shadow-sm hover:shadow-xl hover:border-gold hover:-translate-y-1 transition-all duration-300 overflow-hidden cursor-pointer h-full"
              >
                {/* Background gradient on card hover */}
                <div className="absolute inset-0 bg-gradient-to-b from-gold/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <div className="z-10 flex flex-col items-center">
                  {/* Developer typographic logo monogram */}
                  <div className="w-16 h-16 rounded-[6px] bg-navy/5 dark:bg-white/5 border border-border-default/60 dark:border-border-default/10 flex items-center justify-center mb-6 filter grayscale group-hover:grayscale-0 group-hover:bg-gold/15 group-hover:border-gold/30 transition-all duration-300">
                    <span className="font-accent font-extrabold text-lg tracking-wider text-text-secondary dark:text-text-secondary group-hover:text-gold">
                      {dev.logoText}
                    </span>
                  </div>

                  {/* Developer Name */}
                  <h3 className="font-display font-bold text-lg text-navy dark:text-warm mb-1 leading-snug">
                    {dev.fullName}
                  </h3>
                  
                  {/* Meta details info */}
                  <div className="flex gap-2 items-center text-xs font-accent text-text-muted mt-1 mb-4">
                    <span>Est. {dev.established}</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-border-default" />
                    <span className="text-gold font-bold">{dev.projectsCount}+ Projects</span>
                  </div>

                  {/* Short desc */}
                  <p className="font-body text-xs text-text-secondary dark:text-text-secondary leading-relaxed mb-6">
                    {dev.description.split('.')[0] + '.'}
                  </p>
                </div>

                {/* Bottom CTA */}
                <div className="z-10 mt-auto flex items-center gap-1 text-xs font-accent font-bold uppercase tracking-wider text-text-secondary dark:text-text-secondary group-hover:text-gold transition-colors duration-200">
                  View Projects
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>

              </Link>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};
