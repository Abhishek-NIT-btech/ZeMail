import { verifyToken } from '../utils/token.utils.js';
import { User } from '../models/user.model.js';

export const protect = async (req, res, next) => {
  let token;
  const authHeader = req.headers.authorization;

  if (authHeader && authHeader.startsWith('Bearer ')) {
    try {
      // Get token from header
      token = authHeader.split(' ')[1];

      // Verify token
      const decoded = verifyToken(token);
      if (!decoded) {
        return res.status(401).json({ message: 'Not authorized, token failed' });
      }

      // Get user from the token and attach ID to req
      // We select '-password' to exclude the hashed login password
      const user = await User.findById(decoded.id).select('-password');
      
      if (!user) {
         return res.status(401).json({ message: 'Not authorized, user not found' });
      }

      req.userId = user._id; // Attach just the user ID
      next();
    } catch (error) {
      res.status(401).json({ message: 'Not authorized, token failed' });
    }
  }

  if (!token) {
    res.status(401).json({ message: 'Not authorized, no token' });
  }
};