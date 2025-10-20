import { Router } from 'express';
import emailRoutes from './email.routes.js';
import replyRoutes from './reply.routes.js';
import authRoutes from './auth.routes.js';     // <-- ADD THIS
import agendaRoutes from './agenda.routes.js'; // <-- ADD THIS
import { protect } from '../middleware/auth.middleware.js'; // <-- ADD THIS

const router = Router();

// Public routes
router.use('/auth', authRoutes);

// Protected routes
router.use('/emails', protect, emailRoutes);   // <-- ADD protect
router.use('/reply', protect, replyRoutes);     // <-- ADD protect
router.use('/agenda', protect, agendaRoutes); // <-- ADD protect

export default router;