import { Recipe } from '../models/Recipe.js';
import { Share } from '../models/Share.js';
import { User } from '../models/User.js';

export class ShareController {
  static async shareRecipe(req, res) {
    try {
      const { id } = req.params;
      const { userIds, permission = 'view', isPublic = false } = req.body;

      const recipe = await Recipe.findById(id);

      if (!recipe) {
        return res.status(404).json({ error: 'Recipe not found' });
      }

      if (recipe.owner.toString() !== req.user._id.toString()) {
        return res.status(403).json({ error: 'Unauthorized' });
      }

      if (isPublic) {
        recipe.isPublic = true;
      } else if (userIds && Array.isArray(userIds)) {
        recipe.sharedWith = [...new Set([...recipe.sharedWith, ...userIds])];
      }

      await recipe.save();

      // Create share records
      const share = new Share({
        recipe: id,
        sharedBy: req.user._id,
        sharedWith: userIds || [],
        permission
      });

      await share.save();

      res.json({
        message: 'Recipe shared successfully',
        recipe,
        share
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  static async unshareRecipe(req, res) {
    try {
      const { id } = req.params;
      const { userId } = req.body;

      const recipe = await Recipe.findById(id);

      if (!recipe) {
        return res.status(404).json({ error: 'Recipe not found' });
      }

      if (recipe.owner.toString() !== req.user._id.toString()) {
        return res.status(403).json({ error: 'Unauthorized' });
      }

      recipe.sharedWith = recipe.sharedWith.filter(id => id.toString() !== userId);
      await recipe.save();

      res.json({ message: 'Recipe unshared successfully' });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  static async getSharedWithMe(req, res) {
    try {
      const { page = 1, limit = 10 } = req.query;

      const skip = (page - 1) * limit;

      const recipes = await Recipe.find({ sharedWith: req.user._id })
        .populate('owner', 'username avatar')
        .skip(skip)
        .limit(parseInt(limit));

      const total = await Recipe.countDocuments({ sharedWith: req.user._id });

      res.json({
        recipes,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total,
          pages: Math.ceil(total / limit)
        }
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  static async getPublicRecipes(req, res) {
    try {
      const { page = 1, limit = 10, cuisineType, preparationTime } = req.query;

      const skip = (page - 1) * limit;
      const filter = { isPublic: true };

      if (cuisineType) filter.cuisineType = cuisineType;
      if (preparationTime) filter.preparationTime = { $lte: preparationTime };

      const recipes = await Recipe.find(filter)
        .populate('owner', 'username avatar bio')
        .skip(skip)
        .limit(parseInt(limit))
        .sort('-createdAt');

      const total = await Recipe.countDocuments(filter);

      res.json({
        recipes,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total,
          pages: Math.ceil(total / limit)
        }
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  static async getRecipesFromFollowing(req, res) {
    try {
      const { page = 1, limit = 10 } = req.query;

      const user = await User.findById(req.user._id);
      const skip = (page - 1) * limit;

      const recipes = await Recipe.find({
        owner: { $in: user.following },
        isPublic: true
      })
        .populate('owner', 'username avatar bio')
        .skip(skip)
        .limit(parseInt(limit))
        .sort('-createdAt');

      const total = await Recipe.countDocuments({
        owner: { $in: user.following },
        isPublic: true
      });

      res.json({
        recipes,
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total,
          pages: Math.ceil(total / limit)
        }
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}
