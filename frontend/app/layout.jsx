import React from 'react';
import AuthProvider from '@/components/AuthProvider';
import './globals.css';

export const metadata = {
  title: 'RecipeHub - Discover and Share Recipes',
  description: 'A community platform for recipe sharing, tagging, and discovery',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body>
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
