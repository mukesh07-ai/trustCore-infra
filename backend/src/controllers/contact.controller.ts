import { Request, Response } from 'express';
import { z } from 'zod';
import * as leadRepo from '../repositories/lead.repository';
import * as emailService from '../services/email.service';

const ContactSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters long' }),
  phone: z.string().regex(/^[6-9]\d{9}$/, { message: 'Phone must be a valid 10-digit Indian mobile number' }),
  email: z.string().email({ message: 'Invalid email address' }).optional().or(z.literal('')),
  message: z.string().min(5, { message: 'Message must be at least 5 characters long' }),
  interestedIn: z.enum(['residential', 'commercial', 'both']).default('both'),
  source: z.string().default('contact'),
});

export async function submitContactForm(req: Request, res: Response) {
  try {
    const validatedData = ContactSchema.parse(req.body);

    // Save as lead entry with contact source details
    const newContactLead = await leadRepo.createLead({
      name: validatedData.name,
      phone: validatedData.phone,
      email: validatedData.email || undefined,
      interestedIn: validatedData.interestedIn,
      message: validatedData.message,
      source: validatedData.source,
      developer: 'any',
      budget: 'flexible',
    });

    // Send notification
    emailService.sendLeadNotification({
      ...newContactLead,
      timestamp: new Date(newContactLead.createdAt).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
    }).catch(err => console.error('Error triggering email alert for contact submission:', err));

    return res.status(200).json({
      success: true,
      message: 'Thank you for reaching out. Your message has been received. Our team will get back to you shortly.',
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        success: false,
        error: 'Validation failed',
        details: error.flatten().fieldErrors,
      });
    }

    console.error('Unhandled error in contact controller:', error);
    return res.status(500).json({
      success: false,
      error: 'An internal server error occurred while processing your message.',
    });
  }
}
