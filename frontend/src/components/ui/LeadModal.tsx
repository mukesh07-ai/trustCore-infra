"use client";

import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { InquiryForm } from './InquiryForm';

interface LeadModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  source: 'homepage' | 'project-detail' | 'contact' | 'modal' | 'blog';
  projectSlug?: string;
}

export const LeadModal: React.FC<LeadModalProps> = ({
  isOpen,
  onClose,
  title = "Inquire About Premium Properties",
  source,
  projectSlug
}) => {
  // Listen for Escape key to close
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleEscape);
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        onClick={onClose}
        className="absolute inset-0 bg-navy/60 dark:bg-navy-dark/80 backdrop-blur-sm transition-opacity duration-300"
      />
      
      {/* Content Box */}
      <div className="relative w-full max-w-md bg-white dark:bg-navy-card rounded-[12px] border border-border-default dark:border-border-default/50 shadow-2xl overflow-hidden z-10 max-h-[90vh] flex flex-col animate-fade-up">
        {/* Header bar */}
        <div className="flex justify-between items-center px-6 py-4 border-b border-border-default dark:border-border-default/30 bg-parchment/30 dark:bg-navy/30">
          <h3 className="font-display font-bold text-lg text-navy dark:text-warm pr-4 leading-snug">
            {title}
          </h3>
          <button 
            onClick={onClose}
            aria-label="Close dialog"
            className="p-1 rounded-[6px] hover:bg-parchment dark:hover:bg-navy-surface text-text-muted hover:text-navy dark:hover:text-warm transition-colors duration-200 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form area */}
        <div className="p-6 overflow-y-auto flex-1">
          <InquiryForm 
            source={source} 
            projectSlug={projectSlug} 
            onSuccess={onClose}
          />
        </div>
      </div>
    </div>
  );
};
