"use client";

import React, { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ProjectCard } from '@/components/projects/ProjectCard';
import { ProjectFilters } from '@/components/projects/ProjectFilters';
import { fetchProjects } from '@/lib/api';
import { Project } from '@/types/project';
import { Search, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/Button';

function ProjectsContent() {
  const searchParams = useSearchParams();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Filter states
  const [activeType, setActiveType] = useState('all');
  const [activeDeveloper, setActiveDeveloper] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Initial load parsing query parameters
  useEffect(() => {
    const typeParam = searchParams.get('type') || 'all';
    const devParam = searchParams.get('developer') || 'all';
    const locationParam = searchParams.get('location') || '';

    setActiveType(typeParam);
    setActiveDeveloper(devParam);
    if (locationParam) {
      setSearchQuery(locationParam);
    }

    async function loadCatalog() {
      setLoading(true);
      const data = await fetchProjects();
      setProjects(data);
      setLoading(false);
    }
    loadCatalog();
  }, [searchParams]);

  // Apply filters
  const filteredProjects = projects.filter((p) => {
    // Type Filter
    if (activeType !== 'all' && p.type !== activeType) return false;
    
    // Developer Filter
    if (activeDeveloper !== 'all' && p.developer.toLowerCase() !== activeDeveloper.toLowerCase()) return false;
    
    // Search query matches location, name, or subTypes
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      const matchName = p.name.toLowerCase().includes(query);
      const matchLoc = p.location.toLowerCase().includes(query);
      const matchArea = p.area.toLowerCase().includes(query);
      const matchTypes = p.subTypes.some(t => t.toLowerCase().includes(query));
      
      if (!matchName && !matchLoc && !matchArea && !matchTypes) return false;
    }

    return true;
  });

  return (
    <div className="max-w-[1360px] mx-auto px-6 py-16">
      
      {/* Page Title */}
      <SectionHeading
        title="Explore Premium Properties in Noida"
        subtitle="Our Portfolios"
      />

      {/* Filter and Search controls */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
        
        {/* Left Side: Sidebar/Top Filter Categories */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          <ProjectFilters
            activeType={activeType}
            setActiveType={setActiveType}
            activeDeveloper={activeDeveloper}
            setActiveDeveloper={setActiveDeveloper}
          />
        </div>

        {/* Right Side: Text Search Input bar */}
        <div className="lg:col-span-4 flex flex-col gap-2">
          <label htmlFor="search" className="text-xs font-accent font-bold uppercase tracking-wider text-text-muted">
            Search Location / Project Name
          </label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
            <input
              id="search"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="e.g. Sector 18, Gaur City..."
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-white dark:bg-navy-card text-text-primary border border-border-default dark:border-border-default/50 rounded-[6px] focus:outline-none focus:border-gold"
            />
          </div>
        </div>

      </div>

      {/* Grid listing catalog */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 min-h-[400px]">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div key={n} className="bg-white dark:bg-navy-card rounded-[12px] h-[380px] animate-pulse border border-border-default/20" />
          ))}
        </div>
      ) : filteredProjects.length === 0 ? (
        <div className="flex flex-col items-center justify-center text-center p-16 border border-dashed border-border-default/60 rounded-[12px] min-h-[350px]">
          <Sparkles className="w-12 h-12 text-text-muted mb-4" />
          <h3 className="font-display font-bold text-xl text-navy dark:text-warm mb-1">
            No Properties Found
          </h3>
          <p className="text-sm text-text-muted max-w-sm">
            We couldn't find any listings matching your selected search queries or filter categories. Try broadening your criteria.
          </p>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setActiveType('all');
              setActiveDeveloper('all');
              setSearchQuery('');
            }}
            className="mt-6"
          >
            Clear All Filters
          </Button>
        </div>
      ) : (
        <div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
          
          <div className="text-center mt-6 text-xs text-text-muted">
            Showing {filteredProjects.length} matching properties
          </div>
        </div>
      )}

    </div>
  );
}

export default function ProjectsPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-warm dark:bg-navy-dark">
        <Suspense fallback={
          <div className="max-w-[1360px] mx-auto px-6 py-16 text-center text-text-muted">
            Loading property parameters...
          </div>
        }>
          <ProjectsContent />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
