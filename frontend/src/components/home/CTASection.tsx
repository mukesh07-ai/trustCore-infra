import React from 'react';
import { ShieldCheck, Mail, MapPin, PhoneCall, Check } from 'lucide-react';
import { InquiryForm } from '../ui/InquiryForm';

export const CTASection: React.FC = () => {
  const checkmarks = [
    'Zero brokerage fees on select residential launches',
    'UPRERA registered and legally vetted property options',
    'Free site visits and document advisory from certified experts',
  ];

  return (
    <section className="py-24 bg-navy-dark text-white border-t border-border-default/10 overflow-hidden relative">
      {/* Background radial highlight */}
      <div className="absolute right-0 top-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-gold/5 rounded-full filter blur-[100px] pointer-events-none" />
      
      <div className="max-w-[1360px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center relative z-10">
        
        {/* Left Column: Copywriting Details */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold/15 text-gold border border-gold/30 text-[11px] font-accent font-bold uppercase tracking-wider w-fit">
            <ShieldCheck className="w-3.5 h-3.5" />
            Vetted Consultancy
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold leading-tight">
            Ready to Find Your <br />
            <span className="text-gold-gradient">Dream Property</span> in Noida?
          </h2>

          <p className="font-body text-sm md:text-base text-white/80 leading-relaxed max-w-xl">
            Get expert guidance from Noida's most trusted real estate consultant team. Our direct builder integrations ensure you get early-stage booking discounts.
          </p>

          {/* Checkmark List */}
          <ul className="flex flex-col gap-3.5 mt-2">
            {checkmarks.map((item, idx) => (
              <li key={idx} className="flex gap-3 items-start text-xs sm:text-sm text-white/95">
                <span className="w-5 h-5 rounded-full bg-gold/10 flex items-center justify-center text-gold shrink-0 mt-0.5 border border-gold/25">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                </span>
                {item}
              </li>
            ))}
          </ul>

          {/* Quick Contact Banners */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6 pt-6 border-t border-white/10">
            <a href="tel:+917788800049" className="flex items-center gap-3 bg-white/5 p-4 rounded-[6px] border border-white/5 hover:border-gold hover:bg-white/10 transition-all cursor-pointer">
              <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold">
                <PhoneCall className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] uppercase font-accent font-bold tracking-wider text-white/50">Call Now</span>
                <span className="font-body text-sm font-semibold text-white">+91 77888 00049</span>
              </div>
            </a>
            
            <a href="mailto:trustcoreinfra@gmail.com" className="flex items-center gap-3 bg-white/5 p-4 rounded-[6px] border border-white/5 hover:border-gold hover:bg-white/10 transition-all cursor-pointer">
              <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold">
                <Mail className="w-5 h-5" />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] uppercase font-accent font-bold tracking-wider text-white/50">Email Us</span>
                <span className="font-body text-sm font-semibold text-white break-all">trustcoreinfra@gmail.com</span>
              </div>
            </a>
          </div>
        </div>

        {/* Right Column: Inquiry Form Card */}
        <div className="lg:col-span-5">
          <div className="bg-white dark:bg-navy-card p-6 md:p-8 rounded-[12px] border border-border-default/60 dark:border-border-default/15 shadow-2xl text-navy dark:text-warm">
            <h3 className="font-display font-bold text-xl mb-2 text-navy dark:text-warm leading-tight">
              Request Callback & Site Visit
            </h3>
            <p className="font-body text-xs text-text-muted mb-6">
              Fill out this form and a TrustCore property consultant will contact you within 2 hours.
            </p>
            <InquiryForm source="homepage" />
          </div>
        </div>

      </div>
    </section>
  );
};
