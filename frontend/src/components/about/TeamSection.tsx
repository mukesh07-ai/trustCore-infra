"use client";

import React from 'react';
import { motion, Variants } from 'framer-motion';
import { Shield, Award, Users, PhoneCall, CheckCircle } from 'lucide-react';
import { SectionHeading } from '../ui/SectionHeading';
import { Button } from '../ui/Button';

export const TeamSection: React.FC = () => {
  const board = [
    {
      name: 'Mr. Arun Sharma',
      role: 'Managing Director & Founder',
      bio: 'Leading developer relations and corporate strategy for Gaur, Bhutani, and M3M partnerships. Decades of transactional advisory experience.',
      icon: Shield,
    },
    {
      name: 'Mr. Vivek Bajaj',
      role: 'Director of Commercial Operations',
      bio: 'Driving high-yield office acquisitions and retail leasing structures across major IT parks and commercial zones in Noida.',
      icon: Award,
    },
    {
      name: 'Mr. Rajeev Singhal',
      role: 'Director of Residential Acquisition',
      bio: 'Vetting township layouts, apartment structures, and ensuring 100% legal verification and UPRERA compliance for buyers.',
      icon: CheckCircle,
    },
  ];

  const associates = [
    {
      name: 'Mrs. Preeti Jerath',
      role: 'Assistant Director',
      bio: 'Overseeing corporate client communications, property documentation coordination, and client portfolio management.',
      icon: Users,
    },
    {
      name: 'Mrs. Aditi Singhal',
      role: 'Associate Lead',
      bio: 'Specializing in primary customer consultations, customized property matching, and coordinating site inspection tours.',
      icon: Users,
    },
  ];

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <section className="py-20 bg-warm/40 dark:bg-navy/35 border-y border-border-default/45 dark:border-border-default/10">
      <div className="max-w-[1360px] mx-auto px-6">
        
        {/* Section Heading */}
        <SectionHeading
          title="Meet Our Leadership & Advisory"
          subtitle="Experienced Professionals Guiding Your Investments"
          align="center"
        />

        {/* Directors Block */}
        <div className="mb-16">
          <h3 className="font-accent font-bold text-xs uppercase tracking-[0.2em] text-gold mb-8 text-center">
            Board of Directors
          </h3>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {board.map((member, i) => {
              const Icon = member.icon;
              return (
                <motion.div
                  key={i}
                  variants={cardVariants}
                  whileHover={{ y: -6, transition: { duration: 0.2 } }}
                  className="bg-white dark:bg-navy-card p-8 rounded-[12px] border border-border-default/60 dark:border-border-default/10 shadow-sm hover:shadow-xl transition-shadow flex flex-col h-full relative group overflow-hidden"
                >
                  <div className="absolute top-0 left-0 w-1 h-full bg-gold opacity-0 group-hover:opacity-100 transition-opacity" />
                  
                  {/* Avatar Icon placeholder representation */}
                  <div className="w-12 h-12 rounded-[6px] bg-gold/10 flex items-center justify-center text-gold mb-6 shrink-0">
                    <Icon className="w-6 h-6" />
                  </div>
                  
                  <h4 className="font-display font-extrabold text-lg text-navy dark:text-warm mb-1 leading-snug">
                    {member.name}
                  </h4>
                  <span className="text-xs font-accent font-bold uppercase text-gold/80 tracking-wider mb-4 block">
                    {member.role}
                  </span>
                  <p className="font-body text-xs sm:text-sm text-text-secondary dark:text-text-secondary leading-relaxed">
                    {member.bio}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* Associates Block */}
        <div className="mb-16">
          <h3 className="font-accent font-bold text-xs uppercase tracking-[0.2em] text-gold mb-8 text-center">
            Executive Associates
          </h3>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto"
          >
            {associates.map((member, i) => {
              const Icon = member.icon;
              return (
                <motion.div
                  key={i}
                  variants={cardVariants}
                  whileHover={{ y: -6, transition: { duration: 0.2 } }}
                  className="bg-white dark:bg-navy-card p-8 rounded-[12px] border border-border-default/60 dark:border-border-default/10 shadow-sm hover:shadow-xl transition-shadow flex flex-col h-full relative group overflow-hidden"
                >
                  <div className="absolute top-0 left-0 w-1 h-full bg-gold opacity-0 group-hover:opacity-100 transition-opacity" />
                  
                  <div className="w-12 h-12 rounded-[6px] bg-gold/10 flex items-center justify-center text-gold mb-6 shrink-0">
                    <Icon className="w-6 h-6" />
                  </div>
                  
                  <h4 className="font-display font-extrabold text-lg text-navy dark:text-warm mb-1 leading-snug">
                    {member.name}
                  </h4>
                  <span className="text-xs font-accent font-bold uppercase text-gold/80 tracking-wider mb-4 block">
                    {member.role}
                  </span>
                  <p className="font-body text-xs sm:text-sm text-text-secondary dark:text-text-secondary leading-relaxed">
                    {member.bio}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* Call Associates Helpline Card Banner */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative max-w-4xl mx-auto bg-gradient-to-r from-navy to-navy-dark text-white p-8 rounded-[16px] border border-gold/30 shadow-2xl overflow-hidden text-center flex flex-col items-center gap-6"
        >
          {/* Glassmorphic backdrop filter element */}
          <div className="absolute inset-0 bg-gold/5 pointer-events-none" />
          
          <h4 className="font-display font-extrabold text-xl sm:text-2xl text-white tracking-wide">
            Need Direct Broker Assistance?
          </h4>
          <p className="font-body text-sm text-white/80 max-w-xl leading-relaxed">
            Connect directly with our corporate office advisors and executive associates for zero brokerage bookings, project blueprints, or customized site visits.
          </p>
          
          <a href="tel:+917788800049" className="inline-block group select-none">
            <Button
              variant="primary"
              size="lg"
              className="font-bold flex items-center gap-3 hover:shadow-xl hover:shadow-gold/25 cursor-pointer"
            >
              <PhoneCall className="w-5 h-5 animate-bounce" />
              Call Team Associate: +91 77888 00049
            </Button>
          </a>
        </motion.div>

      </div>
    </section>
  );
};
