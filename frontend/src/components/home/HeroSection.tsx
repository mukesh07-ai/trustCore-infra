"use client";

"use client";

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Search, MapPin, Building, CircleDollarSign, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '../ui/Button';
import { LeadModal } from '../ui/LeadModal';

export const HeroSection: React.FC = () => {
  const router = useRouter();
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Search states
  const [location, setLocation] = useState('any');
  const [propertyType, setPropertyType] = useState('any');
  const [budget, setBudget] = useState('any');

  // Custom Dropdown state
  const [activeDropdown, setActiveDropdown] = useState<'location' | 'type' | 'budget' | null>(null);

  // Refs for click outside handler
  const formRef = useRef<HTMLFormElement>(null);

  // Typewriter effect state
  const keywords = ["Premium Residences", "Commercial High-Streets", "Luxury Townships", "High-Yield Offices"];
  const [wordIndex, setWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const currentWord = keywords[wordIndex];
    
    if (isDeleting) {
      timer = setTimeout(() => {
        setCurrentText(prev => prev.slice(0, -1));
      }, 40);
    } else {
      timer = setTimeout(() => {
        setCurrentText(prev => currentWord.slice(0, prev.length + 1));
      }, 80);
    }
    
    if (!isDeleting && currentText === currentWord) {
      timer = setTimeout(() => setIsDeleting(true), 2500);
    } else if (isDeleting && currentText === '') {
      setIsDeleting(false);
      setWordIndex(prev => (prev + 1) % keywords.length);
    }
    
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, wordIndex]);

  // Click outside listener
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (formRef.current && !formRef.current.contains(event.target as Node)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (location !== 'any') params.append('location', location);
    if (propertyType !== 'any') params.append('type', propertyType);
    if (budget !== 'any') params.append('budget', budget);
    
    router.push(`/projects?${params.toString()}`);
  };

  const locationsList = [
    { value: 'any', label: 'All Locations' },
    { value: 'Noida Sector 18', label: 'Noida Sector 18' },
    { value: 'Greater Noida West', label: 'Greater Noida West' },
    { value: 'Yamuna Expressway', label: 'Yamuna Expressway' },
    { value: 'Noida Extension', label: 'Noida Extension' },
    { value: 'Greater Noida', label: 'Greater Noida' },
  ];

  const propertyTypeList = [
    { value: 'any', label: 'All Properties' },
    { value: 'residential', label: 'Residential Flats' },
    { value: 'commercial', label: 'Commercial Shops/Offices' },
  ];

  const budgetList = [
    { value: 'any', label: 'Flexible Budget' },
    { value: '<50L', label: 'Under ₹50 Lakh' },
    { value: '50L-1Cr', label: '₹50 Lakh - ₹1 Cr' },
    { value: '1Cr-2Cr', label: '₹1 Cr - ₹2 Cr' },
    { value: '2Cr+', label: '₹2 Cr+' },
  ];

  return (
    <>
      <section className="relative min-h-[95vh] flex flex-col justify-center items-center overflow-hidden bg-navy-dark pt-20">
        
        {/* Background Image with priority */}
        <div className="absolute inset-0 z-0 select-none">
          <Image
            src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=1920&auto=format&fit=crop"
            alt="Premium luxury skyline real estate Noida"
            fill
            priority
            className="object-cover opacity-35 transition-transform duration-10000 ease-linear scale-105 hover:scale-100"
          />
          {/* Custom linear gradient matching the theme spec */}
          <div className="absolute inset-0 bg-hero-gradient" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 w-full max-w-[1360px] mx-auto px-6 text-center flex flex-col items-center">
          
          {/* Golden Badge pill */}
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gold/15 text-gold border border-gold/30 text-xs font-accent font-bold uppercase tracking-wider mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-gold animate-ping" />
            🏆 Trusted Channel Partner · Noida Sector 18
          </motion.div>

          {/* Heading Displays */}
          <motion.h1 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl font-display font-extrabold text-white max-w-4xl tracking-tight leading-[1.15] mb-6 min-h-[140px] sm:min-h-[120px] md:min-h-[150px]"
          >
            Your Trusted Partner <br />
            in <span className="text-gold-gradient inline-block min-w-[300px] border-r-2 border-gold/75 pr-1 animate-pulse">{currentText}</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="font-body text-base md:text-lg text-white/80 max-w-2xl leading-relaxed mb-8"
          >
            Find the perfect residential home or high-yield commercial space in Noida. Authorized channel partner for leading brands: Gaur, Bhutani, Nirala & M3M.
          </motion.p>

          {/* Glassmorphism custom selectors search panel */}
          <motion.form 
            ref={formRef}
            onSubmit={handleSearch}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="w-full max-w-4xl bg-black/55 dark:bg-black/70 backdrop-blur-xl p-4 rounded-[16px] border border-gold/25 shadow-2xl flex flex-col md:flex-row gap-4 mb-8"
          >
            {/* Custom Location selector */}
            <div className="flex-1 relative">
              <div 
                onClick={() => setActiveDropdown(activeDropdown === 'location' ? null : 'location')}
                className="flex items-center gap-3 bg-white/10 hover:bg-white/15 p-3 rounded-[8px] border border-white/10 transition-colors cursor-pointer select-none"
              >
                <MapPin className="w-5 h-5 text-gold shrink-0" />
                <div className="flex-1 text-left">
                  <span className="block text-[10px] uppercase font-accent font-bold tracking-wider text-white/50 leading-none mb-1">
                    Location
                  </span>
                  <span className="block text-sm font-semibold text-white truncate">
                    {locationsList.find(l => l.value === location)?.label}
                  </span>
                </div>
                <ChevronDown className={`w-4 h-4 text-white/50 transition-transform duration-300 ${activeDropdown === 'location' ? 'rotate-180 text-gold' : ''}`} />
              </div>

              <AnimatePresence>
                {activeDropdown === 'location' && (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 12 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-0 right-0 mt-2 bg-navy-card border border-gold/20 rounded-[8px] overflow-hidden shadow-2xl z-50 max-h-[260px] overflow-y-auto"
                  >
                    {locationsList.map(l => (
                      <div
                        key={l.value}
                        onClick={() => {
                          setLocation(l.value);
                          setActiveDropdown(null);
                        }}
                        className={`p-3 text-xs sm:text-sm transition-all duration-150 cursor-pointer ${
                          location === l.value 
                            ? 'bg-gold text-white font-semibold' 
                            : 'text-white/80 hover:text-white hover:bg-gold/15'
                        }`}
                      >
                        {l.label}
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Custom Property Type selector */}
            <div className="flex-1 relative">
              <div 
                onClick={() => setActiveDropdown(activeDropdown === 'type' ? null : 'type')}
                className="flex items-center gap-3 bg-white/10 hover:bg-white/15 p-3 rounded-[8px] border border-white/10 transition-colors cursor-pointer select-none"
              >
                <Building className="w-5 h-5 text-gold shrink-0" />
                <div className="flex-1 text-left">
                  <span className="block text-[10px] uppercase font-accent font-bold tracking-wider text-white/50 leading-none mb-1">
                    Property Type
                  </span>
                  <span className="block text-sm font-semibold text-white truncate">
                    {propertyTypeList.find(t => t.value === propertyType)?.label}
                  </span>
                </div>
                <ChevronDown className={`w-4 h-4 text-white/50 transition-transform duration-300 ${activeDropdown === 'type' ? 'rotate-180 text-gold' : ''}`} />
              </div>

              <AnimatePresence>
                {activeDropdown === 'type' && (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 12 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-0 right-0 mt-2 bg-navy-card border border-gold/20 rounded-[8px] overflow-hidden shadow-2xl z-50"
                  >
                    {propertyTypeList.map(t => (
                      <div
                        key={t.value}
                        onClick={() => {
                          setPropertyType(t.value);
                          setActiveDropdown(null);
                        }}
                        className={`p-3 text-xs sm:text-sm transition-all duration-150 cursor-pointer ${
                          propertyType === t.value 
                            ? 'bg-gold text-white font-semibold' 
                            : 'text-white/80 hover:text-white hover:bg-gold/15'
                        }`}
                      >
                        {t.label}
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Custom Budget selector */}
            <div className="flex-1 relative">
              <div 
                onClick={() => setActiveDropdown(activeDropdown === 'budget' ? null : 'budget')}
                className="flex items-center gap-3 bg-white/10 hover:bg-white/15 p-3 rounded-[8px] border border-white/10 transition-colors cursor-pointer select-none"
              >
                <CircleDollarSign className="w-5 h-5 text-gold shrink-0" />
                <div className="flex-1 text-left">
                  <span className="block text-[10px] uppercase font-accent font-bold tracking-wider text-white/50 leading-none mb-1">
                    Budget
                  </span>
                  <span className="block text-sm font-semibold text-white truncate">
                    {budgetList.find(b => b.value === budget)?.label}
                  </span>
                </div>
                <ChevronDown className={`w-4 h-4 text-white/50 transition-transform duration-300 ${activeDropdown === 'budget' ? 'rotate-180 text-gold' : ''}`} />
              </div>

              <AnimatePresence>
                {activeDropdown === 'budget' && (
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 12 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-0 right-0 mt-2 bg-navy-card border border-gold/20 rounded-[8px] overflow-hidden shadow-2xl z-50 max-h-[260px] overflow-y-auto"
                  >
                    {budgetList.map(b => (
                      <div
                        key={b.value}
                        onClick={() => {
                          setBudget(b.value);
                          setActiveDropdown(null);
                        }}
                        className={`p-3 text-xs sm:text-sm transition-all duration-150 cursor-pointer ${
                          budget === b.value 
                            ? 'bg-gold text-white font-semibold' 
                            : 'text-white/80 hover:text-white hover:bg-gold/15'
                        }`}
                      >
                        {b.label}
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Search Button */}
            <Button
              type="submit"
              variant="primary"
              className="py-3 px-8 text-sm font-bold flex gap-2 justify-center items-center h-full hover:scale-103 active:scale-97 cursor-pointer shrink-0"
            >
              <Search className="w-4 h-4" />
              Search
            </Button>
          </motion.form>

          {/* CTA Links */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 items-center"
          >
            <Button
              variant="primary"
              size="lg"
              onClick={() => setIsModalOpen(true)}
              className="text-sm font-bold w-full sm:w-auto hover:shadow-lg hover:shadow-gold/25"
            >
              Get Free Callback
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => router.push('/projects')}
              className="text-sm font-bold text-white border-white/30 hover:border-gold hover:bg-white/5 w-full sm:w-auto"
            >
              Browse Projects
            </Button>
          </motion.div>

        </div>

        {/* Scroll Bounce cue */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.7 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1.5 text-white/60 text-[10px] font-accent uppercase tracking-widest pointer-events-none"
        >
          <span className="block animate-bounce p-1 rounded-full border border-white/20">
            {/* Bounce arrow */}
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </span>
          Scroll
        </motion.div>

      </section>

      {/* Floating Lead form */}
      <LeadModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Get Free Property Consultation"
        source="homepage"
      />
    </>
  );
};
