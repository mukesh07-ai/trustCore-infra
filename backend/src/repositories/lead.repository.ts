import { prisma, isDbConnected } from '../config/db';

export interface LeadInput {
  name: string;
  phone: string;
  email?: string;
  interestedIn: 'residential' | 'commercial' | 'both';
  developer?: string;
  budget?: string;
  message?: string;
  source: string;
  projectSlug?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
}

export interface LeadRecord extends LeadInput {
  id: string;
  status: string;
  createdAt: string;
  updatedAt: string;
}

const memoryLeads: LeadRecord[] = [];

export async function createLead(input: LeadInput): Promise<LeadRecord> {
  if (isDbConnected) {
    try {
      const created = await prisma.lead.create({
        data: {
          name: input.name,
          phone: input.phone,
          email: input.email || null,
          interestedIn: input.interestedIn,
          developer: input.developer || 'any',
          budget: input.budget || 'flexible',
          message: input.message || null,
          source: input.source,
          projectSlug: input.projectSlug || null,
          utmSource: input.utmSource || null,
          utmMedium: input.utmMedium || null,
          utmCampaign: input.utmCampaign || null,
          status: 'new'
        }
      });

      return {
        id: created.id.toString(),
        name: created.name,
        phone: created.phone,
        email: created.email || undefined,
        interestedIn: created.interestedIn as any,
        developer: created.developer,
        budget: created.budget,
        message: created.message || undefined,
        source: created.source,
        projectSlug: created.projectSlug || undefined,
        utmSource: created.utmSource || undefined,
        utmMedium: created.utmMedium || undefined,
        utmCampaign: created.utmCampaign || undefined,
        status: created.status,
        createdAt: created.createdAt.toISOString(),
        updatedAt: created.updatedAt.toISOString()
      };
    } catch (error) {
      console.error('Error saving lead to database, falling back to memory:', error);
    }
  }

  // Fallback to memory
  const memoryRecord: LeadRecord = {
    id: (memoryLeads.length + 1).toString(),
    ...input,
    status: 'new',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  memoryLeads.push(memoryRecord);
  console.log('📝 Saved lead in memory store (Graceful Fallback Mode):', memoryRecord);
  return memoryRecord;
}

export async function getAllLeads(): Promise<LeadRecord[]> {
  if (isDbConnected) {
    try {
      const dbLeads = await prisma.lead.findMany({
        orderBy: { createdAt: 'desc' }
      });
      return dbLeads.map(l => ({
        id: l.id.toString(),
        name: l.name,
        phone: l.phone,
        email: l.email || undefined,
        interestedIn: l.interestedIn as any,
        developer: l.developer,
        budget: l.budget,
        message: l.message || undefined,
        source: l.source,
        projectSlug: l.projectSlug || undefined,
        utmSource: l.utmSource || undefined,
        utmMedium: l.utmMedium || undefined,
        utmCampaign: l.utmCampaign || undefined,
        status: l.status,
        createdAt: l.createdAt.toISOString(),
        updatedAt: l.updatedAt.toISOString()
      }));
    } catch (error) {
      console.error('Error fetching leads from DB:', error);
    }
  }

  return [...memoryLeads].reverse();
}
