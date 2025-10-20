import { getEmailById } from '../services/elastic.service.js';
import { queryAgenda } from '../services/vector.service.js';
import { suggestReply } from '../services/ai.service.js';

// --- Feature 6: RAG Endpoint ---
export const getSuggestedReplyController = async (req, res) => {
  try {
    // In a real app, userId would come from req.user (JWT token)
    const { userId } = req.body; // Using body for demo
    const { emailId } = req.params;

    if (!userId) {
      return res.status(401).json({ message: 'Unauthorized' });
    }

    // 1. Fetch the email
    const email = await getEmailById(emailId);
    if (!email) {
      return res.status(404).json({ message: 'Email not found' });
    }

    // 2. Retrieve context from Vector DB
    const context = await queryAgenda(userId, email.body);

    // 3. Generate reply
    const suggestion = await suggestReply(email.body, context);

    res.status(200).json({ suggestion });
  } catch (error) {
    res.status(500).json({ message: 'Error generating reply', error });
  }
};