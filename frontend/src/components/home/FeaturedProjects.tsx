"use client";

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { fetchProjects } from '@/lib/api';
import { Project } from '@/types/project';
import { SectionHeading } from '../ui/SectionHeading';
import { ProjectCard } from '../projects/ProjectCard';
import { Button } from '../ui/Button';

export const FeaturedProjects: React.FC = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    async function loadFeatured() {
      setLoading(true);
      const data = await fetchProjects();
      setProjects(data);
      setLoading(false);
    }
    loadFeatured();
  }, []);

  const filterTabs = [
    { slug: 'all', name: 'All Properties' },
    { slug: 'residential', name: 'Residential' },
    { slug: 'commercial', name: 'Commercial' },
    { slug: 'gaur', name: 'Gaur' },
    { slug: 'bhutani', name: 'Bhutani' },
    { slug: 'nirala', name: 'Nirala' },
    { slug: 'm3m', name: 'M3M' },
  ];

  // Apply active tab filtering
  const filteredProjects = projects.filter((p) => {
    if (filter === 'all') return true;
    if (filter === 'residential' || filter === 'commercial') return p.type === filter;
    return p.developer.toLowerCase() === filter.toLowerCase();
  });

  // Framer Motion animation config for grid cards stagger
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <section className="py-16 bg-warm dark:bg-navy-dark border-b border-border-default/30 dark:border-border-default/10">
      <div className="max-w-[1360px] mx-auto px-6">
        
        {/* Section Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeading
            title="Premium Properties Curated For You"
            subtitle="Exclusive Selections"
            className="mb-0"
          />
          <Link href="/projects" className="group flex items-center gap-1.5 font-accent font-bold text-xs uppercase tracking-wider text-navy dark:text-warm hover:text-gold transition-colors">
            View All Catalog Listings
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-200" />
          </Link>
        </div>

        {/* Filter buttons navigation horizontal */}
        <div className="flex gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar scroll-smooth relative">
          {filterTabs.map((tab) => {
            const isActive = filter === tab.slug;
            return (
              <button
                key={tab.slug}
                onClick={() => setFilter(tab.slug)}
                className={`relative px-4 py-2.5 text-xs font-accent font-bold uppercase tracking-wider rounded-[4px] border transition-colors duration-200 whitespace-nowrap cursor-pointer select-none ${
                  isActive
                    ? 'border-gold text-white'
                    : 'bg-white dark:bg-navy-card border-border-default dark:border-border-default/50 text-text-secondary hover:border-gold hover:text-gold'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeTabPill"
                    className="absolute inset-0 bg-gold rounded-[3px]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{tab.name}</span>
              </button>
            );
          })}
        </div>

        {/* Catalog grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 min-h-[350px]">
            {[1, 2, 3].map((n) => (
              <div key={n} className="bg-white dark:bg-navy-card rounded-[12px] h-[380px] animate-pulse border border-border-default/20" />
            ))}
          </div>
        ) : filteredProjects.length === 0 ? (
          <div className="flex flex-col items-center justify-center text-center p-12 border border-dashed border-border-default/50 rounded-[12px] min-h-[300px]">
            <Sparkles className="w-12 h-12 text-text-muted mb-4" />
            <h4 className="font-display text-xl text-navy dark:text-warm mb-1">No matches found</h4>
            <p className="text-sm text-text-muted max-w-sm">No properties in this view are currently matching. Try selecting other filters or check all listings.</p>
            <Button variant="outline" size="sm" onClick={() => setFilter('all')} className="mt-4">
              Reset Filters
            </Button>
          </div>
        ) : (
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.slice(0, 6).map((project) => (
                <motion.div
                  layout
                  key={project.id}
                  variants={cardVariants}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                >
                  <ProjectCard project={project} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}

      </div>
    </section>
  );
};
