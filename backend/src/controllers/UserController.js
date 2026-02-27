import { User } from '../models/User.js';
import { Recipe } from '../models/Recipe.js';
import { AuthUtil } from '../utils/AuthUtil.js';

export class UserController {
  static async register(req, res) {
    try {
      const { username, email, password } = req.body;

      if (!username || !email || !password) {
        return res.status(400).json({ error: 'Missing required fields' });
      }

      const existingUser = await User.findOne({ $or: [{ email }, { username }] });

      if (existingUser) {
        return res.status(409).json({ error: 'User already exists' });
      }

      const hashedPassword = AuthUtil.hashPassword(password);

      const user = new User({
        username,
        email,
        password: hashedPassword
      });

      await user.save();

      const token = AuthUtil.generateToken(user._id);

      res.status(201).json({
        user: user.toJSON(),
        token
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  static async login(req, res) {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({ error: 'Missing email or password' });
      }

      const user = await User.findOne({ email });

      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }

      const isValidPassword = AuthUtil.comparePassword(password, user.password);

      if (!isValidPassword) {
        return res.status(401).json({ error: 'Invalid password' });
      }

      const token = AuthUtil.generateToken(user._id);

      res.json({
        user: user.toJSON(),
        token
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  static async getProfile(req, res) {
    try {
      const user = await User.findById(req.user._id)
        .populate('followers')
        .populate('following');

      const recipes = await Recipe.countDocuments({ owner: user._id });
      const favorites = await Recipe.countDocuments({ owner: user._id, status: 'favorite' });

      res.json({
        user: user.toJSON(),
        stats: {
          recipes,
          favorites,
          followers: user.followers.length,
          following: user.following.length
        }
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  static async updateProfile(req, res) {
    try {
      const { username, bio, avatar, preferences } = req.body;

      const user = await User.findByIdAndUpdate(
        req.user._id,
        {
          ...(username && { username }),
          ...(bio && { bio }),
          ...(avatar && { avatar }),
          ...(preferences && { preferences }),
          updatedAt: new Date()
        },
        { new: true }
      );

      res.json(user.toJSON());
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  static async followUser(req, res) {
    try {
      const { userId } = req.params;

      const targetUser = await User.findById(userId);

      if (!targetUser) {
        return res.status(404).json({ error: 'User not found' });
      }

      const currentUser = await User.findById(req.user._id);

      if (!currentUser.following.includes(userId)) {
        currentUser.following.push(userId);
        targetUser.followers.push(req.user._id);

        await currentUser.save();
        await targetUser.save();
      }

      res.json({ message: 'User followed successfully' });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  static async unfollowUser(req, res) {
    try {
      const { userId } = req.params;

      const currentUser = await User.findById(req.user._id);
      const targetUser = await User.findById(userId);

      if (!targetUser) {
        return res.status(404).json({ error: 'User not found' });
      }

      currentUser.following = currentUser.following.filter(id => id.toString() !== userId);
      targetUser.followers = targetUser.followers.filter(id => id.toString() !== req.user._id);

      await currentUser.save();
      await targetUser.save();

      res.json({ message: 'User unfollowed successfully' });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  static async getPublicProfile(req, res) {
    try {
      const { userId } = req.params;

      const user = await User.findById(userId)
        .select('-password')
        .populate('followers')
        .populate('following');

      if (!user) {
        return res.status(404).json({ error: 'User not found' });
      }

      const recipes = await Recipe.find({ owner: user._id, isPublic: true });

      res.json({
        user: user.toJSON(),
        publicRecipes: recipes,
        stats: {
          recipes: recipes.length,
          followers: user.followers.length,
          following: user.following.length
        }
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}
