"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ProjectGalleryProps {
  images: string[];
}

export const ProjectGallery: React.FC<ProjectGalleryProps> = ({ images }) => {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const handlePrev = () => {
    setActiveImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  if (!images || images.length === 0) return null;

  return (
    <div className="flex flex-col gap-4">
      {/* Featured Big image */}
      <div 
        onClick={() => setIsLightboxOpen(true)}
        className="relative aspect-[16/9] w-full bg-parchment dark:bg-navy-surface rounded-[12px] border border-border-default dark:border-border-default/30 overflow-hidden cursor-zoom-in group shadow-md"
      >
        <Image
          src={images[activeImageIndex]}
          alt={`Project Gallery Main`}
          fill
          sizes="(max-width: 768px) 100vw, 800px"
          className="object-cover group-hover:scale-[1.02] transition-transform duration-500"
          priority
        />
        
        {/* Hover zoom cue */}
        <div className="absolute inset-0 bg-navy/20 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-300">
          <div className="p-3 rounded-full bg-navy/80 text-gold shadow-lg backdrop-blur-sm">
            <ZoomIn className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Grid of Thumbnails */}
      <div className="grid grid-cols-4 md:grid-cols-6 gap-3">
        {images.map((img, idx) => (
          <button
            key={idx}
            onClick={() => setActiveImageIndex(idx)}
            className={cn(
              "relative aspect-square rounded-[6px] overflow-hidden border bg-parchment dark:bg-navy-surface transition-all duration-300 cursor-pointer hover:border-gold shadow-sm",
              activeImageIndex === idx 
                ? "border-gold border-2 ring-2 ring-gold/20" 
                : "border-border-default dark:border-border-default/40 opacity-70 hover:opacity-100"
            )}
          >
            <Image
              src={img}
              alt={`Gallery Thumbnail ${idx + 1}`}
              fill
              sizes="150px"
              className="object-cover"
              loading="lazy"
            />
          </button>
        ))}
      </div>

      {/* Lightbox Modal Overlay */}
      {isLightboxOpen && (
        <div className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-navy-dark/95 backdrop-blur-md animate-fade-in p-4">
          
          {/* Close trigger button */}
          <button
            onClick={() => setIsLightboxOpen(false)}
            aria-label="Close Lightbox"
            className="absolute top-6 right-6 p-2 rounded-[6px] bg-navy-surface hover:bg-gold text-text-muted hover:text-navy cursor-pointer transition-colors shadow-lg"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Nav arrows */}
          <button
            onClick={handlePrev}
            aria-label="Previous Image"
            className="absolute left-4 p-3 rounded-[6px] bg-navy-surface/50 hover:bg-gold text-white hover:text-navy cursor-pointer transition-all duration-200 shadow-md active:scale-95"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={handleNext}
            aria-label="Next Image"
            className="absolute right-4 p-3 rounded-[6px] bg-navy-surface/50 hover:bg-gold text-white hover:text-navy cursor-pointer transition-all duration-200 shadow-md active:scale-95"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Active Image container */}
          <div className="relative max-w-5xl w-full aspect-[16/10] md:aspect-[16/9] max-h-[80vh] overflow-hidden rounded-[8px]">
            <Image
              src={images[activeImageIndex]}
              alt={`Gallery lightbox full`}
              fill
              sizes="1200px"
              className="object-contain"
            />
          </div>

          {/* Indicator text */}
          <div className="mt-4 text-xs font-accent font-bold uppercase tracking-wider text-text-muted">
            Image {activeImageIndex + 1} of {images.length}
          </div>

        </div>
      )}
    </div>
  );
};
