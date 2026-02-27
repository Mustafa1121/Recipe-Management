export class AIService {
  static async generateSubstitutes(ingredients) {
    // Mock AI service - in production, integrate with OpenAI or similar
    const substitutions = {
      'butter': ['oil', 'coconut oil', 'applesauce'],
      'sugar': ['honey', 'maple syrup', 'agave'],
      'milk': ['almond milk', 'oat milk', 'coconut milk'],
      'egg': ['flax egg', 'applesauce', 'banana'],
      'flour': ['almond flour', 'coconut flour', 'oat flour'],
      'chicken': ['tofu', 'tempeh', 'seitan'],
      'beef': ['plant-based meat', 'mushrooms', 'lentils'],
      'rice': ['quinoa', 'couscous', 'bulgur']
    };

    const subs = [];
    ingredients.forEach(ing => {
      const lowerIng = ing.name.toLowerCase();
      if (substitutions[lowerIng]) {
        subs.push(...substitutions[lowerIng]);
      }
    });

    return [...new Set(subs)];
  }

  static async generatePairingWines(cuisineType) {
    // Mock wine pairing suggestions
    const pairings = {
      'Italian': ['Chianti', 'Barolo', 'Pinot Grigio'],
      'French': ['Bordeaux', 'Burgundy', 'Champagne'],
      'Spanish': ['Rioja', 'Tempranillo', 'Albariño'],
      'Asian': ['Riesling', 'Sauvignon Blanc', 'Sake'],
      'Mexican': ['Pinot Grigio', 'Sauvignon Blanc', 'Dos Equis'],
      'American': ['California Cabernet', 'Oregon Pinot Noir', 'Chardonnay'],
      'Indian': ['Riesling', 'Gewürztraminer', 'Beer'],
      'Middle Eastern': ['Sauvignon Blanc', 'White Burgundy', 'Arak']
    };

    return pairings[cuisineType] || ['Pinot Grigio', 'Chardonnay', 'Sauvignon Blanc'];
  }

  static async generateCookingTips(recipeData) {
    // AI-powered cooking tips based on recipe
    const tips = [
      `Prep all ingredients (mise en place) before starting to cook`,
      `Cook at room temperature ingredients for better results`,
      `Don\'t overcrowd the pan - give ingredients space to cook`,
      `Taste as you go and adjust seasonings`,
      `Let meat rest after cooking for better texture`,
      `Use fresh herbs when possible for better flavor`,
      `Keep a kitchen towel handy to handle hot items safely`,
      `Practice proper knife techniques for even cooking`,
      `Invest in quality cookware for better heat distribution`,
      `Keep your workspace organized to avoid mistakes`
    ];

    return tips.slice(0, 3);
  }

  static async suggestRecipeImprovement(recipe) {
    // AI suggestions for improving recipes
    const suggestions = [];

    if (!recipe.image) {
      suggestions.push('Add a recipe image to make it more appealing');
    }

    if (recipe.ingredients.length < 5) {
      suggestions.push('Consider adding more ingredients for complexity');
    }

    if (recipe.instructions.length < 3) {
      suggestions.push('Add more detailed step-by-step instructions');
    }

    if (!recipe.nutritionInfo.calories) {
      suggestions.push('Add nutritional information for health-conscious cooks');
    }

    if (recipe.tags.length === 0) {
      suggestions.push('Add tags like dietary restrictions or meal types');
    }

    return suggestions;
  }
}
