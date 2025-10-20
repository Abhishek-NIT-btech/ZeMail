import { Router } from 'express';
import { getSuggestedReplyController } from '../controllers/reply.controller.js';

const router = Router();

// POST /api/reply/suggest/:emailId
router.post('/suggest/:emailId', getSuggestedReplyController);

export default router;