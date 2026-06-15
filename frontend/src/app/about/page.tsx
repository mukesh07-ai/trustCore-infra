import React from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { TeamSection } from '@/components/about/TeamSection';
import { Shield, Sparkles, Trophy, Users } from 'lucide-react';

export const metadata = {
  title: 'About Us | Real Estate Consultant in Noida Sector 18',
  description: 'Learn about TrustCore Infra, Noida\'s premier real estate consultant with over 10 years of experience representing Gaur, Bhutani, Nirala, and M3M properties.',
};

export default function AboutPage() {
  const milestones = [
    { year: '2015', title: 'The Genesis', desc: 'TrustCore Infra was founded in Noida Sector 18 as a niche consultancy with 3 agents.' },
    { year: '2018', title: 'Exclusive Partnerships', desc: 'Authorized as official first-tier channel partner for Gaur Group and Bhutani Infra.' },
    { year: '2021', title: 'Scaling Corridors', desc: 'Expanded services across Noida Extension and Yamuna Expressway, crossing 300+ transactions.' },
    { year: '2025', title: 'Monorepo Modernization', desc: 'Serving 500+ happy clients with digital consultancy and transparent legal verification.' }
  ];

  const values = [
    { icon: Shield, title: 'Absolute Protection', desc: 'We verify property deeds and UPRERA listings before they enter our portfolio.' },
    { icon: Trophy, title: 'Authorized Best Deals', desc: 'Our channel partner rank guarantees the lowest booking rate for our clients.' },
    { icon: Users, title: 'Client First Advisory', desc: 'No pushy sales. We provide deep statistics and footfall analytics to guide you.' },
    { icon: Sparkles, title: 'End-to-End Assistance', desc: 'From site visits to home loans, bank submissions and CRM coordination.' }
  ];

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-warm dark:bg-navy-dark text-text-primary">
        
        {/* Hero Banner header */}
        <section className="bg-navy text-white py-20 text-center relative overflow-hidden border-b border-gold/10">
          <div className="absolute inset-0 bg-hero-gradient opacity-90 z-0" />
          <div className="relative z-10 max-w-[1360px] mx-auto px-6">
            <span className="text-xs font-accent font-bold uppercase tracking-[0.2em] text-gold mb-3 block">
              Our Legacy
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold mb-4">
              Authorized Realty Consultant in Noida
            </h1>
            <p className="font-body text-xs sm:text-sm md:text-base text-white/80 max-w-xl mx-auto leading-relaxed">
              Serving property buyers in Noida Sector 18 and NCR for over a decade with absolute legal transparency.
            </p>
          </div>
        </section>

        {/* Story details */}
        <section className="py-20 max-w-[1360px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <SectionHeading title="A Decade of Trust and Delivery" subtitle="Who We Are" />
            <div className="font-body text-sm md:text-base text-text-secondary dark:text-text-secondary leading-relaxed flex flex-col gap-4">
              <p>
                TrustCore Infra was built on a single, powerful conviction: real estate transactions should be transparent, straightforward, and secure. In a market where buyers frequently struggle with timing delays and opaque pricing, we serve as a reliable advisor.
              </p>
              <p>
                We do not just list properties; we verify them. As authorized channel partners for premium developers including Gaur Group, Bhutani, Nirala World, and M3M India, we represent premium flats, retail storefronts, and office locations directly.
              </p>
              <p>
                Located in the commercial heart of Noida Sector 18, Uttar Pradesh, our team of dedicated property advisors helps you navigate transactions with complete peace of mind.
              </p>
            </div>
          </div>
          <div className="bg-white dark:bg-navy-card p-8 rounded-[12px] border border-border-default/60 dark:border-border-default/10 shadow-lg">
            <h3 className="font-display font-bold text-xl text-navy dark:text-warm mb-6">Our Core Values</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {values.map((v, i) => {
                const Icon = v.icon;
                return (
                  <div key={i} className="flex flex-col gap-2">
                    <div className="w-10 h-10 rounded-[4px] bg-gold/10 flex items-center justify-center text-gold">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h4 className="font-display font-semibold text-base text-navy dark:text-warm mt-2 leading-none">{v.title}</h4>
                    <p className="font-body text-xs text-text-muted leading-relaxed">{v.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Timeline block */}
        <section className="py-20 bg-parchment/30 dark:bg-navy/35 border-y border-border-default/45 dark:border-border-default/10">
          <div className="max-w-[1360px] mx-auto px-6">
            <SectionHeading title="Milestones Along the Way" subtitle="Our Timeline" align="center" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {milestones.map((m, i) => (
                <div key={i} className="bg-white dark:bg-navy-card p-6 rounded-[8px] border border-border-default/60 dark:border-border-default/10 shadow-sm relative">
                  <span className="font-display font-extrabold text-3xl text-gold/30 block mb-2">{m.year}</span>
                  <h4 className="font-display font-bold text-base text-navy dark:text-warm mb-2">{m.title}</h4>
                  <p className="font-body text-xs text-text-secondary dark:text-text-secondary leading-relaxed">{m.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Leadership & Advisory Team Section */}
        <TeamSection />

        {/* Office locator section */}
        <section className="py-20 max-w-[1360px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 flex flex-col gap-4">
            <SectionHeading title="Visit Our Head Office" subtitle="Office Location" />
            <p className="font-body text-sm text-text-secondary dark:text-text-secondary leading-relaxed">
              Located in the premium commercial hub of Noida Sector 18, our office welcomes you for personalized real estate discussions. Stop by to review blueprints, pricing charts, and layout options.
            </p>
            <div className="flex flex-col gap-2 mt-4 text-xs md:text-sm text-text-secondary dark:text-text-secondary">
              <p><strong>Address:</strong> Noida Sector 18, Uttar Pradesh, India</p>
              <p><strong>Hours:</strong> Monday – Saturday: 10:00 AM – 7:00 PM</p>
              <p><strong>Phone:</strong> +91 77888 00049</p>
            </div>
          </div>
          <div className="lg:col-span-7 h-[350px] w-full rounded-[12px] overflow-hidden border border-border-default dark:border-border-default/30 shadow-md">
            {/* Google maps frame */}
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3503.774431526487!2d77.3219!3d28.5706!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce5be00000001%3A0x8fc4b455b57f0eb9!2sSector%2018%20Noida%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="TrustCore Infra Head Office Location Noida Sector 18"
            />
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
