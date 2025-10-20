import { searchEmails } from '../services/elastic.service.js';

// --- Feature 5: Search Endpoint ---
export const searchEmailController = async (req, res) => {
  try {
    // In a real app, userId would come from req.user (JWT token)
    const { userId } = req.body; // Using body for demo
    const { q, accountId, folder } = req.query;

    if (!userId) {
      return res.status(401).json({ message: 'Unauthorized' });
    }

    const filters = { accountId, folder };
    const results = await searchEmails(userId, q, filters);
    res.status(200).json(results);
  } catch (error) {
    res.status(500).json({ message: 'Error searching emails', error });
  }
};