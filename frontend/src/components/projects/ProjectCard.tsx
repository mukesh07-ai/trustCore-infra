"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { MapPin, Calendar, CheckCircle, Flame, ArrowRight, ShieldCheck } from 'lucide-react';
import { Project } from '@/types/project';
import { cn, formatPrice } from '@/lib/utils';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { LeadModal } from '../ui/LeadModal';

interface ProjectCardProps {
  project: Project;
  className?: string;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, className }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <div
        className={cn(
          "bg-white dark:bg-navy-card rounded-[12px] overflow-hidden border border-border-default/60 dark:border-border-default/10 shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 group flex flex-col h-full",
          className
        )}
      >
        {/* Cover Image Container */}
        <div className="relative aspect-[16/10] overflow-hidden bg-parchment dark:bg-navy-dark">
          <Image
            src={project.coverImage}
            alt={project.name}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
          
          {/* Overlay dark gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/20 to-transparent opacity-80" />

          {/* Absolute Badges */}
          <div className="absolute top-4 left-4 flex flex-col gap-2 z-10">
            {project.rera !== 'N/A' && (
              <Badge variant="gold" className="flex items-center gap-1 bg-navy/90 border border-gold/40 text-[10px] py-0.5 px-2 backdrop-blur-sm">
                <ShieldCheck className="w-3.5 h-3.5 text-gold" />
                RERA ✓
              </Badge>
            )}
            {project.isHot && (
              <Badge variant="red" className="flex items-center gap-1 bg-red-600 text-white border-none text-[10px] py-0.5 px-2 font-bold backdrop-blur-sm">
                <Flame className="w-3 h-3 fill-current" />
                Hot Deal
              </Badge>
            )}
            {project.isNew && (
              <Badge variant="navy" className="bg-gold text-navy border-none text-[10px] py-0.5 px-2 font-bold backdrop-blur-sm">
                New Launch
              </Badge>
            )}
          </div>

          {/* Project Details overlaid at bottom */}
          <div className="absolute bottom-4 left-4 right-4 z-10 flex flex-col">
            <h3 className="font-display font-bold text-xl text-white group-hover:text-gold transition-colors duration-300">
              {project.name}
            </h3>
            <span className="font-body text-xs text-white/80 flex items-center gap-1 mt-1 leading-none">
              <MapPin className="w-3.5 h-3.5 text-gold shrink-0" />
              {project.location}
            </span>
          </div>
        </div>

        {/* Card Body content */}
        <div className="p-5 flex flex-col flex-1 gap-4">
          
          {/* BHK Configurations Chips */}
          <div className="flex flex-wrap gap-1.5">
            {project.subTypes.map((type) => (
              <span
                key={type}
                className="px-2 py-0.5 rounded-[4px] bg-parchment dark:bg-navy-surface text-text-secondary dark:text-text-secondary text-[11px] font-accent font-bold uppercase tracking-wider border border-border-default/40 dark:border-border-default/10"
              >
                {type}
              </span>
            ))}
          </div>

          {/* Price & Possession Details */}
          <div className="flex flex-col gap-1 mt-auto">
            <div className="flex justify-between items-baseline">
              <span className="text-xs text-text-muted font-medium">Starting Price</span>
              <span className="font-display font-bold text-xl text-gold">
                {project.price.label}
              </span>
            </div>
            <div className="flex justify-between items-center text-xs text-text-secondary dark:text-text-secondary border-t border-border-default/40 dark:border-border-default/10 pt-2.5 mt-2">
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-gold shrink-0" />
                Possession: {project.possession}
              </span>
              <span className="flex items-center gap-1 font-semibold text-green-600 dark:text-green-400">
                <CheckCircle className="w-3.5 h-3.5 shrink-0" />
                {project.status}
              </span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="grid grid-cols-2 gap-2.5 pt-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsModalOpen(true)}
              className="text-xs py-2 w-full font-semibold border-border-default hover:border-gold hover:text-gold"
            >
              Get Callback
            </Button>
            <Link href={`/projects/${project.slug}`} className="w-full">
              <Button
                variant="primary"
                size="sm"
                className="text-xs py-2 w-full font-semibold flex items-center justify-center gap-1"
              >
                Get Details
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>

        </div>
      </div>

      {/* Inquiry details modal */}
      <LeadModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={`Inquire about ${project.name}`}
        source="project-detail"
        projectSlug={project.slug}
      />
    </>
  );
};
