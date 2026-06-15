import React from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { InquiryForm } from '@/components/ui/InquiryForm';
import { Mail, MapPin, PhoneCall, Clock } from 'lucide-react';
import { LocalBusinessJsonLd } from '@/components/seo/JsonLd';

export const metadata = {
  title: 'Contact Us | TrustCore Infra Noida Sector 18',
  description: 'Get in touch with TrustCore Infra in Noida Sector 18. Submit an inquiry for flats, shops, or office spaces, or call us directly at +91 77888 00049.',
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <LocalBusinessJsonLd />
      <main className="flex-1 bg-warm dark:bg-navy-dark text-text-primary">
        
        {/* Banner */}
        <section className="bg-navy text-white py-20 text-center relative overflow-hidden border-b border-gold/10">
          <div className="absolute inset-0 bg-hero-gradient opacity-90 z-0" />
          <div className="relative z-10 max-w-[1360px] mx-auto px-6">
            <span className="text-xs font-accent font-bold uppercase tracking-[0.2em] text-gold mb-3 block">
              Contact Center
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold mb-4">
              Get in Touch with TrustCore Infra
            </h1>
            <p className="font-body text-xs sm:text-sm md:text-base text-white/80 max-w-xl mx-auto leading-relaxed">
              We are here to assist you with direct property allocations, site visits, and registry counseling.
            </p>
          </div>
        </section>

        {/* 2 Column Details */}
        <section className="py-20 max-w-[1360px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Left Column: Form Card */}
          <div className="lg:col-span-7 bg-white dark:bg-navy-card p-8 rounded-[12px] border border-border-default/60 dark:border-border-default/10 shadow-lg">
            <h2 className="font-display font-bold text-2xl text-navy dark:text-warm mb-2 leading-none">
              Send an Inquiry Message
            </h2>
            <p className="font-body text-xs text-text-muted mb-8 leading-relaxed">
              Fill out the details below. Our licensed property broker will call you back within 2 hours to answer your queries.
            </p>
            <InquiryForm source="contact" />
          </div>

          {/* Right Column: Address and Map info */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            
            {/* Contact Info blocks */}
            <div className="flex flex-col gap-6 bg-white dark:bg-navy-card p-8 rounded-[12px] border border-border-default/60 dark:border-border-default/10 shadow-md">
              <h3 className="font-display font-bold text-xl text-navy dark:text-warm mb-2 leading-none border-b border-border-default/30 dark:border-border-default/10 pb-4">
                Office Information
              </h3>

              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-[4px] bg-gold/10 flex items-center justify-center text-gold shrink-0">
                  <PhoneCall className="w-5 h-5" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase font-accent font-bold tracking-wider text-text-muted">Phone Number</span>
                  <a href="tel:+917788800049" className="font-body text-base font-bold text-navy dark:text-warm hover:text-gold transition-colors mt-0.5">
                    +91 77888 00049
                  </a>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-[4px] bg-gold/10 flex items-center justify-center text-gold shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase font-accent font-bold tracking-wider text-text-muted">Email Support</span>
                  <a href="mailto:trustcoreinfra@gmail.com" className="font-body text-base font-bold text-navy dark:text-warm hover:text-gold transition-colors mt-0.5 break-all">
                    trustcoreinfra@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-[4px] bg-gold/10 flex items-center justify-center text-gold shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase font-accent font-bold tracking-wider text-text-muted">Head Office Address</span>
                  <span className="font-body text-sm font-semibold text-navy dark:text-warm mt-0.5 leading-relaxed">
                    Sector 18, Noida, Uttar Pradesh, 201301, India
                  </span>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-[4px] bg-gold/10 flex items-center justify-center text-gold shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase font-accent font-bold tracking-wider text-text-muted">Office Timings</span>
                  <span className="font-body text-sm font-semibold text-navy dark:text-warm mt-0.5">
                    Mon – Sat: 10:00 AM – 7:00 PM (Sunday Closed)
                  </span>
                </div>
              </div>
            </div>

            {/* Embedded Google Maps Frame */}
            <div className="h-[280px] w-full rounded-[12px] overflow-hidden border border-border-default dark:border-border-default/30 shadow-md">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3503.774431526487!2d77.3219!3d28.5706!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce5be00000001%3A0x8fc4b455b57f0eb9!2sSector%2018%20Noida%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="TrustCore Infra Contact Location map Noida Sector 18"
              />
            </div>

          </div>

        </section>

      </main>
      <Footer />
    </>
  );
}
