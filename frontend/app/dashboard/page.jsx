'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Button from '@/components/Button';
import Card, { CardContent, CardHeader, CardTitle } from '@/components/Card';
import Badge from '@/components/Badge';
import Input from '@/components/Input';
import Modal from '@/components/Modal';
import { recipeAPI, authAPI } from '@/lib/api';
import { useAuthStore, useRecipeStore } from '@/store/useStore';

export default function Dashboard() {
  const router = useRouter();
  const { user, setUser, logout } = useAuthStore();
  const { recipes, setRecipes } = useRecipeStore();
  const [stats, setStats] = useState({ recipes: 0, favorites: 0, followers: 0, following: 0 });
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    cuisineType: 'Italian',
    preparationTime: 15,
    cookingTime: 30,
    servings: 4,
    difficulty: 'medium',
    ingredients: [{ name: '', quantity: '', unit: '' }],
    instructions: [''],
    tags: [],
  });

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/auth/login');
      return;
    }

    loadProfile();
    loadRecipes();
  }, []);

  const loadProfile = async () => {
    try {
      const response = await authAPI.getProfile();
      const userData = response.data;
      setUser(userData.user);
      setStats(userData.stats);
    } catch (error) {
      console.error('Failed to load profile:', error);
      localStorage.removeItem('token');
      router.push('/auth/login');
    }
  };

  const loadRecipes = async () => {
    try {
      const response = await recipeAPI.getRecipes({ page: 1, limit: 6 });
      setRecipes(response.data.recipes);
    } catch (error) {
      console.error('Failed to load recipes:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  const handleAddIngredient = () => {
    setFormData({
      ...formData,
      ingredients: [...formData.ingredients, { name: '', quantity: '', unit: '' }],
    });
  };

  const handleAddInstruction = () => {
    setFormData({
      ...formData,
      instructions: [...formData.instructions, ''],
    });
  };

  const handleCreateRecipe = async (e) => {
    e.preventDefault();
    try {
      await recipeAPI.createRecipe(formData);
      setIsModalOpen(false);
      loadRecipes();
      setFormData({
        name: '',
        description: '',
        cuisineType: 'Italian',
        preparationTime: 15,
        cookingTime: 30,
        servings: 4,
        difficulty: 'medium',
        ingredients: [{ name: '', quantity: '', unit: '' }],
        instructions: [''],
        tags: [],
      });
    } catch (error) {
      console.error('Failed to create recipe:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🍳</span>
              <span className="text-xl font-bold">RecipeHub</span>
            </div>
            <div className="flex items-center gap-4">
              <Link href="/recipes">
                <Button variant="ghost">Browse Recipes</Button>
              </Link>
              <div className="relative group">
                <Button variant="ghost">{user?.username || 'Profile'}</Button>
                <div className="hidden group-hover:block absolute right-0 bg-white border rounded shadow-lg">
                  <Link href="/dashboard/profile">
                    <div className="px-4 py-2 hover:bg-gray-100 cursor-pointer">Profile</div>
                  </Link>
                  <div onClick={handleLogout} className="px-4 py-2 hover:bg-gray-100 cursor-pointer border-t">
                    Logout
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Stats */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="text-center">
              <div className="text-3xl font-bold text-blue-600">{stats.recipes}</div>
              <p className="text-gray-600">Recipes</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="text-center">
              <div className="text-3xl font-bold text-pink-600">{stats.favorites}</div>
              <p className="text-gray-600">Favorites</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="text-center">
              <div className="text-3xl font-bold text-green-600">{stats.followers}</div>
              <p className="text-gray-600">Followers</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="text-center">
              <div className="text-3xl font-bold text-purple-600">{stats.following}</div>
              <p className="text-gray-600">Following</p>
            </CardContent>
          </Card>
        </div>

        <div className="mb-8">
          <Button onClick={() => setIsModalOpen(true)} size="lg">
            + Create New Recipe
          </Button>
        </div>

        {/* Recipes Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recipes.map((recipe) => (
            <Link key={recipe._id} href={`/recipes/${recipe._id}`}>
              <Card className="hover:shadow-lg transition cursor-pointer h-full">
                <CardContent>
                  <div className="mb-4">
                    <div className="aspect-square bg-gray-200 rounded-md mb-4 flex items-center justify-center text-4xl">
                      🍽️
                    </div>
                    <h3 className="font-bold text-lg mb-2">{recipe.name}</h3>
                    <p className="text-gray-600 text-sm mb-2">{recipe.description}</p>
                  </div>

                  <div className="flex gap-2 mb-4 flex-wrap">
                    <Badge variant={recipe.status}>{recipe.status}</Badge>
                    <Badge variant="default">{recipe.cuisineType}</Badge>
                  </div>

                  <div className="text-sm text-gray-600 space-y-1">
                    <p>⏱️ {recipe.preparationTime + recipe.cookingTime} mins</p>
                    <p>👥 {recipe.servings} servings</p>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>

      {/* Create Recipe Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Create New Recipe"
      >
        <form onSubmit={handleCreateRecipe} className="space-y-4 max-h-[70vh] overflow-y-auto">
          <div>
            <label className="block font-medium mb-2">Recipe Name *</label>
            <Input
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g., Homemade Pasta"
            />
          </div>

          <div>
            <label className="block font-medium mb-2">Description</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Brief description of the recipe"
              className="w-full p-2 border rounded-md"
              rows="3"
            />
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block font-medium mb-2">Cuisine Type</label>
              <select
                value={formData.cuisineType}
                onChange={(e) => setFormData({ ...formData, cuisineType: e.target.value })}
                className="w-full p-2 border rounded-md"
              >
                <option>Italian</option>
                <option>French</option>
                <option>Asian</option>
                <option>Mexican</option>
                <option>Indian</option>
                <option>American</option>
                <option>Spanish</option>
              </select>
            </div>
            <div>
              <label className="block font-medium mb-2">Difficulty</label>
              <select
                value={formData.difficulty}
                onChange={(e) => setFormData({ ...formData, difficulty: e.target.value })}
                className="w-full p-2 border rounded-md"
              >
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
              </select>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <label className="block font-medium mb-2">Prep Time (mins)</label>
              <Input
                type="number"
                value={formData.preparationTime}
                onChange={(e) => setFormData({ ...formData, preparationTime: parseInt(e.target.value) })}
              />
            </div>
            <div>
              <label className="block font-medium mb-2">Cook Time (mins)</label>
              <Input
                type="number"
                value={formData.cookingTime}
                onChange={(e) => setFormData({ ...formData, cookingTime: parseInt(e.target.value) })}
              />
            </div>
            <div>
              <label className="block font-medium mb-2">Servings</label>
              <Input
                type="number"
                value={formData.servings}
                onChange={(e) => setFormData({ ...formData, servings: parseInt(e.target.value) })}
              />
            </div>
          </div>

          <div>
            <label className="block font-medium mb-2">Ingredients</label>
            {formData.ingredients.map((ing, idx) => (
              <div key={idx} className="grid grid-cols-12 gap-2 mb-2">
                <Input
                  placeholder="Ingredient"
                  value={ing.name}
                  onChange={(e) => {
                    const newIng = [...formData.ingredients];
                    newIng[idx].name = e.target.value;
                    setFormData({ ...formData, ingredients: newIng });
                  }}
                  className="col-span-6"
                />
                <Input
                  placeholder="Qty"
                  value={ing.quantity}
                  onChange={(e) => {
                    const newIng = [...formData.ingredients];
                    newIng[idx].quantity = e.target.value;
                    setFormData({ ...formData, ingredients: newIng });
                  }}
                  className="col-span-3"
                />
                <Input
                  placeholder="Unit"
                  value={ing.unit}
                  onChange={(e) => {
                    const newIng = [...formData.ingredients];
                    newIng[idx].unit = e.target.value;
                    setFormData({ ...formData, ingredients: newIng });
                  }}
                  className="col-span-3"
                />
              </div>
            ))}
            <Button type="button" variant="outline" onClick={handleAddIngredient} className="w-full">
              + Add Ingredient
            </Button>
          </div>

          <div>
            <label className="block font-medium mb-2">Instructions</label>
            {formData.instructions.map((inst, idx) => (
              <textarea
                key={idx}
                placeholder={`Step ${idx + 1}`}
                value={inst}
                onChange={(e) => {
                  const newInst = [...formData.instructions];
                  newInst[idx] = e.target.value;
                  setFormData({ ...formData, instructions: newInst });
                }}
                className="w-full p-2 border rounded-md mb-2"
                rows="2"
              />
            ))}
            <Button type="button" variant="outline" onClick={handleAddInstruction} className="w-full">
              + Add Step
            </Button>
          </div>

          <div className="flex gap-2 sticky bottom-0 bg-white pt-4 border-t">
            <Button type="submit" className="flex-1">
              Create Recipe
            </Button>
            <Button type="button" variant="outline" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
