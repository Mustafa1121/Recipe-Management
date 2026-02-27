import express from 'express';
import { AuthMiddleware } from '../middleware/AuthMiddleware.js';
import { UserController } from '../controllers/UserController.js';
import { RecipeController } from '../controllers/RecipeController.js';
import { ShareController } from '../controllers/ShareController.js';

const router = express.Router();

// Auth Routes
router.post('/auth/register', UserController.register);
router.post('/auth/login', UserController.login);

// User Routes
router.get('/users/profile', AuthMiddleware.authenticate, UserController.getProfile);
router.put('/users/profile', AuthMiddleware.authenticate, UserController.updateProfile);
router.get('/users/:userId/public', UserController.getPublicProfile);
router.post('/users/:userId/follow', AuthMiddleware.authenticate, UserController.followUser);
router.post('/users/:userId/unfollow', AuthMiddleware.authenticate, UserController.unfollowUser);

// Recipe Routes
router.post('/recipes', AuthMiddleware.authenticate, RecipeController.createRecipe);
router.get('/recipes', AuthMiddleware.authenticate, RecipeController.getRecipes);
router.get('/recipes/search', AuthMiddleware.authenticate, RecipeController.searchRecipes);
router.get('/recipes/:id', AuthMiddleware.authenticate, RecipeController.getRecipeById);
router.put('/recipes/:id', AuthMiddleware.authenticate, RecipeController.updateRecipe);
router.delete('/recipes/:id', AuthMiddleware.authenticate, RecipeController.deleteRecipe);
router.post('/recipes/:id/rate', AuthMiddleware.authenticate, RecipeController.addRating);
router.get('/recipes/:id/ai-suggestions', AuthMiddleware.authenticate, RecipeController.getAISuggestions);

// Share Routes
router.post('/recipes/:id/share', AuthMiddleware.authenticate, ShareController.shareRecipe);
router.post('/recipes/:id/unshare', AuthMiddleware.authenticate, ShareController.unshareRecipe);
router.get('/shared-with-me', AuthMiddleware.authenticate, ShareController.getSharedWithMe);
router.get('/public-recipes', ShareController.getPublicRecipes);
router.get('/recipes-from-following', AuthMiddleware.authenticate, ShareController.getRecipesFromFollowing);

export default router;
