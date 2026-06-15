"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ChevronDown, PhoneCall, ArrowRight } from 'lucide-react';
import { useScrollPosition } from '@/hooks/useScrollPosition';
import { cn } from '@/lib/utils';
import { ThemeToggle } from './ThemeToggle';
import { Button } from '../ui/Button';
import { LeadModal } from '../ui/LeadModal';

export const Navbar: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProjectsHovered, setIsProjectsHovered] = useState(false);
  const [isCallbackOpen, setIsCallbackOpen] = useState(false);
  
  const scrollY = useScrollPosition();
  const pathname = usePathname();

  const isScrolled = scrollY > 72;

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Developers', path: '/developers' },
    { name: 'About', path: '/about' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' },
  ];

  const handleMobileLinkClick = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 w-full transition-all duration-300",
          isScrolled 
            ? "bg-white/95 dark:bg-navy-dark/95 backdrop-blur-md shadow-md border-b-2 border-gold py-3" 
            : "bg-transparent py-5"
        )}
      >
        <div className="max-w-[1360px] mx-auto px-6 flex items-center justify-between">
          
          {/* Logo segment */}
          <Link href="/" className="flex items-center gap-2.5 focus:outline-none">
            {/* Logo Crest inline SVG */}
            <svg className="w-8 h-8 text-gold" viewBox="0 0 100 100" fill="currentColor">
              <polygon points="50,5 95,25 95,75 50,95 5,75 5,25" fill="none" stroke="currentColor" strokeWidth="6" />
              <polygon points="50,15 85,30 85,70 50,85 15,70 15,30" fill="currentColor" opacity="0.15" />
              <path d="M35,40 H65 M50,40 V70" stroke="currentColor" strokeWidth="8" strokeLinecap="round" />
            </svg>
            <div className="flex flex-col">
              <span className="font-accent font-bold text-lg md:text-xl tracking-[0.08em] text-navy dark:text-warm leading-none">
                TRUST<span className="text-gold">CORE</span>
              </span>
              <span className="font-accent text-[9px] uppercase tracking-[0.25em] text-text-muted mt-0.5 leading-none">
                Infrastructure
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-8">
            <Link 
              href="/" 
              className={cn(
                "font-body text-[15px] font-medium transition-colors hover:text-gold cursor-pointer",
                pathname === '/' ? "text-gold" : "text-text-primary"
              )}
            >
              Home
            </Link>

            {/* Projects Mega-Dropdown Hover Zone */}
            <div 
              className="relative"
              onMouseEnter={() => setIsProjectsHovered(true)}
              onMouseLeave={() => setIsProjectsHovered(false)}
            >
              <button 
                className={cn(
                  "font-body text-[15px] font-medium flex items-center gap-1 transition-colors hover:text-gold cursor-pointer",
                  pathname.startsWith('/projects') ? "text-gold" : "text-text-primary"
                )}
              >
                Projects
                <ChevronDown className={cn("w-4 h-4 transition-transform duration-300", isProjectsHovered && "rotate-180")} />
              </button>

              {/* Mega-Dropdown panel */}
              <div 
                className={cn(
                  "absolute left-1/2 -translate-x-1/2 top-full pt-4 w-[500px] transition-all duration-300 origin-top",
                  isProjectsHovered 
                    ? "opacity-100 scale-100 pointer-events-auto" 
                    : "opacity-0 scale-95 pointer-events-none"
                )}
              >
                <div className="bg-white/95 dark:bg-navy-card/95 backdrop-blur-md border-t-4 border-gold rounded-[8px] shadow-2xl p-6 grid grid-cols-2 gap-8 border border-border-default/40 dark:border-border-default/10">
                  {/* Column 1: Residential */}
                  <div>
                    <h4 className="font-accent font-bold text-[11px] uppercase tracking-wider text-gold mb-3">
                      Residential
                    </h4>
                    <ul className="flex flex-col gap-2.5">
                      <li>
                        <Link href="/projects?type=residential" onClick={() => setIsProjectsHovered(false)} className="font-body text-sm text-text-secondary hover:text-gold flex items-center gap-1.5 group">
                          <span className="w-1.5 h-1.5 rounded-full bg-gold/50 group-hover:bg-gold transition-colors" />
                          2BHK & 3BHK Flats
                        </Link>
                      </li>
                      <li>
                        <Link href="/projects?type=residential" onClick={() => setIsProjectsHovered(false)} className="font-body text-sm text-text-secondary hover:text-gold flex items-center gap-1.5 group">
                          <span className="w-1.5 h-1.5 rounded-full bg-gold/50 group-hover:bg-gold transition-colors" />
                          Luxury Villas & Plots
                        </Link>
                      </li>
                    </ul>
                  </div>

                  {/* Column 2: Commercial */}
                  <div>
                    <h4 className="font-accent font-bold text-[11px] uppercase tracking-wider text-gold mb-3">
                      Commercial
                    </h4>
                    <ul className="flex flex-col gap-2.5">
                      <li>
                        <Link href="/projects?type=commercial" onClick={() => setIsProjectsHovered(false)} className="font-body text-sm text-text-secondary hover:text-gold flex items-center gap-1.5 group">
                          <span className="w-1.5 h-1.5 rounded-full bg-gold/50 group-hover:bg-gold transition-colors" />
                          Premium Retail Shops
                        </Link>
                      </li>
                      <li>
                        <Link href="/projects?type=commercial" onClick={() => setIsProjectsHovered(false)} className="font-body text-sm text-text-secondary hover:text-gold flex items-center gap-1.5 group">
                          <span className="w-1.5 h-1.5 rounded-full bg-gold/50 group-hover:bg-gold transition-colors" />
                          Corporate Office Spaces
                        </Link>
                      </li>
                    </ul>
                  </div>

                  {/* Developers Quick Filters Row */}
                  <div className="col-span-2 pt-4 border-t border-border-default/45 dark:border-border-default/10">
                    <h4 className="font-accent font-bold text-[11px] uppercase tracking-wider text-gold mb-3">
                      By Developer
                    </h4>
                    <div className="flex justify-between gap-2">
                      {['Gaur', 'Bhutani', 'Nirala', 'M3M'].map((dev) => (
                        <Link
                          key={dev}
                          href={`/projects?developer=${dev.toLowerCase()}`}
                          onClick={() => setIsProjectsHovered(false)}
                          className="px-3 py-1.5 text-xs font-accent font-bold rounded-[4px] border border-border-default hover:border-gold hover:bg-gold/10 text-text-secondary hover:text-gold transition-all"
                        >
                          {dev}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {navLinks.filter(l => l.name !== 'Home').map((link) => (
              <Link
                key={link.name}
                href={link.path}
                className={cn(
                  "font-body text-[15px] font-medium transition-colors hover:text-gold cursor-pointer",
                  pathname === link.path ? "text-gold" : "text-text-primary"
                )}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Desktop Right items */}
          <div className="hidden md:flex items-center gap-5">
            <ThemeToggle />
            <a 
              href="tel:+917788800049"
              className="flex items-center gap-2 font-body font-semibold text-sm text-navy dark:text-warm hover:text-gold transition-colors"
            >
              <PhoneCall className="w-4 h-4 text-gold" />
              +91 77888 00049
            </a>
            <Button variant="primary" size="sm" onClick={() => setIsCallbackOpen(true)}>
              Get Callback
            </Button>
          </div>

          {/* Mobile hamburger selector */}
          <div className="flex md:hidden items-center gap-3">
            <ThemeToggle />
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label={isMobileMenuOpen ? "Close main menu" : "Open main menu"}
              className="p-1 rounded-[6px] text-text-primary hover:bg-parchment dark:hover:bg-navy-surface cursor-pointer"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      <div
        className={cn(
          "fixed inset-0 z-40 bg-navy/50 backdrop-blur-sm md:hidden transition-opacity duration-300",
          isMobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
        onClick={() => setIsMobileMenuOpen(false)}
      />

      {/* Mobile Sidebar Drawer */}
      <div
        className={cn(
          "fixed top-0 right-0 bottom-0 z-50 w-4/5 max-w-[320px] bg-white dark:bg-navy-card p-6 flex flex-col shadow-2xl transition-transform duration-300 md:hidden",
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="flex justify-between items-center mb-8">
          <span className="font-accent font-bold text-base text-navy dark:text-warm">
            TRUST<span className="text-gold">CORE</span>
          </span>
          <button
            onClick={() => setIsMobileMenuOpen(false)}
            aria-label="Close menu"
            className="p-1 rounded-[6px] hover:bg-parchment dark:hover:bg-navy-surface cursor-pointer"
          >
            <X className="w-5 h-5 text-text-muted" />
          </button>
        </div>

        {/* Links */}
        <nav className="flex flex-col gap-4 mb-auto">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.path}
              onClick={handleMobileLinkClick}
              className={cn(
                "font-body text-base font-semibold py-2 border-b border-border-default/30 flex items-center justify-between group cursor-pointer",
                pathname === link.path ? "text-gold" : "text-text-primary"
              )}
            >
              {link.name}
              <ArrowRight className="w-4 h-4 text-text-muted group-hover:text-gold transition-colors" />
            </Link>
          ))}
          <div className="py-2 border-b border-border-default/30">
            <span className="font-body text-base font-semibold text-text-primary block mb-2">Properties</span>
            <div className="grid grid-cols-2 gap-2 pl-2">
              <Link href="/projects?type=residential" onClick={handleMobileLinkClick} className="text-sm text-text-secondary hover:text-gold py-1">
                Residential
              </Link>
              <Link href="/projects?type=commercial" onClick={handleMobileLinkClick} className="text-sm text-text-secondary hover:text-gold py-1">
                Commercial
              </Link>
            </div>
          </div>
        </nav>

        {/* Footer info in menu */}
        <div className="pt-6 border-t border-border-default dark:border-border-default/30 flex flex-col gap-4 mt-auto">
          <a
            href="tel:+917788800049"
            className="flex items-center justify-center gap-2.5 w-full py-3 rounded-[6px] bg-navy dark:bg-warm text-warm dark:text-navy hover:bg-gold dark:hover:bg-gold font-semibold text-sm transition-all animate-pulse-gold cursor-pointer"
          >
            <PhoneCall className="w-4 h-4" />
            Call Now: +91 77888 00049
          </a>
          <Button variant="outline" size="md" fullWidth onClick={() => { setIsMobileMenuOpen(false); setIsCallbackOpen(true); }}>
            Request Site Visit
          </Button>
        </div>
      </div>

      {/* Floating Callback modal */}
      <LeadModal
        isOpen={isCallbackOpen}
        onClose={() => setIsCallbackOpen(false)}
        title="Get Free Callback & Project Details"
        source="homepage"
      />
    </>
  );
};
