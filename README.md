# 🍳 RecipeHub - Recipe Management System

A comprehensive recipe management platform with multi-user support, AI-powered features, and social sharing capabilities. Built with Node.js/Express/Mongoose backend and Next.js/Shadcn frontend.

## 🌟 Features

### Core Features
- ✅ **Recipe Management**: Create, edit, delete recipes with comprehensive metadata
- ✅ **Status Tagging**: Mark recipes as "favorite", "to-try", or "made-before"
- ✅ **Advanced Search**: Find recipes by name, ingredient, cuisine type, and preparation time
- ✅ **Multi-User Support**: User authentication and profile management
- ✅ **Social Sharing**: Share recipes with specific users or make them public
- ✅ **Community Features**: Follow users and discover recipes from people you follow

### AI-Powered Features
- 🤖 **Ingredient Substitutes**: AI suggestions for ingredient alternatives
- 🤖 **Wine Pairings**: Automated wine pairing recommendations by cuisine type
- 🤖 **Cooking Tips**: Personalized cooking advice based on recipe
- 🤖 **Recipe Improvements**: AI-suggested enhancements to recipes

### Extra Features
- ⭐ **Recipe Ratings & Reviews**: Rate and comment on recipes
- 👥 **User Profiles**: Create profiles, follow other users, build reputation
- 🌍 **Public Recipe Discovery**: Browse and discover public recipes
- 📱 **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- 🎨 **Modern UI**: Built with Shadcn components and Tailwind CSS
- 🔐 **JWT Authentication**: Secure token-based auth system
- 📊 **User Statistics**: Track recipes created, favorites, followers/following
- 🔍 **Full-Text Search**: Powerful search across recipe names, descriptions, and tags

## 🛠️ Tech Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT + bcryptjs
- **Class-based Architecture**: All controllers and services use class-based patterns

### Frontend
- **Framework**: Next.js 14
- **UI Components**: Shadcn/ui
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **HTTP Client**: Axios
- **Form Handling**: React Hook Form
- **Form Validation**: Zod

## 📋 Prerequisites

- Node.js 18.x or higher
- MongoDB 6.0 or higher (local or cloud)
- npm or yarn

## 🚀 Installation

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file with your configuration:
```env
MONGO_URI=mongodb://localhost:27017/recipe-manager
JWT_SECRET=your-secret-key-change-in-production
PORT=5000
NODE_ENV=development
```

4. Start MongoDB:
```bash
# On Windows
mongod

# On macOS
brew services start mongodb-community

# On Linux
sudo systemctl start mongod
```

5. Start the backend server:
```bash
npm run dev
# or
npm start
```

The API will be available at `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env.local` file:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

4. Start the development server:
```bash
npm run dev
```

The frontend will be available at `http://localhost:3000`

## 📚 API Documentation

### Authentication Endpoints

#### Register
```
POST /api/auth/register
Body: { username, email, password }
```

#### Login
```
POST /api/auth/login
Body: { email, password }
Response: { user, token }
```

### User Endpoints

#### Get Profile
```
GET /api/users/profile
Headers: Authorization: Bearer {token}
```

#### Update Profile
```
PUT /api/users/profile
Headers: Authorization: Bearer {token}
Body: { username?, bio?, avatar?, preferences? }
```

#### Get Public Profile
```
GET /api/users/:userId/public
```

#### Follow User
```
POST /api/users/:userId/follow
Headers: Authorization: Bearer {token}
```

### Recipe Endpoints

#### Create Recipe
```
POST /api/recipes
Headers: Authorization: Bearer {token}
Body: {
  name, description, ingredients, instructions,
  cuisineType, preparationTime, cookingTime,
  servings?, difficulty?, tags?, image?, nutritionInfo?
}
```

#### Get Recipes
```
GET /api/recipes?page=1&limit=10&status=favorite&cuisineType=Italian&preparationTime=30
Headers: Authorization: Bearer {token}
```

#### Get Recipe by ID
```
GET /api/recipes/:id
Headers: Authorization: Bearer {token}
```

#### Update Recipe
```
PUT /api/recipes/:id
Headers: Authorization: Bearer {token}
Body: { name?, description?, ... all fields optional }
```

#### Delete Recipe
```
DELETE /api/recipes/:id
Headers: Authorization: Bearer {token}
```

#### Search Recipes
```
GET /api/recipes/search?query=pasta&cuisineType=Italian&preparationTime=30
Headers: Authorization: Bearer {token}
```

#### Add Rating
```
POST /api/recipes/:id/rate
Headers: Authorization: Bearer {token}
Body: { rating (1-5), review? }
```

#### Get AI Suggestions
```
GET /api/recipes/:id/ai-suggestions
Headers: Authorization: Bearer {token}
Response: { improvements, tips, substitutes, wines }
```

