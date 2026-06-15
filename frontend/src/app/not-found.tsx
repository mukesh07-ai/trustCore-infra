import React from 'react';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="flex-1 flex flex-col justify-center items-center py-24 px-6 text-center bg-warm dark:bg-navy-dark border-b border-border-default/30 dark:border-border-default/10">
        
        {/* Typographical representation of 404 error */}
        <h1 className="text-8xl sm:text-9xl font-display font-extrabold text-gold tracking-widest mb-4">
          404
        </h1>
        
        <h2 className="text-2xl sm:text-3xl font-display font-bold text-navy dark:text-warm mb-4 leading-snug">
          Page Not Found
        </h2>
        
        <p className="font-body text-xs sm:text-sm text-text-secondary dark:text-text-secondary max-w-md leading-relaxed mb-8">
          The property page or article you are looking for has been moved, renamed, or is temporarily unavailable. Let us help you find the right property.
        </p>

        {/* Action CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link href="/" className="w-full sm:w-auto">
            <Button variant="primary" className="w-full sm:w-auto font-semibold">
              Return to Homepage
            </Button>
          </Link>
          <Link href="/projects" className="w-full sm:w-auto">
            <Button variant="outline" className="w-full sm:w-auto font-semibold">
              Explore All Properties
            </Button>
          </Link>
        </div>

      </main>
      <Footer />
    </>
  );
}
