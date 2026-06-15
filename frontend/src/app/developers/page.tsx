import React from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { mockDevelopers } from '@/lib/developers';
import { Button } from '@/components/ui/Button';
import { ArrowRight, Trophy, Building } from 'lucide-react';

export const metadata = {
  title: 'Top Developers Noida | Gaur, Bhutani, Nirala, M3M',
  description: 'Explore Noida\'s leading developer projects represented by TrustCore Infra. Learn about Gaur Group, Bhutani Infra, Nirala World, and M3M India.',
};

export default function DevelopersPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-warm dark:bg-navy-dark text-text-primary">
        
        {/* Banner Section */}
        <section className="bg-navy text-white py-20 text-center relative overflow-hidden border-b border-gold/10">
          <div className="absolute inset-0 bg-hero-gradient opacity-90 z-0" />
          <div className="relative z-10 max-w-[1360px] mx-auto px-6">
            <span className="text-xs font-accent font-bold uppercase tracking-[0.2em] text-gold mb-3 block">
              Our Portfolios
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold mb-4">
              Premium Developers Noida
            </h1>
            <p className="font-body text-xs sm:text-sm md:text-base text-white/80 max-w-xl mx-auto leading-relaxed">
              We represent Noida\'s most authorized developer brands with direct developer pricing and zero brokerage.
            </p>
          </div>
        </section>

        {/* Developers Profiles List */}
        <section className="py-20 max-w-[1360px] mx-auto px-6 flex flex-col gap-16">
          {mockDevelopers.map((dev, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <div
                key={dev.id}
                className={`flex flex-col lg:flex-row items-center gap-12 border-b border-border-default/45 dark:border-border-default/10 pb-16 last:border-b-0 last:pb-0 ${
                  isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'
                }`}
              >
                {/* Visual Block represent logo */}
                <div className="w-full lg:w-2/5 aspect-[16/10] bg-white dark:bg-navy-card rounded-[12px] border border-border-default/60 dark:border-border-default/10 shadow-md flex flex-col items-center justify-center p-8 text-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-gold/5 to-transparent pointer-events-none" />
                  
                  {/* Logo monogram */}
                  <div className="w-20 h-20 rounded-[8px] bg-navy/5 dark:bg-white/5 border border-gold/20 flex items-center justify-center mb-6">
                    <span className="font-accent font-extrabold text-2xl tracking-wider text-gold">
                      {dev.logoText}
                    </span>
                  </div>
                  
                  <h3 className="font-display font-bold text-2xl text-navy dark:text-warm mb-1 leading-snug">
                    {dev.fullName}
                  </h3>
                  
                  <span className="text-xs font-accent font-bold text-text-muted mt-1 uppercase tracking-wider">
                    Established In {dev.established}
                  </span>
                </div>

                {/* Content description */}
                <div className="w-full lg:w-3/5 flex flex-col gap-5">
                  <div className="flex gap-2.5 items-center">
                    <div className="inline-flex gap-1 items-center text-xs font-accent font-bold uppercase tracking-wider text-gold px-2.5 py-1 rounded-full bg-gold/10">
                      <Trophy className="w-3.5 h-3.5" />
                      Leader Partner
                    </div>
                    <div className="inline-flex gap-1 items-center text-xs font-accent font-bold uppercase tracking-wider text-text-secondary dark:text-text-secondary px-2.5 py-1 rounded-full bg-navy/5 dark:bg-white/5">
                      <Building className="w-3.5 h-3.5" />
                      {dev.projectsCount}+ Projects
                    </div>
                  </div>

                  <h2 className="font-display font-bold text-2xl sm:text-3xl text-navy dark:text-warm">
                    {dev.tagline}
                  </h2>

                  <p className="font-body text-sm md:text-base text-text-secondary dark:text-text-secondary leading-relaxed">
                    {dev.description}
                  </p>

                  <div className="pt-4 flex gap-4">
                    <Link href={`/projects?developer=${dev.name.toLowerCase()}`}>
                      <Button variant="primary" className="font-semibold flex items-center gap-1">
                        View Developer Projects
                        <ArrowRight className="w-4 h-4" />
                      </Button>
                    </Link>
                    <Link href="/contact">
                      <Button variant="outline" className="font-semibold">
                        Inquire Direct Deals
                      </Button>
                    </Link>
                  </div>
                </div>

              </div>
            );
          })}
        </section>

      </main>
      <Footer />
    </>
  );
}
