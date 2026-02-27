@echo off
REM RecipeHub - Quick Start Setup Script for Windows
REM This script will help you get the RecipeHub app running locally

echo.
echo 🍳 RecipeHub - Quick Start Setup
echo ==================================
echo.

REM Check for Node.js
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Node.js is not installed. Please install from https://nodejs.org/
    exit /b 1
)

for /f "tokens=*" %%i in ('node --version') do set NODE_VERSION=%%i
echo ✅ Node.js %NODE_VERSION% is installed

REM Check for MongoDB
where mongod >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo.
    echo ⚠️  MongoDB is not detected in PATH
    echo.
    echo Please either:
    echo 1. Install MongoDB from https://www.mongodb.com/try/download/community
    echo 2. Or use Docker: docker run -d -p 27017:27017 --name mongodb mongo:6
    echo.
    set /p IS_INSTALLED="Have you installed/started MongoDB? (y/n): "
    if /i not "%IS_INSTALLED%"=="y" exit /b 1
) else (
    echo ✅ MongoDB is installed
)

echo.
echo Setting up Backend...
echo ====================
cd backend

if not exist "node_modules" (
    echo 📦 Installing backend dependencies...
    call npm install
) else (
    echo ✅ Backend dependencies already installed
)

if not exist ".env" (
    echo 📝 Creating .env file...
    (
        echo MONGO_URI=mongodb://localhost:27017/recipe-manager
        echo JWT_SECRET=your-secret-key-change-in-production
        echo PORT=5000
        echo NODE_ENV=development
    ) > .env
    echo ✅ Created .env file
) else (
    echo ✅ .env file already exists
)

echo.
echo 🚀 Starting Backend Server...
echo Start in a new terminal with: npm run dev
echo Backend will run on: http://localhost:5000
echo.

cd ..
cd frontend

if not exist "node_modules" (
    echo 📦 Installing frontend dependencies...
    call npm install
) else (
    echo ✅ Frontend dependencies already installed
)

if not exist ".env.local" (
    echo 📝 Creating .env.local file...
    (
        echo NEXT_PUBLIC_API_URL=http://localhost:5000/api
    ) > .env.local
    echo ✅ Created .env.local file
) else (
    echo ✅ .env.local file already exists
)

echo.
echo 🚀 Starting Frontend Server...
echo Frontend will run on: http://localhost:3000
echo.
echo Run this in the frontend directory: npm run dev
echo.

pause
