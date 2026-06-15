import { Router } from 'express';
import { submitContactForm } from '../controllers/contact.controller';
import { leadRateLimit } from '../middleware/rateLimit.middleware';

const router = Router();

router.post('/', leadRateLimit, submitContactForm);

export default router;
