import { Router } from 'express';
import leadRoutes from './leads.routes';
import projectRoutes from './projects.routes';
import blogRoutes from './blog.routes';
import contactRoutes from './contact.routes';
import { isDbConnected } from '../config/db';

const router = Router();

// API Health Check
router.get('/health', (req, res) => {
  res.status(200).json({
    status: 'UP',
    timestamp: new Date().toISOString(),
    database: isDbConnected ? 'connected' : 'graceful-fallback (in-memory)',
    uptime: process.uptime(),
  });
});

// Route Mounts
router.use('/leads', leadRoutes);
router.use('/projects', projectRoutes);
router.use('/blog', blogRoutes);
router.use('/contact', contactRoutes);

export default router;
