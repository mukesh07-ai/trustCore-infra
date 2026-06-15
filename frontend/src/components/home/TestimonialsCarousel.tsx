"use client";

import React, { useEffect, useCallback } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { mockTestimonials } from '@/lib/testimonials';
import { SectionHeading } from '../ui/SectionHeading';

export const TestimonialsCarousel: React.FC = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: 'start',
    loop: true,
    slidesToScroll: 1,
  });

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  // Autoplay loop using interval
  useEffect(() => {
    if (!emblaApi) return;
    
    const interval = setInterval(() => {
      emblaApi.scrollNext();
    }, 4000); // Transition every 4 seconds

    return () => clearInterval(interval);
  }, [emblaApi]);

  return (
    <section className="py-16 bg-white dark:bg-navy border-b border-border-default/30 dark:border-border-default/10 overflow-hidden">
      <div className="max-w-[1360px] mx-auto px-6">
        
        {/* Title row with navigation buttons */}
        <div className="flex justify-between items-end mb-12">
          <SectionHeading
            title="What Our Clients Say About Us"
            subtitle="Testimonials"
            className="mb-0"
          />
          <div className="flex gap-2">
            <button
              onClick={scrollPrev}
              aria-label="Previous testimonials slide"
              className="p-2.5 rounded-[6px] border border-border-default dark:border-border-default/50 hover:border-gold hover:bg-gold/15 text-text-secondary hover:text-gold transition-all cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={scrollNext}
              aria-label="Next testimonials slide"
              className="p-2.5 rounded-[6px] border border-border-default dark:border-border-default/50 hover:border-gold hover:bg-gold/15 text-text-secondary hover:text-gold transition-all cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Embla Viewport */}
        <div className="embla" ref={emblaRef}>
          <div className="embla__container flex gap-6">
            
            {mockTestimonials.map((t) => (
              <div
                key={t.id}
                className="embla__slide flex-[0_0_100%] sm:flex-[0_0_50%] lg:flex-[0_0_33.333%] min-w-0"
              >
                <div className="h-full bg-parchment/35 dark:bg-navy-card rounded-[12px] p-8 border border-border-default/60 dark:border-border-default/10 flex flex-col justify-between shadow-sm relative group hover:border-gold transition-all duration-300">
                  {/* Decorative quote mark */}
                  <Quote className="absolute top-6 right-6 w-8 h-8 text-gold/10 group-hover:text-gold/25 transition-colors" />

                  {/* Stars indicators */}
                  <div className="flex gap-1 mb-6 text-gold">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>

                  {/* Quote content */}
                  <p className="font-body text-sm text-text-secondary dark:text-text-secondary leading-relaxed italic mb-8 flex-1">
                    "{t.quote}"
                  </p>

                  {/* Author meta detail */}
                  <div className="border-t border-border-default/45 dark:border-border-default/10 pt-4 flex flex-col">
                    <span className="font-display font-bold text-sm text-navy dark:text-warm">
                      {t.author}
                    </span>
                    <span className="font-accent font-bold text-[9px] uppercase tracking-wider text-gold mt-0.5">
                      Client, {t.project} · {t.date}
                    </span>
                  </div>

                </div>
              </div>
            ))}

          </div>
        </div>

      </div>
    </section>
  );
};