### Sharing Endpoints

#### Share Recipe
```
POST /api/recipes/:id/share
Headers: Authorization: Bearer {token}
Body: { userIds?, permission (view|edit|admin)?, isPublic? }
```

#### Get Shared With Me
```
GET /api/shared-with-me?page=1&limit=10
Headers: Authorization: Bearer {token}
```

#### Get Public Recipes
```
GET /api/public-recipes?page=1&limit=10&cuisineType=Italian
```

#### Get Recipes From Following
```
GET /api/recipes-from-following?page=1&limit=10
Headers: Authorization: Bearer {token}
```

## 🎯 Usage Examples

### Creating a Recipe

```bash
curl -X POST http://localhost:5000/api/recipes \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Spaghetti Carbonara",
    "description": "Classic Italian pasta dish",
    "cuisineType": "Italian",
    "preparationTime": 10,
    "cookingTime": 20,
    "servings": 4,
    "difficulty": "medium",
    "ingredients": [
      {"name": "spaghetti", "quantity": "400", "unit": "g"},
      {"name": "bacon", "quantity": "200", "unit": "g"},
      {"name": "eggs", "quantity": "4", "unit": ""}
    ],
    "instructions": [
      "Cook spaghetti in salted water",
      "Fry bacon until crispy",
      "Mix eggs with parmesan",
      "Combine everything"
    ],
    "tags": ["Italian", "Pasta", "Quick"]
  }'
```

### Searching Recipes

```bash
curl -X GET "http://localhost:5000/api/recipes/search?query=pasta&cuisineType=Italian&preparationTime=30" \
  -H "Authorization: Bearer YOUR_TOKEN"
```

## 📦 Project Structure

```
recipe/
├── backend/
│   ├── src/
│   │   ├── controllers/     # Request handlers
│   │   │   ├── UserController.js
│   │   │   ├── RecipeController.js
│   │   │   └── ShareController.js
│   │   ├── models/          # Database schemas
│   │   │   ├── User.js
│   │   │   ├── Recipe.js
│   │   │   └── Share.js
│   │   ├── routes/          # API routes
│   │   ├── middleware/      # Express middleware
│   │   ├── services/        # Business logic
│   │   │   └── AIService.js
│   │   └── utils/           # Utilities
│   │       └── AuthUtil.js
│   ├── server.js            # Entry point
│   ├── package.json
│   └── .env
│
└── frontend/
    ├── app/
    │   ├── page.jsx         # Home page
    │   ├── layout.jsx       # Root layout
    │   ├── globals.css      # Global styles
    │   ├── auth/
    │   │   ├── login.jsx
    │   │   └── register.jsx
    │   ├── dashboard/
    │   │   └── page.jsx
    │   └── recipes/
    │       ├── page.jsx
    │       └── [id]/
    │           └── page.jsx
    ├── components/          # Reusable components
    ├── lib/                 # Utilities
    │   ├── api.js          # API client
    │   └── utils.js
    ├── store/              # State management
    │   └── useStore.js
    ├── styles/
    ├── next.config.js
    ├── tailwind.config.js
    ├── package.json
    └── .env.local
```

## 🌐 Deployment

### Deploy Backend to Vercel

1. Create a Vercel account and install Vercel CLI
2. Deploy MongoDB to MongoDB Atlas (cloud)
3. Update environment variables in Vercel dashboard
4. Deploy:
```bash
cd backend
vercel
```

### Deploy Frontend to Vercel

```bash
cd frontend
vercel
```

Update `NEXT_PUBLIC_API_URL` to point to your deployed backend.

### Deploy with Docker

Create `Dockerfile` for backend:
```dockerfile
FROM node:18
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 5000
CMD ["npm", "start"]
```

Build and run:
```bash
docker build -t recipe-backend .
docker run -p 5000:5000 -e MONGO_URI=your_mongo_uri recipe-backend
```

## 🔒 Security Considerations

- Change `JWT_SECRET` in production to a strong random string
- Use environment variables for sensitive data
- Implement rate limiting for production
- Add CORS restrictions to known domains only
- Hash passwords using bcryptjs (already implemented)
- Validate and sanitize all inputs
- Use HTTPS in production

## 📝 Future Enhancements

- Image upload for recipes
- Real-time notifications
- Advanced AI with OpenAI integration
- Recipe meal planning
- Shopping list generation
- Mobile app
- Dark mode
- Multi-language support
- Recipe export (PDF, print)
- Equipment requirements
- Cost per serving calculation

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the MIT License.

## 📞 Support

For issues and questions, please create an issue in the repository.

## 👨‍💻 Author

Created with ❤️ for food enthusiasts

---

**Live Demo**: Coming soon!
**GitHub**: [Your GitHub URL]

Happy cooking! 🍳👨‍🍳
