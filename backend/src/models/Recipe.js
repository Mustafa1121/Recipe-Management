import mongoose from 'mongoose';

const recipeSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    default: ''
  },
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'RecipeUser',
    required: true
  },
  ingredients: [{
    name: String,
    quantity: String,
    unit: String
  }],
  instructions: {
    type: [String],
    required: true
  },
  cuisineType: {
    type: String,
    required: true
  },
  preparationTime: {
    type: Number,
    required: true
  },
  cookingTime: {
    type: Number,
    required: true
  },
  servings: {
    type: Number,
    default: 4
  },
  difficulty: {
    type: String,
    enum: ['easy', 'medium', 'hard'],
    default: 'medium'
  },
  status: {
    type: String,
    enum: ['favorite', 'to-try', 'made-before'],
    default: 'made-before'
  },
  tags: [String],
  image: {
    type: String,
    default: null
  },
  nutritionInfo: {
    calories: Number,
    protein: Number,
    carbs: Number,
    fat: Number
  },
  ratings: [{
    userId: mongoose.Schema.Types.ObjectId,
    rating: Number,
    review: String,
    createdAt: Date
  }],
  sharedWith: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'RecipeUser'
  }],
  isPublic: {
    type: Boolean,
    default: false
  },
  aiSuggestions: {
    substitutes: [String],
    pairingWines: [String],
    tips: [String]
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

recipeSchema.index({ name: 'text', description: 'text', tags: 'text', cuisineType: 'text' });
recipeSchema.index({ owner: 1, createdAt: -1 });

export const Recipe = mongoose.model('Recipe', recipeSchema);
