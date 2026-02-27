import mongoose from 'mongoose';

const shareSchema = new mongoose.Schema({
  recipe: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Recipe',
    required: true
  },
  sharedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'RecipeUser',
    required: true
  },
  sharedWith: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'RecipeUser'
  }],
  permission: {
    type: String,
    enum: ['view', 'edit', 'admin'],
    default: 'view'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

export const Share = mongoose.model('Share', shareSchema);
