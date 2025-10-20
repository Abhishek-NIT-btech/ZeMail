import { Router } from 'express';
import { searchEmailController } from '../controllers/email.controller.js';

const router = Router();

// GET /api/emails/search?q=test
router.get('/search', searchEmailController);

export default router;