"use client";

import React from 'react';
import { ShieldCheck, PiggyBank, BadgeAlert, Landmark, Car, FileSpreadsheet } from 'lucide-react';
import { motion, Variants } from 'framer-motion';
import { SectionHeading } from '../ui/SectionHeading';

export const WhyChooseUs: React.FC = () => {
  const features = [
    {
      icon: ShieldCheck,
      title: 'Authorized Channel Broker',
      desc: 'Official direct channel partner for premier NCR builders (Gaur, Bhutani, Nirala, M3M).',
    },
    {
      icon: PiggyBank,
      title: 'Zero Brokerage Fee',
      desc: 'Pay ₹0 brokerage fees on all new residential bookings and first-row shop bookings.',
    },
    {
      icon: BadgeAlert,
      title: 'RERA Verified Only',
      desc: 'Strict vetting of title deeds. We represent strictly UPRERA approved properties.',
    },
    {
      icon: Landmark,
      title: 'Noida Sector 18 Experts',
      desc: 'Decade-long presence in Noida. Deep understanding of commercial footfalls and yields.',
    },
    {
      icon: Car,
      title: 'Site Visit within 24 Hours',
      desc: 'Free chauffeured site visits and property inspections at your convenience.',
    },
    {
      icon: FileSpreadsheet,
      title: 'Absolute Transparency',
      desc: 'Complete assistance with registry, stamp duty filings, and bank home loans.',
    },
  ];

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  return (
    <section className="py-16 bg-warm dark:bg-navy-dark border-b border-border-default/30 dark:border-border-default/10 overflow-hidden">
      <div className="max-w-[1360px] mx-auto px-6">
        
        {/* Title */}
        <SectionHeading
          title="Why Noida Chooses TrustCore Infra"
          subtitle="Unmatched Trust Indicators"
        />

        {/* 6 Grid Features */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={i}
                variants={itemVariants}
                className="bg-white dark:bg-navy-card rounded-[12px] p-8 border border-border-default/60 dark:border-border-default/10 shadow-sm transition-all duration-300 flex gap-5 hover:border-l-4 hover:border-l-gold hover:-translate-y-1 hover:shadow-md cursor-default"
              >
                {/* Icon Circle */}
                <div className="w-12 h-12 rounded-[6px] bg-gold/10 flex items-center justify-center text-gold shrink-0">
                  <Icon className="w-6 h-6" />
                </div>
                
                {/* Description texts */}
                <div className="flex flex-col">
                  <h3 className="font-display font-bold text-lg text-navy dark:text-warm mb-2 leading-snug">
                    {f.title}
                  </h3>
                  <p className="font-body text-xs md:text-sm text-text-secondary dark:text-text-secondary leading-relaxed">
                    {f.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
};
