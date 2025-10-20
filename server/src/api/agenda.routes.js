import { Router } from 'express';
import { addAgendaItem, getAgendaItems } from '../controllers/agenda.controller.js';
import { protect } from '../middleware/auth.middleware.js';

const router = Router();

// Apply the 'protect' middleware to all agenda routes
router.route('/')
  .post(protect, addAgendaItem)
  .get(protect, getAgendaItems);

export default router;