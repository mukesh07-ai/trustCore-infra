"use client";

import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2, AlertTriangle, MessageSquare, PhoneCall } from 'lucide-react';
import { submitLead } from '@/lib/api';
import { LeadFormData } from '@/types/lead';
import { Button } from './Button';

// Validate Indian mobile numbers /^[6-9]\d{9}$/
const InquirySchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters long.' }),
  phone: z.string().regex(/^[6-9]\d{9}$/, { message: 'Please enter a valid 10-digit Indian mobile number.' }),
  email: z.string().email({ message: 'Invalid email address.' }).optional().or(z.literal('')),
  interestedIn: z.enum(['residential', 'commercial', 'both']),
  developer: z.enum(['Gaur', 'Bhutani', 'Nirala', 'M3M', 'any']),
  budget: z.enum(['<50L', '50L-1Cr', '1Cr-2Cr', '2Cr+', 'flexible']),
  message: z.string().optional(),
});

type FormInput = z.infer<typeof InquirySchema>;

interface InquiryFormProps {
  source: 'homepage' | 'project-detail' | 'contact' | 'modal' | 'blog';
  projectSlug?: string;
  className?: string;
  onSuccess?: () => void;
}

export const InquiryForm: React.FC<InquiryFormProps> = ({
  source,
  projectSlug,
  className,
  onSuccess
}) => {
  const [formState, setFormState] = useState<'default' | 'loading' | 'success' | 'error'>('default');
  const [errorMessage, setErrorMessage] = useState('');
  const [userName, setUserName] = useState('');

  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormInput>({
    resolver: zodResolver(InquirySchema),
    defaultValues: {
      interestedIn: 'both',
      developer: 'any',
      budget: 'flexible',
      message: '',
    }
  });

  // Capture UTM parameters from query
  const [utmParams, setUtmParams] = useState({
    utmSource: '',
    utmMedium: '',
    utmCampaign: '',
  });

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const urlParams = new URLSearchParams(window.location.search);
      setUtmParams({
        utmSource: urlParams.get('utm_source') || '',
        utmMedium: urlParams.get('utm_medium') || '',
        utmCampaign: urlParams.get('utm_campaign') || '',
      });
    }
  }, []);

  const onSubmit = async (data: FormInput) => {
    setFormState('loading');
    setUserName(data.name);
    
    const payload: LeadFormData = {
      ...data,
      email: data.email || undefined,
      source,
      projectSlug,
      ...utmParams
    };

    const res = await submitLead(payload);
    
    if (res.success) {
      setFormState('success');
      reset();
      if (onSuccess) {
        setTimeout(onSuccess, 5000);
      }
    } else {
      setErrorMessage(res.error || res.message || 'Submission failed.');
      setFormState('error');
    }
  };

  if (formState === 'success') {
    return (
      <div className="flex flex-col items-center justify-center p-8 text-center bg-white dark:bg-navy-card rounded-[12px] border border-gold/20 shadow-lg animate-fade-in min-h-[350px]">
        <CheckCircle2 className="w-16 h-16 text-green-600 dark:text-green-400 mb-4 animate-bounce" />
        <h3 className="text-2xl font-display font-bold text-navy dark:text-warm mb-2">
          Inquiry Submitted!
        </h3>
        <p className="text-text-secondary dark:text-text-secondary mb-6 text-sm max-w-xs">
          Thank you, <strong className="text-navy dark:text-warm font-medium">{userName}</strong>! Our real estate team will call you within 2 hours.
        </p>
        <div className="flex flex-col gap-3 w-full">
          <a
            href={`https://wa.me/917788800049?text=Hello%20TrustCore%20Infra%2C%20I%20just%20submitted%20a%20form%20for%20inquiry%20as%20${encodeURIComponent(userName)}.`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full px-5 py-2.5 rounded-[6px] bg-[#25D366] text-white hover:bg-[#20ba5a] font-semibold text-sm transition-colors duration-200 cursor-pointer shadow-md"
          >
            <MessageSquare className="w-4 h-4" />
            Connect via WhatsApp
          </a>
          <button
            onClick={() => setFormState('default')}
            className="text-xs text-text-muted hover:text-gold transition-colors duration-200 underline cursor-pointer"
          >
            Submit another inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className={className}
      noValidate
    >
      <div className="flex flex-col gap-4">
        {formState === 'error' && (
          <div className="flex gap-2 p-3 bg-red-500/10 border border-red-500/20 rounded-[6px] text-red-600 dark:text-red-400 text-xs animate-fade-in">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <div>
              <p className="font-semibold">Submission failed:</p>
              <p className="opacity-90">{errorMessage}</p>
              <p className="mt-1 font-semibold">Please call us directly: +91 7788800049</p>
            </div>
          </div>
        )}

        {/* Name Input */}
        <div>
          <label htmlFor="name" className="block text-xs font-accent font-bold uppercase tracking-wider text-text-secondary dark:text-text-secondary mb-1">
            Name <span className="text-red-500">*</span>
          </label>
          <input
            id="name"
            type="text"
            disabled={formState === 'loading'}
            placeholder="Your Full Name"
            {...register('name')}
            className="w-full px-4 py-2 text-sm bg-warm dark:bg-navy-dark text-text-primary border border-border-default dark:border-border-default/50 rounded-[6px] focus:outline-none focus:border-gold disabled:opacity-50"
          />
          {errors.name && (
            <p className="text-[11px] text-red-600 dark:text-red-400 mt-1 font-medium">{errors.name.message}</p>
          )}
        </div>

        {/* Phone Input */}
        <div>
          <label htmlFor="phone" className="block text-xs font-accent font-bold uppercase tracking-wider text-text-secondary dark:text-text-secondary mb-1">
            Phone Number <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-text-muted">
              +91
            </span>
            <input
              id="phone"
              type="tel"
              disabled={formState === 'loading'}
              placeholder="10-digit Mobile Number"
              {...register('phone')}
              className="w-full pl-12 pr-4 py-2 text-sm bg-warm dark:bg-navy-dark text-text-primary border border-border-default dark:border-border-default/50 rounded-[6px] focus:outline-none focus:border-gold disabled:opacity-50"
            />
          </div>
          {errors.phone && (
            <p className="text-[11px] text-red-600 dark:text-red-400 mt-1 font-medium">{errors.phone.message}</p>
          )}
        </div>

        {/* Email Input */}
        <div>
          <label htmlFor="email" className="block text-xs font-accent font-bold uppercase tracking-wider text-text-secondary dark:text-text-secondary mb-1">
            Email Address
          </label>
          <input
            id="email"
            type="email"
            disabled={formState === 'loading'}
            placeholder="yourname@domain.com (optional)"
            {...register('email')}
            className="w-full px-4 py-2 text-sm bg-warm dark:bg-navy-dark text-text-primary border border-border-default dark:border-border-default/50 rounded-[6px] focus:outline-none focus:border-gold disabled:opacity-50"
          />
          {errors.email && (
            <p className="text-[11px] text-red-600 dark:text-red-400 mt-1 font-medium">{errors.email.message}</p>
          )}
        </div>

        {/* Two Columns Grid for Properties & Developer */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="interestedIn" className="block text-xs font-accent font-bold uppercase tracking-wider text-text-secondary dark:text-text-secondary mb-1">
              Interested In
            </label>
            <select
              id="interestedIn"
              disabled={formState === 'loading'}
              {...register('interestedIn')}
              className="w-full px-3 py-2 text-xs bg-warm dark:bg-navy-dark text-text-primary border border-border-default dark:border-border-default/50 rounded-[6px] focus:outline-none focus:border-gold disabled:opacity-50 cursor-pointer"
            >
              <option value="both">All Properties</option>
              <option value="residential">Residential</option>
              <option value="commercial">Commercial</option>
            </select>
          </div>

          <div>
            <label htmlFor="developer" className="block text-xs font-accent font-bold uppercase tracking-wider text-text-secondary dark:text-text-secondary mb-1">
              Developer
            </label>
            <select
              id="developer"
              disabled={formState === 'loading'}
              {...register('developer')}
              className="w-full px-3 py-2 text-xs bg-warm dark:bg-navy-dark text-text-primary border border-border-default dark:border-border-default/50 rounded-[6px] focus:outline-none focus:border-gold disabled:opacity-50 cursor-pointer"
            >
              <option value="any">Any Builder</option>
              <option value="Gaur">Gaur Group</option>
              <option value="Bhutani">Bhutani Infra</option>
              <option value="Nirala">Nirala World</option>
              <option value="M3M">M3M India</option>
            </select>
          </div>
        </div>

        {/* Budget Selector */}
        <div>
          <label htmlFor="budget" className="block text-xs font-accent font-bold uppercase tracking-wider text-text-secondary dark:text-text-secondary mb-1">
            Expected Budget
          </label>
          <select
            id="budget"
            disabled={formState === 'loading'}
            {...register('budget')}
            className="w-full px-4 py-2 text-sm bg-warm dark:bg-navy-dark text-text-primary border border-border-default dark:border-border-default/50 rounded-[6px] focus:outline-none focus:border-gold disabled:opacity-50 cursor-pointer"
          >
            <option value="flexible">Flexible Budget</option>
            <option value="<50L">Under ₹50 Lakh</option>
            <option value="50L-1Cr">₹50 Lakh - ₹1 Crore</option>
            <option value="1Cr-2Cr">₹1 Crore - ₹2 Crore</option>
            <option value="2Cr+">₹2 Crore+</option>
          </select>
        </div>

        {/* Message Input */}
        <div>
          <label htmlFor="message" className="block text-xs font-accent font-bold uppercase tracking-wider text-text-secondary dark:text-text-secondary mb-1">
            Message / Specific Requirements
          </label>
          <textarea
            id="message"
            disabled={formState === 'loading'}
            rows={3}
            placeholder="Share any specific size, configurations or requests..."
            {...register('message')}
            className="w-full px-4 py-2 text-sm bg-warm dark:bg-navy-dark text-text-primary border border-border-default dark:border-border-default/50 rounded-[6px] focus:outline-none focus:border-gold disabled:opacity-50 resize-y"
          />
        </div>

        {/* Submit Button */}
        <Button
          type="submit"
          variant="primary"
          fullWidth
          disabled={formState === 'loading'}
          className="mt-2 text-sm font-semibold flex gap-2"
        >
          {formState === 'loading' ? (
            <>
              {/* Spinner */}
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-navy" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Sending Inquiry...
            </>
          ) : (
            <>
              <PhoneCall className="w-4 h-4 shrink-0" />
              Get Call Back Within 2 Hours
            </>
          )}
        </Button>

        <p className="text-[10px] text-text-muted text-center leading-relaxed">
          * By submitting this form, you authorize TrustCore Infra to contact you via Phone/WhatsApp. We respect your privacy and never sell details.
        </p>
      </div>
    </form>
  );
};
