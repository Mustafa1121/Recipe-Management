import { AuthUtil } from '../utils/AuthUtil.js';
import { User } from '../models/User.js';

export class AuthMiddleware {
  static async authenticate(req, res, next) {
    try {
      const token = req.headers.authorization?.split(' ')[1];

      if (!token) {
        return res.status(401).json({ error: 'No token provided' });
      }

      const decoded = AuthUtil.verifyToken(token);

      if (!decoded) {
        return res.status(401).json({ error: 'Invalid token' });
      }

      const user = await User.findById(decoded.userId);

      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }

      req.user = user;
      next();
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  static errorHandler(err, req, res, next) {
    console.error(err);
    res.status(500).json({ error: err.message || 'Internal server error' });
  }
}
