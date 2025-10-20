import { User } from '../models/user.model.js';
import { generateToken } from '../utils/token.utils.js';
import { encrypt } from '../utils/crypto.utils.js';
import bcrypt from 'bcryptjs';

// @desc    Register a new user
// @route   POST /api/auth/register
export const registerUser = async (req, res, next) => {
  try {
    const { email, password, imapConfig } = req.body;

    // Check if user already exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // --- ENCRYPT THE IMAP PASSWORD ---
    const encryptedImapPassword = encrypt(imapConfig.password);
    if (!encryptedImapPassword) {
       return res.status(500).json({ message: 'Failed to secure IMAP credentials' });
    }

    const user = await User.create({
      email,
      password, // Mongoose pre-save hook will hash this
      imapConfig: {
        ...imapConfig,
        password: encryptedImapPassword, // Save the encrypted password
      },
    });

    if (user) {
      res.status(201).json({
        _id: user._id,
        email: user.email,
        token: generateToken(user._id),
      });
    } else {
      res.status(400).json({ message: 'Invalid user data' });
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Authenticate user & get token
// @route   POST /api/auth/login
export const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (user && (await bcrypt.compare(password, user.password))) {
      res.json({
        _id: user._id,
        email: user.email,
        token: generateToken(user._id),
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    next(error);
  }
};