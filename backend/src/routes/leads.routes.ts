import { Router } from 'express';
import { createLead, getLeads } from '../controllers/leads.controller';
import { leadRateLimit } from '../middleware/rateLimit.middleware';

const router = Router();

// Rate limited lead ingestion
router.post('/', leadRateLimit, createLead);

// Admin retrieval list
router.get('/', getLeads);

export default router;
