import { Recipe } from '../models/Recipe.js';
import { AIService } from '../services/AIService.js';

export class RecipeController {
  static async createRecipe(req, res) {
    try {
      const { name, description, ingredients, instructions, cuisineType, preparationTime, cookingTime, servings, difficulty, tags, image, nutritionInfo } = req.body;

      if (!name || !ingredients || !instructions || !cuisineType || !preparationTime || !cookingTime) {
        return res.status(400).json({ error: 'Missing required fields' });
      }

      const recipe = new Recipe({
        name,
        description,
        owner: req.user._id,
        ingredients,
        instructions,
        cuisineType,
        preparationTime,
        cookingTime,
        servings,
        difficulty,
        tags,
        image,
        nutritionInfo
      });

      // Generate AI suggestions
      const substitutes = await AIService.generateSubstitutes(ingredients);
      const pairingWines = await AIService.generatePairingWines(cuisineType);
      const tips = await AIService.generateCookingTips({ ...recipe.toObject() });

      recipe.aiSuggestions = {
        substitutes,
        pairingWines,
        tips
      };

      await recipe.save();

      res.status(201).json(recipe);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  static async getRecipes(req, res) {
    try {
      const { page = 1, limit = 10, status, cuisineType, preparationTime, sortBy = '-createdAt' } = req.query;

      const skip = (page - 1) * limit;
      const filter = { owner: req.user._id };

      if (status) filter.status = status;
      if (cuisineType) filter.cuisineType = cuisineType;
      if (preparationTime) filter.preparationTime = { $lte: preparationTime };

      const recipes = await Recipe.find(filter)
        .sort(sortBy)
        .skip(skip)
        .limit(parseInt(limit));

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

  static async getRecipeById(req, res) {
    try {
      const { id } = req.params;

      const recipe = await Recipe.findById(id)
        .populate('owner', 'username avatar')
        .populate('ratings.userId', 'username avatar');

      if (!recipe) {
        return res.status(404).json({ error: 'Recipe not found' });
      }

      // Check access permission
      if (recipe.owner._id.toString() !== req.user._id.toString() && !recipe.isPublic && !recipe.sharedWith.includes(req.user._id)) {
        return res.status(403).json({ error: 'Access denied' });
      }

      res.json(recipe);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  static async updateRecipe(req, res) {
    try {
      const { id } = req.params;
      const { name, description, ingredients, instructions, cuisineType, preparationTime, cookingTime, servings, difficulty, status, tags, image, nutritionInfo } = req.body;

      const recipe = await Recipe.findById(id);

      if (!recipe) {
        return res.status(404).json({ error: 'Recipe not found' });
      }

      if (recipe.owner.toString() !== req.user._id.toString()) {
        return res.status(403).json({ error: 'Unauthorized' });
      }

      Object.assign(recipe, {
        ...(name && { name }),
        ...(description && { description }),
        ...(ingredients && { ingredients }),
        ...(instructions && { instructions }),
        ...(cuisineType && { cuisineType }),
        ...(preparationTime && { preparationTime }),
        ...(cookingTime && { cookingTime }),
        ...(servings && { servings }),
        ...(difficulty && { difficulty }),
        ...(status && { status }),
        ...(tags && { tags }),
        ...(image && { image }),
        ...(nutritionInfo && { nutritionInfo }),
        updatedAt: new Date()
      });

      await recipe.save();
      res.json(recipe);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  static async deleteRecipe(req, res) {
    try {
      const { id } = req.params;

      const recipe = await Recipe.findById(id);

      if (!recipe) {
        return res.status(404).json({ error: 'Recipe not found' });
      }

      if (recipe.owner.toString() !== req.user._id.toString()) {
        return res.status(403).json({ error: 'Unauthorized' });
      }

      await Recipe.deleteOne({ _id: id });

      res.json({ message: 'Recipe deleted successfully' });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  static async searchRecipes(req, res) {
    try {
      const { query, cuisineType, preparationTime, difficulty, page = 1, limit = 10 } = req.query;

      const skip = (page - 1) * limit;
      const filter = {};

      if (query) {
        filter.$text = { $search: query };
      }

      if (cuisineType) filter.cuisineType = cuisineType;
      if (preparationTime) filter.preparationTime = { $lte: preparationTime };
      if (difficulty) filter.difficulty = difficulty;

      // Include public recipes and recipes shared with user
      filter.$or = [
        { owner: req.user._id },
        { isPublic: true },
        { sharedWith: req.user._id }
      ];

      const recipes = await Recipe.find(filter)
        .sort({ score: { $meta: 'textScore' } })
        .skip(skip)
        .limit(parseInt(limit));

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

  static async addRating(req, res) {
    try {
      const { id } = req.params;
      const { rating, review } = req.body;

      if (!rating || rating < 1 || rating > 5) {
        return res.status(400).json({ error: 'Rating must be between 1 and 5' });
      }

      const recipe = await Recipe.findById(id);

      if (!recipe) {
        return res.status(404).json({ error: 'Recipe not found' });
      }

      // Remove existing rating from user
      recipe.ratings = recipe.ratings.filter(r => r.userId.toString() !== req.user._id.toString());

      // Add new rating
      recipe.ratings.push({
        userId: req.user._id,
        rating,
        review,
        createdAt: new Date()
      });

      await recipe.save();
      res.json(recipe);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  static async getAISuggestions(req, res) {
    try {
      const { id } = req.params;

      const recipe = await Recipe.findById(id);

      if (!recipe) {
        return res.status(404).json({ error: 'Recipe not found' });
      }

      const suggestions = await AIService.suggestRecipeImprovement(recipe);
      const personalizedTips = await AIService.generateCookingTips(recipe);

      res.json({
        improvements: suggestions,
        tips: personalizedTips,
        substitutes: recipe.aiSuggestions.substitutes,
        wines: recipe.aiSuggestions.pairingWines
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}
