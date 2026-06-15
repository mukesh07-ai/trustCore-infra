import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { MapPin, Calendar, CheckSquare, Sparkles, Building, Landmark, ShieldAlert } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ProjectGallery } from '@/components/projects/ProjectGallery';
import { ProjectCard } from '@/components/projects/ProjectCard';
import { InquiryForm } from '@/components/ui/InquiryForm';
import { BreadcrumbNav } from '@/components/seo/BreadcrumbNav';
import { PropertyListingJsonLd } from '@/components/seo/JsonLd';
import { fetchProjectBySlug, fetchProjects } from '@/lib/api';
import { formatPrice } from '@/lib/utils';
import { Badge } from '@/components/ui/Badge';

interface ProjectDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ProjectDetailPageProps) {
  const resolvedParams = await params;
  const project = await fetchProjectBySlug(resolvedParams.slug);
  if (!project) return { title: 'Project Not Found' };

  return {
    title: project.metaTitle || `${project.name} Noida Extension`,
    description: project.metaDescription || project.description.slice(0, 150),
    openGraph: {
      title: project.metaTitle,
      description: project.metaDescription,
      images: [{ url: project.coverImage }],
    }
  };
}

export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const resolvedParams = await params;
  const project = await fetchProjectBySlug(resolvedParams.slug);

  if (!project) {
    notFound();
  }

  // Load related properties matching developer or type
  const allProjects = await fetchProjects();
  const relatedProjects = allProjects
    .filter((p) => p.slug !== project.slug && (p.developer === project.developer || p.type === project.type))
    .slice(0, 3);

  const breadcrumbs = [
    { name: 'Projects', path: '/projects' },
    { name: project.name, path: `/projects/${project.slug}` }
  ];

  return (
    <>
      <Navbar />
      <PropertyListingJsonLd project={project} />
      
      <main className="flex-1 bg-warm dark:bg-navy-dark text-text-primary">
        
        {/* Full-width Hero image banner */}
        <section className="relative h-[40vh] md:h-[55vh] bg-navy-dark">
          <Image
            src={project.coverImage}
            alt={project.name}
            fill
            priority
            className="object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-dark via-navy-dark/40 to-transparent" />
          
          <div className="absolute bottom-8 left-0 right-0 z-10">
            <div className="max-w-[1360px] mx-auto px-6 flex flex-col gap-3">
              <div className="flex flex-wrap gap-2">
                <Badge variant="gold" className="bg-navy/85 border border-gold/40">
                  {project.developer} Group
                </Badge>
                <Badge variant="navy" className="bg-gold text-navy font-bold">
                  {project.type === 'residential' ? 'Residential Flat' : 'Commercial Unit'}
                </Badge>
                {project.rera !== 'N/A' && (
                  <Badge variant="outline" className="text-white border-white/30 bg-black/30 backdrop-blur-xs font-semibold text-[10px]">
                    RERA: {project.rera}
                  </Badge>
                )}
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold text-white leading-tight">
                {project.name}
              </h1>
              <span className="font-body text-xs sm:text-sm text-white/90 flex items-center gap-1">
                <MapPin className="w-4 h-4 text-gold shrink-0" />
                {project.location}, {project.city}
              </span>
            </div>
          </div>
        </section>

        {/* Content detail layout split */}
        <section className="max-w-[1360px] mx-auto px-6 py-12">
          
          {/* Breadcrumb row */}
          <BreadcrumbNav items={breadcrumbs} />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-6">
            
            {/* Left Column: Details, description, features */}
            <div className="lg:col-span-8 flex flex-col gap-8">
              
              {/* Gallery Lighbox */}
              <div className="flex flex-col gap-3">
                <h3 className="text-xs font-accent font-bold uppercase tracking-wider text-text-muted">
                  Property Gallery / Visuals
                </h3>
                <ProjectGallery images={project.gallery} />
              </div>

              {/* Price list and key details card */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 bg-white dark:bg-navy-card rounded-[12px] border border-border-default/60 dark:border-border-default/10 shadow-sm">
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] uppercase font-accent font-bold tracking-wider text-text-muted">Starting Price</span>
                  <span className="font-display font-bold text-lg text-gold leading-none">{project.price.label}</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] uppercase font-accent font-bold tracking-wider text-text-muted">Possession</span>
                  <span className="font-body text-sm font-semibold text-navy dark:text-warm flex items-center gap-1 mt-0.5 leading-none">
                    <Calendar className="w-4 h-4 text-gold shrink-0" />
                    {project.possession}
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] uppercase font-accent font-bold tracking-wider text-text-muted">Developer</span>
                  <span className="font-body text-sm font-semibold text-navy dark:text-warm flex items-center gap-1 mt-0.5 leading-none">
                    <Landmark className="w-4 h-4 text-gold shrink-0" />
                    {project.developer} Group
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] uppercase font-accent font-bold tracking-wider text-text-muted">RERA Registration</span>
                  <span className="font-body text-xs font-bold text-navy dark:text-warm flex items-center gap-1 mt-0.5 leading-none truncate" title={project.rera}>
                    <ShieldAlert className="w-4 h-4 text-gold shrink-0" />
                    {project.rera}
                  </span>
                </div>
              </div>

              {/* Description */}
              <div className="flex flex-col gap-3">
                <h3 className="text-xs font-accent font-bold uppercase tracking-wider text-text-muted border-b border-border-default/30 dark:border-border-default/10 pb-2">
                  Project Overview
                </h3>
                <p className="font-body text-sm md:text-base text-text-secondary dark:text-text-secondary leading-relaxed whitespace-pre-line">
                  {project.description}
                </p>
              </div>

              {/* Highlights Checklist */}
              <div className="flex flex-col gap-4">
                <h3 className="text-xs font-accent font-bold uppercase tracking-wider text-text-muted border-b border-border-default/30 dark:border-border-default/10 pb-2">
                  Project Highlights / Key Features
                </h3>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {project.highlights.map((h, i) => (
                    <li key={i} className="flex gap-2.5 items-start text-xs sm:text-sm text-text-secondary dark:text-text-secondary">
                      <span className="w-5 h-5 rounded-full bg-gold/10 flex items-center justify-center text-gold shrink-0 mt-0.5 border border-gold/25">
                        <CheckSquare className="w-3.5 h-3.5 stroke-[2.5]" />
                      </span>
                      {h}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Amenities Grid */}
              <div className="flex flex-col gap-4">
                <h3 className="text-xs font-accent font-bold uppercase tracking-wider text-text-muted border-b border-border-default/30 dark:border-border-default/10 pb-2">
                  Modern Amenities & Facilities
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {project.amenities.map((a, i) => (
                    <div
                      key={i}
                      className="p-3 bg-white dark:bg-navy-card border border-border-default/60 dark:border-border-default/10 rounded-[6px] text-xs font-semibold text-text-secondary dark:text-text-secondary flex gap-2.5 items-center shadow-xs"
                    >
                      <span className="w-2 h-2 rounded-full bg-gold shrink-0" />
                      {a}
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Right Column: Sticky Sidebar form card */}
            <div className="lg:col-span-4">
              <div className="sticky top-24 bg-white dark:bg-navy-card p-6 md:p-8 rounded-[12px] border border-border-default/60 dark:border-border-default/10 shadow-xl">
                <h3 className="font-display font-bold text-xl text-navy dark:text-warm mb-1 leading-snug">
                  Get Exclusive Pricing
                </h3>
                <p className="font-body text-xs text-text-muted mb-6 leading-relaxed">
                  Request brochure files, layout maps, and site visit schedules for <strong className="text-navy dark:text-warm">{project.name}</strong>.
                </p>
                <InquiryForm source="project-detail" projectSlug={project.slug} />
              </div>
            </div>

          </div>
        </section>

        {/* Related Projects section */}
        {relatedProjects.length > 0 && (
          <section className="py-20 bg-parchment/20 dark:bg-navy/30 border-t border-border-default/45 dark:border-border-default/10">
            <div className="max-w-[1360px] mx-auto px-6">
              
              <div className="flex items-center justify-between mb-10">
                <h3 className="font-display font-bold text-2xl text-navy dark:text-warm">
                  Similar Premium Options
                </h3>
                <Link href="/projects" className="font-accent font-bold text-xs uppercase tracking-wider text-gold hover:underline">
                  All Listings
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {relatedProjects.map((p) => (
                  <ProjectCard key={p.id} project={p} />
                ))}
              </div>

            </div>
          </section>
        )}

      </main>
      <Footer />
    </>
  );
}
