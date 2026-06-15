import { Request, Response } from 'express';
import { z } from 'zod';
import * as leadRepo from '../repositories/lead.repository';
import * as emailService from '../services/email.service';

// Zod Validator for Indian mobile /^[6-9]\d{9}$/
export const LeadSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters long' }),
  phone: z.string().regex(/^[6-9]\d{9}$/, { message: 'Phone must be a valid 10-digit Indian mobile number' }),
  email: z.string().email({ message: 'Invalid email address' }).optional().or(z.literal('')),
  interestedIn: z.enum(['residential', 'commercial', 'both']),
  developer: z.string().optional(),
  budget: z.string().optional(),
  message: z.string().optional(),
  source: z.string(),
  projectSlug: z.string().optional(),
  utmSource: z.string().optional(),
  utmMedium: z.string().optional(),
  utmCampaign: z.string().optional(),
});

export async function createLead(req: Request, res: Response) {
  try {
    const validatedData = LeadSchema.parse(req.body);
    
    // Save to database/memory
    const newLead = await leadRepo.createLead({
      name: validatedData.name,
      phone: validatedData.phone,
      email: validatedData.email || undefined,
      interestedIn: validatedData.interestedIn,
      developer: validatedData.developer,
      budget: validatedData.budget,
      message: validatedData.message,
      source: validatedData.source,
      projectSlug: validatedData.projectSlug,
      utmSource: validatedData.utmSource,
      utmMedium: validatedData.utmMedium,
      utmCampaign: validatedData.utmCampaign,
    });

    // Fire non-blocking email alert
    emailService.sendLeadNotification({
      ...newLead,
      timestamp: new Date(newLead.createdAt).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
    }).catch(err => console.error('Error triggering email alert:', err));

    return res.status(200).json({
      success: true,
      message: 'Inquiry received successfully. Our property consultant will contact you within 2 hours.',
      lead: {
        id: newLead.id,
        name: newLead.name,
        createdAt: newLead.createdAt,
      },
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        success: false,
        error: 'Validation failed',
        details: error.flatten().fieldErrors,
      });
    }
    
    console.error('Unhandled error in lead controller:', error);
    return res.status(500).json({
      success: false,
      error: 'An internal server error occurred while processing your request.',
    });
  }
}

export async function getLeads(req: Request, res: Response) {
  try {
    // Basic auth check for admin dashboard (can be expanded with JWT check later)
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ success: false, error: 'Unauthorized. Authorization header is missing.' });
    }

    const token = authHeader.split(' ')[1];
    if (token !== process.env.JWT_SECRET) {
      return res.status(403).json({ success: false, error: 'Forbidden. Access token is invalid.' });
    }

    const leads = await leadRepo.getAllLeads();
    return res.status(200).json({
      success: true,
      count: leads.length,
      leads,
    });
  } catch (error) {
    console.error('Error fetching leads:', error);
    return res.status(500).json({
      success: false,
      error: 'An internal server error occurred while fetching leads.',
    });
  }
}
