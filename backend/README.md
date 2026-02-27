# RecipeHub Backend API

Express.js + MongoDB + Mongoose API for the RecipeHub recipe management system.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- MongoDB 6.0+

### Installation

```bash
npm install
```

### Configuration

Create a `.env` file in the root directory:

```env
MONGO_URI=mongodb://localhost:27017/recipe-manager
JWT_SECRET=your-very-secret-key-change-this-in-production
PORT=5000
NODE_ENV=development
```

### Running

**Development mode with hot reload:**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

The API will start on `http://localhost:5000`

## 🏗️ Architecture

### Class-Based Design

All controllers and services use class-based architecture:

```javascript
// Controllers
export class UserController {
  static async register(req, res) { ... }
  static async login(req, res) { ... }
}

// Services
export class AIService {
  static async generateSubstitutes(ingredients) { ... }
  static async generatePairingWines(cuisineType) { ... }
}

// Utils
export class AuthUtil {
  static hashPassword(password) { ... }
  static generateToken(userId) { ... }
}
```

### Models

#### User Model
- username, email, password (hashed)
- avatar, bio
- followers/following relationships
- user preferences (cuisine, dietary restrictions, theme)

#### Recipe Model
- Basic info: name, description, cuisineType
- Ingredients: array with name, quantity, unit
- Instructions: step-by-step directions
- Metadata: prep/cook time, servings, difficulty
- Status: favorite, to-try, made-before
- Ratings: user reviews with ratings
- AI Suggestions: substitutes, wines, tips
- Sharing: sharedWith array, isPublic flag

#### Share Model
- Links recipes with shared users
- Tracks sharing permissions (view, edit, admin)

## 📚 Available Scripts

- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon
- `npm run build` - Prepare for production

## 🔌 API Routes

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login

### Users
- `GET /api/users/profile` - Get authenticated user profile
- `PUT /api/users/profile` - Update user profile
- `GET /api/users/:userId/public` - Get public user profile
- `POST /api/users/:userId/follow` - Follow a user
- `POST /api/users/:userId/unfollow` - Unfollow a user

### Recipes
- `POST /api/recipes` - Create new recipe
- `GET /api/recipes` - Get user's recipes with filters
- `GET /api/recipes/:id` - Get specific recipe
- `PUT /api/recipes/:id` - Update recipe
- `DELETE /api/recipes/:id` - Delete recipe
- `GET /api/recipes/search` - Search recipes
- `POST /api/recipes/:id/rate` - Add/update rating
- `GET /api/recipes/:id/ai-suggestions` - Get AI suggestions

### Sharing
- `POST /api/recipes/:id/share` - Share recipe
- `POST /api/recipes/:id/unshare` - Unshare recipe
- `GET /api/shared-with-me` - Get shared recipes
- `GET /api/public-recipes` - Get public recipes
- `GET /api/recipes-from-following` - Get recipes from followed users

## 🤖 AI Features

### Ingredient Substitutes
Provides alternative ingredients based on dietary restrictions and preferences:
- Butter → oil, coconut oil, applesauce
- Sugar → honey, maple syrup, agave
- And more...

### Wine Pairings
Suggests wines based on cuisine type:
- Italian → Chianti, Barolo, Pinot Grigio
- French → Bordeaux, Burgundy, Champagne
- Asian → Riesling, Sauvignon Blanc, Sake
- etc.

### Cooking Tips
Generates personalized tips based on recipe complexity and techniques.

### Recipe Improvements
Suggests enhancements like adding images, detailed instructions, nutritional info, etc.

## 🔐 Authentication

Uses JWT (JSON Web Tokens) for stateless authentication:

1. User registers/logs in
2. Server returns JWT token
3. Client includes token in `Authorization: Bearer {token}` header
4. Middleware verifies token and attaches user to request

## 📊 Database Queries

### Full-Text Search

Recipes support full-text search across:
- Recipe name
- Description
- Tags
- Cuisine type

Example:
```javascript
const recipes = await Recipe.find(
  { $text: { $search: "pasta carbonara" } },
  { score: { $meta: "textScore" } }
).sort({ score: { $meta: "textScore" } });
```

### Filtering

Get recipes with filters:
- Status (favorite, to-try, made-before)
- Cuisine type
- Preparation time
- Difficulty level

## 🧪 Testing the API

### Using cURL

```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "chef123",
    "email": "chef@example.com",
    "password": "secure123"
  }'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "chef@example.com",
    "password": "secure123"
  }'

# Create recipe (replace TOKEN)
curl -X POST http://localhost:5000/api/recipes \
  -H "Authorization: Bearer TOKEN" \
  -H "Content-Type: application/json" \
  -d '{...recipe data...}'
```

### Using Postman

1. Import the API routes into Postman
2. Create environment variables for `token` and `baseUrl`
3. Use `{{baseUrl}}` and `{{token}}` in requests

## 📦 Dependencies

- **express** - Web framework
- **mongoose** - MongoDB ODM
- **bcryptjs** - Password hashing
- **jsonwebtoken** - JWT authentication
- **cors** - Cross-origin resource sharing
- **dotenv** - Environment variables

## 🚨 Error Handling

The API returns consistent error responses:

```json
{
  "error": "Error message describing what went wrong"
}
```

Status codes:
- `200` - Success
- `201` - Created
- `400` - Bad request
- `401` - Authentication required
- `403` - Permission denied
- `404` - Not found
- `500` - Server error

## 📈 Performance Considerations

- Indexed queries on frequently searched fields
- Pagination for list endpoints
- Text indexing for search functionality
- Population of references only when needed

## 🔮 Future Enhancements

- WebSocket support for real-time updates
- Image upload with cloud storage
- Advanced caching with Redis
- Rate limiting
- API versioning
- Comprehensive API documentation (Swagger/OpenAPI)

---

Happy cooking! 👨‍🍳
