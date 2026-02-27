#!/bin/bash

# RecipeHub - Quick Start Setup Script
# This script will help you get the RecipeHub app running locally

set -e

echo "🍳 RecipeHub - Quick Start Setup"
echo "=================================="
echo ""

# Check for Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ from https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js $(node --version) is installed"

# Check for MongoDB
if ! command -v mongod &> /dev/null; then
    echo "⚠️  MongoDB is not installed. ⚠️"
    echo ""
    echo "Please install MongoDB from https://www.mongodb.com/try/download/community"
    echo "Or you can run MongoDB with Docker:"
    echo "  docker run -d -p 27017:27017 --name mongodb mongo:6"
    echo ""
    read -p "Have you installed/started MongoDB? (y/n) " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        exit 1
    fi
else
    echo "✅ MongoDB is installed"
fi

echo ""
echo "Setting up Backend..."
echo "===================="

# Backend setup
cd backend

if [ ! -d "node_modules" ]; then
    echo "📦 Installing backend dependencies..."
    npm install
else
    echo "✅ Backend dependencies already installed"
fi

# Create .env if it doesn't exist
if [ ! -f ".env" ]; then
    echo "📝 Creating .env file..."
    cat > .env << EOF
MONGO_URI=mongodb://localhost:27017/recipe-manager
JWT_SECRET=your-secret-key-change-in-production
PORT=5000
NODE_ENV=development
EOF
    echo "✅ Created .env file"
else
    echo "✅ .env file already exists"
fi

echo ""
echo "Starting Backend Server... (keep this terminal open)"
echo "=================================================="
echo "Backend will run on: http://localhost:5000"
echo "Press Ctrl+C to stop"
echo ""

# Start backend in background
npm run dev &
BACKEND_PID=$!

# Give backend time to start
sleep 3

echo ""
echo "Setting up Frontend..."
echo "====================="

# Frontend setup
cd ../frontend

if [ ! -d "node_modules" ]; then
    echo "📦 Installing frontend dependencies..."
    npm install
else
    echo "✅ Frontend dependencies already installed"
fi

# Create .env.local if it doesn't exist
if [ ! -f ".env.local" ]; then
    echo "📝 Creating .env.local file..."
    cat > .env.local << EOF
NEXT_PUBLIC_API_URL=http://localhost:5000/api
EOF
    echo "✅ Created .env.local file"
else
    echo "✅ .env.local file already exists"
fi

echo ""
echo "Starting Frontend Server..."
echo "==========================="
echo "Frontend will run on: http://localhost:3000"
echo ""

# Start frontend
npm run dev

# Cleanup on exit
trap "kill $BACKEND_PID" EXIT
