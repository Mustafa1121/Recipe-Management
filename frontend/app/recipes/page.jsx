'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Button from '@/components/Button';
import Card, { CardContent } from '@/components/Card';
import Badge from '@/components/Badge';
import Input from '@/components/Input';
import { shareAPI, recipeAPI } from '@/lib/api';

export default function Recipes() {
  const router = useRouter();
  const [recipes, setRecipes] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [pagination, setPagination] = useState({ page: 1, limit: 12, total: 0 });
  const [filters, setFilters] = useState({
    query: '',
    cuisineType: '',
    preparationTime: '',
  });

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/auth/login');
      return;
    }
    loadRecipes();
  }, [filters, pagination.page, router]);

  const loadRecipes = async () => {
    try {
      setIsLoading(true);
      const response = filters.query
        ? await recipeAPI.searchRecipes({ ...filters, page: pagination.page, limit: pagination.limit })
        : await shareAPI.getPublicRecipes({ ...filters, page: pagination.page, limit: pagination.limit });

      setRecipes(response.data.recipes);
      setPagination(response.data.pagination);
    } catch (error) {
      console.error('Failed to load recipes:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters({ ...filters, [name]: value });
    setPagination({ ...pagination, page: 1 });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <nav className="bg-white shadow-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center gap-2">
              <span className="text-2xl">🍳</span>
              <span className="text-xl font-bold">RecipeHub</span>
            </Link>
            <div className="flex gap-4">
              <Link href="/auth/login">
                <Button variant="outline">Login</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Filters */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold mb-6">Browse Recipes</h1>

        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <Input
            placeholder="Search recipes..."
            name="query"
            value={filters.query}
            onChange={handleFilterChange}
          />
          <select
            name="cuisineType"
            value={filters.cuisineType}
            onChange={handleFilterChange}
            className="px-4 py-2 border rounded-md"
          >
            <option value="">All Cuisines</option>
            <option value="Italian">Italian</option>
            <option value="French">French</option>
            <option value="Asian">Asian</option>
            <option value="Mexican">Mexican</option>
            <option value="Indian">Indian</option>
            <option value="American">American</option>
            <option value="Spanish">Spanish</option>
          </select>
          <select
            name="preparationTime"
            value={filters.preparationTime}
            onChange={handleFilterChange}
            className="px-4 py-2 border rounded-md"
          >
            <option value="">Any Prep Time</option>
            <option value="15">Under 15 mins</option>
            <option value="30">Under 30 mins</option>
            <option value="60">Under 1 hour</option>
            <option value="120">Under 2 hours</option>
          </select>
          <Button onClick={() => { setFilters({ query: '', cuisineType: '', preparationTime: '' }); setPagination({ ...pagination, page: 1 }); }}>
            Clear Filters
          </Button>
        </div>

        {/* Recipes Grid */}
        {isLoading ? (
          <div className="text-center py-8">Loading recipes...</div>
        ) : (
          <>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {recipes.map((recipe) => (
                <Link key={recipe._id} href={`/recipes/${recipe._id}`}>
                  <Card className="hover:shadow-lg transition cursor-pointer h-full">
                    <CardContent>
                      <div className="aspect-square bg-gradient-to-br from-orange-100 to-red-100 rounded-md mb-4 flex items-center justify-center text-4xl">
                        🍽️
                      </div>
                      <h3 className="font-bold text-lg mb-2">{recipe.name}</h3>
                      <p className="text-gray-600 text-sm mb-3 line-clamp-2">{recipe.description}</p>

                      <div className="flex gap-2 mb-4 flex-wrap">
                        <Badge variant={recipe.status}>{recipe.status}</Badge>
                        <Badge variant="default">{recipe.cuisineType}</Badge>
                      </div>

                      <div className="text-sm text-gray-600 space-y-1">
                        <p>⏱️ {recipe.preparationTime + recipe.cookingTime} mins</p>
                        <p>👥 {recipe.servings} servings</p>
                        <p>👨‍🍳 by {recipe.owner?.username}</p>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>

            {/* Pagination */}
            {pagination.pages > 1 && (
              <div className="flex justify-center gap-2 mb-8">
                <Button
                  variant="outline"
                  disabled={pagination.page === 1}
                  onClick={() => setPagination({ ...pagination, page: pagination.page - 1 })}
                >
                  Previous
                </Button>
                {Array.from({ length: pagination.pages }, (_, i) => (
                  <Button
                    key={i + 1}
                    variant={pagination.page === i + 1 ? 'default' : 'outline'}
                    onClick={() => setPagination({ ...pagination, page: i + 1 })}
                  >
                    {i + 1}
                  </Button>
                ))}
                <Button
                  variant="outline"
                  disabled={pagination.page === pagination.pages}
                  onClick={() => setPagination({ ...pagination, page: pagination.page + 1 })}
                >
                  Next
                </Button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
