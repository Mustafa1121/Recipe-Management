'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import Button from '@/components/Button';
import Card, { CardContent, CardHeader, CardTitle } from '@/components/Card';
import Badge from '@/components/Badge';
import Modal from '@/components/Modal';
import Input from '@/components/Input';
import { recipeAPI, shareAPI } from '@/lib/api';

export default function RecipeDetail() {
  const params = useParams();
  const router = useRouter();
  const { id } = params;
  const [recipe, setRecipe] = useState(null);
  const [aiSuggestions, setAiSuggestions] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [rating, setRating] = useState(0);
  const [review, setReview] = useState('');
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [shareEmail, setShareEmail] = useState('');
  const [shareError, setShareError] = useState('');

  useEffect(() => {
    loadRecipe();
  }, [id]);

  const loadRecipe = async () => {
    try {
      setIsLoading(true);
      const response = await recipeAPI.getRecipeById(id);
      setRecipe(response.data);

      // Load AI suggestions
      const aiResponse = await recipeAPI.getAISuggestions(id);
      setAiSuggestions(aiResponse.data);
    } catch (error) {
      console.error('Failed to load recipe:', error);
      if (error.response?.status === 403 || error.response?.status === 404) {
        router.push('/recipes');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddRating = async (e) => {
    e.preventDefault();
    try {
      await recipeAPI.addRating(id, { rating, review });
      setRating(0);
      setReview('');
      loadRecipe();
    } catch (error) {
      console.error('Failed to add rating:', error);
    }
  };

  const handleShareRecipe = async () => {
    setShareError('');
    try {
      // In production, convert email to userId
      await shareAPI.shareRecipe(id, {
        userIds: [shareEmail], // This would need to be a real userId
        permission: 'view',
      });
      setShareEmail('');
      setIsShareModalOpen(false);
    } catch (error) {
      setShareError(error.response?.data?.error || 'Failed to share recipe');
    }
  };

  const handleMakePublic = async () => {
    try {
      await shareAPI.shareRecipe(id, { isPublic: true });
      loadRecipe();
    } catch (error) {
      console.error('Failed to make recipe public:', error);
    }
  };

  if (isLoading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  if (!recipe) {
    return <div className="min-h-screen flex items-center justify-center">Recipe not found</div>;
  }

  const averageRating = recipe.ratings.length > 0
    ? (recipe.ratings.reduce((sum, r) => sum + r.rating, 0) / recipe.ratings.length).toFixed(1)
    : 0;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <nav className="bg-white shadow-md">
        <div className="max-w-5xl mx-auto px-4 py-4">
          <Link href="/recipes" className="text-blue-600 hover:underline">← Back to Recipes</Link>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Recipe Header */}
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div className="md:col-span-2">
            <div className="aspect-video bg-gradient-to-br from-orange-100 to-red-100 rounded-lg mb-4 flex items-center justify-center text-6xl">
              🍽️
            </div>
            <h1 className="text-4xl font-bold mb-4">{recipe.name}</h1>
            <p className="text-gray-600 text-lg mb-4">{recipe.description}</p>

            <div className="flex gap-2 mb-6 flex-wrap">
              <Badge variant={recipe.status}>{recipe.status}</Badge>
              <Badge variant="default">{recipe.cuisineType}</Badge>
              <Badge variant="default">{recipe.difficulty}</Badge>
            </div>

            <div className="grid grid-cols-4 gap-4 mb-8">
              <Card>
                <CardContent className="text-center">
                  <div className="text-2xl font-bold">⏱️</div>
                  <p className="text-sm text-gray-600">{recipe.preparationTime} mins prep</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="text-center">
                  <div className="text-2xl font-bold">🔥</div>
                  <p className="text-sm text-gray-600">{recipe.cookingTime} mins cook</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="text-center">
                  <div className="text-2xl font-bold">👥</div>
                  <p className="text-sm text-gray-600">{recipe.servings} servings</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="text-center">
                  <div className="text-2xl font-bold">⭐</div>
                  <p className="text-sm text-gray-600">{averageRating} rating</p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Actions */}
          <div className="space-y-4">
            <Button onClick={() => setIsShareModalOpen(true)} className="w-full">
              📤 Share Recipe
            </Button>
            <Button onClick={handleMakePublic} variant="outline" className="w-full">
              🌍 Make Public
            </Button>

            {/* Author */}
            <Card>
              <CardContent>
                <p className="text-sm text-gray-600 mb-2">Recipe by</p>
                <p className="font-bold mb-4">{recipe.owner?.username}</p>
                <Button variant="outline" className="w-full" size="sm">
                  Follow
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Recipe Content */}
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-8">
            {/* Ingredients */}
            <Card>
              <CardHeader>
                <CardTitle>📋 Ingredients</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {recipe.ingredients.map((ing, idx) => (
                    <li key={idx} className="flex items-center">
                      <input type="checkbox" className="mr-3" />
                      <span>{ing.quantity} {ing.unit} {ing.name}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Instructions */}
            <Card>
              <CardHeader>
                <CardTitle>📝 Instructions</CardTitle>
              </CardHeader>
              <CardContent>
                <ol className="space-y-3 list-decimal pl-5">
                  {recipe.instructions.map((inst, idx) => (
                    <li key={idx} className="text-gray-700">{inst}</li>
                  ))}
                </ol>
              </CardContent>
            </Card>

            {/* Ratings */}
            <Card>
              <CardHeader>
                <CardTitle>⭐ Reviews</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleAddRating} className="mb-6 pb-6 border-b">
                  <div className="mb-4">
                    <label className="block font-medium mb-2">Your Rating</label>
                    <select
                      value={rating}
                      onChange={(e) => setRating(parseInt(e.target.value))}
                      className="w-full p-2 border rounded-md"
                      required
                    >
                      <option value="0">Select rating...</option>
                      <option value="1">1 - Poor</option>
                      <option value="2">2 - Fair</option>
                      <option value="3">3 - Good</option>
                      <option value="4">4 - Very Good</option>
                      <option value="5">5 - Excellent</option>
                    </select>
                  </div>
                  <div className="mb-4">
                    <label className="block font-medium mb-2">Your Review</label>
                    <textarea
                      value={review}
                      onChange={(e) => setReview(e.target.value)}
                      placeholder="Share your thoughts about this recipe..."
                      className="w-full p-2 border rounded-md"
                      rows="3"
                    />
                  </div>
                  <Button type="submit">Submit Review</Button>
                </form>

                {recipe.ratings.length > 0 && (
                  <div className="space-y-4">
                    {recipe.ratings.map((r, idx) => (
                      <div key={idx} className="pb-4 border-b last:border-b-0">
                        <div className="flex justify-between items-start mb-2">
                          <p className="font-medium">{r.userId?.username}</p>
                          <span className="text-yellow-500">{'⭐'.repeat(r.rating)}</span>
                        </div>
                        <p className="text-gray-600 text-sm">{r.review}</p>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* AI Suggestions */}
            {aiSuggestions && (
              <>
                {aiSuggestions.improvements.length > 0 && (
                  <Card>
                    <CardHeader>
                      <CardTitle>🤖 AI Suggestions</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {aiSuggestions.improvements.map((sugg, idx) => (
                          <li key={idx} className="text-sm text-gray-700 flex gap-2">
                            <span>✨</span>
                            <span>{sugg}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                )}

                {aiSuggestions.substitutes.length > 0 && (
                  <Card>
                    <CardHeader>
                      <CardTitle>🔄 Ingredient Substitutes</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {aiSuggestions.substitutes.map((sub, idx) => (
                          <li key={idx} className="text-sm text-gray-700">• {sub}</li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                )}

                {aiSuggestions.wines.length > 0 && (
                  <Card>
                    <CardHeader>
                      <CardTitle>🍷 Wine Pairings</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {aiSuggestions.wines.map((wine, idx) => (
                          <li key={idx} className="text-sm text-gray-700">• {wine}</li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                )}

                {aiSuggestions.tips.length > 0 && (
                  <Card>
                    <CardHeader>
                      <CardTitle>💡 Cooking Tips</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {aiSuggestions.tips.map((tip, idx) => (
                          <li key={idx} className="text-sm text-gray-700">• {tip}</li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                )}
              </>
            )}

            {/* Nutrition Info */}
            {recipe.nutritionInfo?.calories && (
              <Card>
                <CardHeader>
                  <CardTitle>🥗 Nutrition</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                  <p>Calories: {recipe.nutritionInfo.calories}</p>
                  <p>Protein: {recipe.nutritionInfo.protein}g</p>
                  <p>Carbs: {recipe.nutritionInfo.carbs}g</p>
                  <p>Fat: {recipe.nutritionInfo.fat}g</p>
                </CardContent>
              </Card>
            )}

            {/* Tags */}
            {recipe.tags.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>🏷️ Tags</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-wrap gap-2">
                  {recipe.tags.map((tag, idx) => (
                    <Badge key={idx} variant="default">{tag}</Badge>
                  ))}
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>

      {/* Share Modal */}
      <Modal
        isOpen={isShareModalOpen}
        onClose={() => setIsShareModalOpen(false)}
        title="Share Recipe"
      >
        <div className="space-y-4">
          {shareError && (
            <div className="bg-red-100 text-red-700 p-3 rounded-md text-sm">
              {shareError}
            </div>
          )}
          <Input
            placeholder="User email or username"
            value={shareEmail}
            onChange={(e) => setShareEmail(e.target.value)}
          />
          <div className="flex gap-2">
            <Button onClick={handleShareRecipe} className="flex-1">
              Share
            </Button>
            <Button variant="outline" onClick={() => setIsShareModalOpen(false)}>
              Cancel
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
