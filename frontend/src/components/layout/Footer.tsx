import React from 'react';
import Link from 'next/link';
import { Mail, MapPin, Phone } from 'lucide-react';

const Facebook: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const Instagram: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const Linkedin: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const Youtube: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17z" />
    <polygon points="10 15 15 12 10 9" />
  </svg>
);

export const Footer: React.FC = () => {
  return (
    <footer className="bg-navy-dark text-text-inverse pt-16 pb-8 border-t border-border-default/10">
      <div className="max-w-[1360px] mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        
        {/* Column 1: Identity & Socials */}
        <div className="flex flex-col gap-6">
          <Link href="/" className="flex items-center gap-2">
            <svg className="w-7 h-7 text-gold" viewBox="0 0 100 100" fill="currentColor">
              <polygon points="50,5 95,25 95,75 50,95 5,75 5,25" fill="none" stroke="currentColor" strokeWidth="6" />
              <path d="M35,40 H65 M50,40 V70" stroke="currentColor" strokeWidth="8" strokeLinecap="round" />
            </svg>
            <span className="font-accent font-bold text-lg tracking-[0.08em] text-white">
              TRUST<span className="text-gold">CORE</span>
            </span>
          </Link>
          <p className="font-body text-sm text-text-secondary dark:text-text-secondary leading-relaxed max-w-xs">
            Your trusted real estate partner in Noida Sector 18. Representing premium residential flats and commercial properties with zero brokerage on select launches.
          </p>
          <div className="flex gap-4">
            <a href="https://www.facebook.com/trustcoreinfra" target="_blank" rel="noopener noreferrer" aria-label="Follow TrustCore on Facebook" className="p-2 rounded-[4px] bg-navy-surface hover:bg-gold hover:text-navy text-text-muted transition-colors cursor-pointer">
              <Facebook className="w-4 h-4" />
            </a>
            <a href="https://www.instagram.com/trustcoreinfra" target="_blank" rel="noopener noreferrer" aria-label="Follow TrustCore on Instagram" className="p-2 rounded-[4px] bg-navy-surface hover:bg-gold hover:text-navy text-text-muted transition-colors cursor-pointer">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="https://www.linkedin.com/company/trustcoreinfra" target="_blank" rel="noopener noreferrer" aria-label="Follow TrustCore on Linkedin" className="p-2 rounded-[4px] bg-navy-surface hover:bg-gold hover:text-navy text-text-muted transition-colors cursor-pointer">
              <Linkedin className="w-4 h-4" />
            </a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label="Follow TrustCore on YouTube" className="p-2 rounded-[4px] bg-navy-surface hover:bg-gold hover:text-navy text-text-muted transition-colors cursor-pointer">
              <Youtube className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div>
          <h4 className="font-accent font-bold text-xs uppercase tracking-wider text-gold mb-6 border-b border-border-default/10 pb-2">
            Quick Links
          </h4>
          <ul className="flex flex-col gap-3">
            {['Home', 'Developers', 'About', 'Blog', 'Contact'].map((link) => (
              <li key={link}>
                <Link
                  href={link === 'Home' ? '/' : `/${link.toLowerCase()}`}
                  className="font-body text-sm text-text-secondary dark:text-text-secondary hover:text-gold transition-colors"
                >
                  {link}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Properties Services */}
        <div>
          <h4 className="font-accent font-bold text-xs uppercase tracking-wider text-gold mb-6 border-b border-border-default/10 pb-2">
            Developers
          </h4>
          <ul className="flex flex-col gap-3">
            <li>
              <Link href="/projects?developer=gaur" className="font-body text-sm text-text-secondary dark:text-text-secondary hover:text-gold transition-colors">
                Gaur Group Township
              </Link>
            </li>
            <li>
              <Link href="/projects?developer=bhutani" className="font-body text-sm text-text-secondary dark:text-text-secondary hover:text-gold transition-colors">
                Bhutani Commercial
              </Link>
            </li>
            <li>
              <Link href="/projects?developer=nirala" className="font-body text-sm text-text-secondary dark:text-text-secondary hover:text-gold transition-colors">
                Nirala World Residential
              </Link>
            </li>
            <li>
              <Link href="/projects?developer=m3m" className="font-body text-sm text-text-secondary dark:text-text-secondary hover:text-gold transition-colors">
                M3M Luxury Sky Villas
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 4: Contact Details */}
        <div className="flex flex-col gap-5 text-text-secondary dark:text-text-secondary">
          <h4 className="font-accent font-bold text-xs uppercase tracking-wider text-gold mb-1 border-b border-border-default/10 pb-2">
            Get in Touch
          </h4>
          <div className="flex gap-3 items-start">
            <Phone className="w-5 h-5 text-gold shrink-0 mt-0.5" />
            <div className="flex flex-col">
              <a href="tel:+917788800049" className="font-body text-sm hover:text-gold text-white font-medium">
                +91 77888 00049
              </a>
              <span className="text-xs text-text-muted">Mon–Sat 10AM–7PM</span>
            </div>
          </div>
          <div className="flex gap-3 items-start">
            <Mail className="w-5 h-5 text-gold shrink-0 mt-0.5" />
            <a href="mailto:trustcoreinfra@gmail.com" className="font-body text-sm hover:text-gold text-white break-all">
              trustcoreinfra@gmail.com
            </a>
          </div>
          <div className="flex gap-3 items-start">
            <MapPin className="w-5 h-5 text-gold shrink-0 mt-0.5" />
            <span className="font-body text-sm text-white">
              Noida Sector 18, Uttar Pradesh, India
            </span>
          </div>
        </div>

      </div>

      {/* Underbar */}
      <div className="max-w-[1360px] mx-auto px-6 pt-8 border-t border-border-default/10 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="font-body text-xs text-text-muted text-center md:text-left">
          © {new Date().getFullYear()} TrustCore Infra. All Rights Reserved. RERA certified broker consult.
        </p>
        <div className="flex gap-6 text-xs text-text-muted justify-center">
          <Link href="/privacy" className="hover:text-gold transition-colors">
            Privacy Policy
          </Link>
          <Link href="/disclaimer" className="hover:text-gold transition-colors">
            Disclaimer
          </Link>
          <Link href="/sitemap.xml" className="hover:text-gold transition-colors">
            Sitemap
          </Link>
        </div>
      </div>
    </footer>
  );
};
