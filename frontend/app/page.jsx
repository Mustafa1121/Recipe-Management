'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Button from '@/components/Button';
import Card, { CardContent } from '@/components/Card';
import { useAuthStore } from '@/store/useStore';

export default function Home() {
  const { user } = useAuthStore();
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50">
      {/* Navigation */}
      <nav className="bg-white shadow-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🍳</span>
              <span className="text-xl font-bold text-gray-900">RecipeHub</span>
            </div>
            <div className="flex gap-4">
              {isClient && user ? (
                <>
                  <Link href="/dashboard">
                    <Button variant="outline">Dashboard</Button>
                  </Link>
                  <Link href="/recipes">
                    <Button>Browse Recipes</Button>
                  </Link>
                </>
              ) : (
                <>
                  <Link href="/auth/login">
                    <Button variant="outline">Login</Button>
                  </Link>
                  <Link href="/auth/register">
                    <Button>Sign Up</Button>
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Welcome to RecipeHub
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Discover, create, and share amazing recipes with our community
          </p>
          <div className="flex gap-4 justify-center">
            {isClient && user ? (
              <>
                <Link href="/dashboard">
                  <Button size="lg">My Dashboard</Button>
                </Link>
                <Link href="/recipes">
                  <Button size="lg" variant="outline">Browse Recipes</Button>
                </Link>
              </>
            ) : (
              <>
                <Link href="/auth/register">
                  <Button size="lg">Get Started</Button>
                </Link>
                <Link href="/auth/login">
                  <Button size="lg" variant="outline">Explore Recipes</Button>
                </Link>
              </>
            )}
          </div>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <Card>
            <CardContent>
              <div className="text-4xl mb-4">📝</div>
              <h3 className="text-xl font-bold mb-2">Create Recipes</h3>
              <p className="text-gray-600">
                Add recipes with ingredients, instructions, and metadata
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent>
              <div className="text-4xl mb-4">⭐</div>
              <h3 className="text-xl font-bold mb-2">Tag & Track</h3>
              <p className="text-gray-600">
                Mark recipes as favorites, to-try, or made-before
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent>
              <div className="text-4xl mb-4">👥</div>
              <h3 className="text-xl font-bold mb-2">Share & Follow</h3>
              <p className="text-gray-600">
                Share recipes and follow other food enthusiasts
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent>
              <div className="text-4xl mb-4">🔍</div>
              <h3 className="text-xl font-bold mb-2">Smart Search</h3>
              <p className="text-gray-600">
                Find recipes by cuisine, prep time, ingredients, and more
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent>
              <div className="text-4xl mb-4">🤖</div>
              <h3 className="text-xl font-bold mb-2">AI Suggestions</h3>
              <p className="text-gray-600">
                Get ingredient substitutes and wine pairing suggestions
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent>
              <div className="text-4xl mb-4">🌍</div>
              <h3 className="text-xl font-bold mb-2">Community</h3>
              <p className="text-gray-600">
                Join a community of passionate home cooks
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <p>&copy; 2024 RecipeHub. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
