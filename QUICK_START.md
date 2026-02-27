# 🚀 RecipeHub - Quick Start Guide (5 Minutes)

Get RecipeHub running locally in less than 5 minutes!

## ⚡ Fastest Path: Docker (Recommended)

If you have Docker Desktop installed, run this one command:

```bash
docker-compose up --build
```

Done! Access the app:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000/api
- **MongoDB**: localhost:27017

Ctrl+C to stop.

---

## 📦 Manual Setup (Windows/Mac/Linux)

### Step 1: Prerequisites (1 minute)

1. **Install Node.js 18+** from https://nodejs.org/
2. **Install MongoDB** from https://www.mongodb.com/try/download/community
   - OR run MongoDB with Docker: `docker run -d -p 27017:27017 --name mongodb mongo:6`

### Step 2: Backend Setup (2 minutes)

```bash
cd backend
npm install
npm run dev
```

Backend will start on **http://localhost:5000**

Keep this terminal open!

### Step 3: Frontend Setup (2 minutes)

In a new terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend will start on **http://localhost:3000**

---

## ✅ Testing the App

1. Open http://localhost:3000
2. Click "Sign Up"
3. Create an account with:
   - Username: `testuser`
   - Email: `test@example.com`
   - Password: `test123`
4. Click "Login"
5. Click "+ Create New Recipe"
6. Fill in recipe details and submit
7. View your recipe in the dashboard!

---

## 🔑 Credentials to Know

- **Default API URL**: http://localhost:5000/api
- **MongoDB**: localhost:27017 (no password needed for local dev)
- **JWT Secret**: Hardcoded in development (change in production!)

---

## 🐛 Troubleshooting

### "MongoDB connection failed"
- Make sure MongoDB is running: `mongod` or `docker run -d -p 27017:27017 mongo:6`

### "Port 5000 already in use"
- Change port in `backend/.env` to `5001`
- Update frontend `.env.local` to `http://localhost:5001/api`

### "Port 3000 already in use"
- Run frontend on different port: `npm run dev -- -p 3001`

### "npm ERR! ERESOLVE unable to resolve dependency tree"
- Delete `node_modules` and `package-lock.json`
- Run `npm install` again

---

## 📁 Project Files

```
recipe/
├── backend/          # Express + MongoDB API
├── frontend/         # Next.js + React UI
├── docker-compose.yml  # One-command setup
├── README.md         # Full documentation
├── DEPLOYMENT.md     # Deploy to production
└── QUICK_START.md    # This file!
```

---

## 🎯 Next Steps

### Explore Backend
```bash
# View recipes
curl http://localhost:5000/api/recipes \
  -H "Authorization: Bearer YOUR_TOKEN"

# Search recipes
curl "http://localhost:5000/api/recipes/search?query=pasta"
```

### Explore Frontend
- Browse public recipes without login
- Create account and manage your recipes
- Follow users and see their recipes
- Rate and review recipes
- Get AI suggestions

### Customize
- Modify colors in `frontend/tailwind.config.js`
- Change API endpoints in `frontend/lib/api.js`
- Add new recipe fields in `backend/src/models/Recipe.js`

---

## 🚀 Deployment

Ready to deploy? See [DEPLOYMENT.md](./DEPLOYMENT.md) for:
- Docker deployment
- Vercel (free frontend hosting)
- Railway, Render, AWS (backend options)
- Step-by-step guides for each option

---

## 📚 Documentation

- **[README.md](./README.md)** - Full project documentation
- **[backend/README.md](./backend/README.md)** - Backend API docs
- **[frontend/README.md](./frontend/README.md)** - Frontend docs
- **[DEPLOYMENT.md](./DEPLOYMENT.md)** - Production deployment guide

---

## 💡 Features Overview

### ✅ What's Included

- 📝 Full CRUD recipe management
- ⭐ Status tagging (favorite, to-try, made-before)
- 🔍 Advanced search and filtering
- 👥 Multi-user support with authentication
- 📤 Recipe sharing with other users
- 👨‍👩‍👧 Follow users and see their recipes
- 🤖 AI suggestions:
  - Ingredient substitutes
  - Wine pairings
  - Cooking tips
  - Recipe improvements
- ⭐ Recipe ratings and reviews
- 🌍 Public recipe discovery
- 📊 User statistics dashboard

---

## 🎨 Tech Stack

**Backend**: Node.js + Express + MongoDB + Mongoose
**Frontend**: Next.js + React + Tailwind CSS + Shadcn UI

---

## ❓ FAQ

**Q: Can I use MongoDB Atlas instead of local MongoDB?**
A: Yes! Get a free MongoDB Atlas account and update `MONGO_URI` in `backend/.env`

**Q: How do I change the API URL in production?**
A: Update `NEXT_PUBLIC_API_URL` in `frontend/.env.local` or in your hosting platform's environment variables.

**Q: Can I add more features?**
A: Of course! The code is modular and easy to extend. Check the README files for guidance.

**Q: How do I deploy this?**
A: See [DEPLOYMENT.md](./DEPLOYMENT.md) - Choose from Docker, Vercel, Railway, AWS, or your favorite platform.

---

## 🆘 Need Help?

1. Check the error in your terminal
2. Review the [README.md](./README.md) for detailed docs
3. Check backend logs: `backend` terminal
4. Check frontend logs: `frontend` terminal
5. Verify MongoDB is running: `mongod` command or Docker

---

## 🎉 That's It!

You now have a fully functional recipe management app!

- Create recipes ✅
- Share with friends ✅
- Get AI suggestions ✅
- Rate and review ✅
- Build community ✅

Happy cooking! 🍳👨‍🍳

---

**Questions?** Read the full [README.md](./README.md) or check individual backend/frontend READMEs.

**Ready to deploy?** See [DEPLOYMENT.md](./DEPLOYMENT.md)
