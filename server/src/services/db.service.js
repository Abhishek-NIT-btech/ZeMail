import { User } from '../models/user.model.js';
import { decrypt } from '../utils/crypto.utils.js'; // <-- ADD THIS

// --- Feature 1 (Helper) ---
export async function getAllUserAccounts() {
  try {
    const users = await User.find({}).select('_id imapConfig');
    
    // --- Decrypt passwords ---
    const accounts = users.map(user => {
      const decryptedPassword = decrypt(user.imapConfig.password);
      
      if (!decryptedPassword) {
        console.error(`Could not decrypt password for user ${user._id}. Skipping IMAP sync.`);
        return null;
      }

      return {
        userId: user._id,
        imapConfig: {
          ...user.imapConfig.toObject(), // Convert Mongoose doc to plain object
          password: decryptedPassword, // Use the decrypted password
        }
      };
    }).filter(account => account !== null); // Filter out any that failed decryption

    return accounts;

  } catch (error) {
    console.error('Error fetching user accounts:', error);
    return [];
  }
}