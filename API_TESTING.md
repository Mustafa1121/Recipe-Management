# 📡 RecipeHub API Testing Guide

Quick reference for testing the RecipeHub API with curl or Postman.

## 🔑 Getting a Token

All endpoints except registration and login require a JWT token.

### 1. Register a New User

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "chef123",
    "email": "chef@example.com",
    "password": "password123"
  }'
```

**Response:**
```json
{
  "user": {
    "_id": "...",
    "username": "chef123",
    "email": "chef@example.com"
  },
  "token": "eyJhbGciOiJIUzI1NiIs..."
}
```

### 2. Login

```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "chef@example.com",
    "password": "password123"
  }'
```

Save the `token` value. You'll need it for other requests!

---

## 👤 User Endpoints

### Get Your Profile

```bash
curl -X GET http://localhost:5000/api/users/profile \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### Update Your Profile

```bash
curl -X PUT http://localhost:5000/api/users/profile \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{
    "username": "newusername",
    "bio": "Food lover and home cook",
    "avatar": "https://example.com/avatar.jpg",
    "preferences": {
      "cuisinePreferences": ["Italian", "Asian"],
      "dietaryRestrictions": ["vegetarian"]
    }
  }'
```

### Get Another User's Public Profile

```bash
curl -X GET http://localhost:5000/api/users/USER_ID/public
```

### Follow a User

```bash
curl -X POST http://localhost:5000/api/users/USER_ID/follow \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### Unfollow a User

```bash
curl -X POST http://localhost:5000/api/users/USER_ID/unfollow \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

## 🍳 Recipe Endpoints

### Create a Recipe

```bash
curl -X POST http://localhost:5000/api/recipes \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Spaghetti Carbonara",
    "description": "Classic Italian pasta dish with creamy sauce",
    "cuisineType": "Italian",
    "preparationTime": 10,
    "cookingTime": 20,
    "servings": 4,
    "difficulty": "medium",
    "ingredients": [
      {
        "name": "spaghetti",
        "quantity": "400",
        "unit": "g"
      },
      {
        "name": "bacon",
        "quantity": "200",
        "unit": "g"
      },
      {
        "name": "eggs",
        "quantity": "4",
        "unit": "whole"
      },
      {
        "name": "parmesan cheese",
        "quantity": "100",
        "unit": "g"
      }
    ],
    "instructions": [
      "Cook spaghetti in salted boiling water until al dente",
      "While pasta cooks, fry bacon until crispy",
      "Beat eggs with grated parmesan cheese",
      "Drain pasta, reserve some pasta water",
      "Mix hot pasta with crispy bacon",
      "Add egg mixture quickly, tossing constantly",
      "Add pasta water if needed for creaminess",
      "Serve immediately"
    ],
    "tags": ["Italian", "Pasta", "Quick", "Creamy"],
    "nutritionInfo": {
      "calories": 450,
      "protein": 20,
      "carbs": 45,
      "fat": 18
    }
  }'
```

### Get Your Recipes

```bash
# Get all your recipes
curl -X GET http://localhost:5000/api/recipes \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"

# Get with pagination
curl -X GET "http://localhost:5000/api/recipes?page=1&limit=10" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"

# Filter by status
curl -X GET "http://localhost:5000/api/recipes?status=favorite" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"

# Filter by cuisine
curl -X GET "http://localhost:5000/api/recipes?cuisineType=Italian" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"

# Filter by prep time
curl -X GET "http://localhost:5000/api/recipes?preparationTime=30" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### Get a Single Recipe

```bash
curl -X GET http://localhost:5000/api/recipes/RECIPE_ID \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### Update a Recipe

```bash
curl -X PUT http://localhost:5000/api/recipes/RECIPE_ID \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Updated Recipe Name",
    "status": "favorite"
  }'
```

### Delete a Recipe

```bash
curl -X DELETE http://localhost:5000/api/recipes/RECIPE_ID \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### Search Recipes

```bash
# Search by name/description
curl -X GET "http://localhost:5000/api/recipes/search?query=pasta" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"

# Search with filters
curl -X GET "http://localhost:5000/api/recipes/search?query=pasta&cuisineType=Italian&preparationTime=30" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"

# Search with difficulty
curl -X GET "http://localhost:5000/api/recipes/search?query=chicken&difficulty=easy" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### Add a Rating/Review

```bash
curl -X POST http://localhost:5000/api/recipes/RECIPE_ID/rate \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{
    "rating": 5,
    "review": "Absolutely delicious! Everyone loved it."
  }'
```

### Get AI Suggestions

```bash
curl -X GET http://localhost:5000/api/recipes/RECIPE_ID/ai-suggestions \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

**Response:**
```json
{
  "improvements": [
    "Add a recipe image to make it more appealing",
    "Add nutritional information for health-conscious cooks"
  ],
  "tips": [
    "Prep all ingredients (mise en place) before starting to cook",
    "Don't overcrowd the pan - give ingredients space to cook",
    "Keep a kitchen towel handy to handle hot items safely"
  ],
  "substitutes": ["oil", "coconut oil"],
  "wines": ["Chianti", "Barolo", "Pinot Grigio"]
}
```

---

## 📤 Sharing Endpoints

### Share a Recipe with Specific Users

```bash
curl -X POST http://localhost:5000/api/recipes/RECIPE_ID/share \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{
    "userIds": ["USER_ID_1", "USER_ID_2"],
    "permission": "view"
  }'
```

### Make a Recipe Public

```bash
curl -X POST http://localhost:5000/api/recipes/RECIPE_ID/share \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{
    "isPublic": true
  }'
```

### Unshare a Recipe

```bash
curl -X POST http://localhost:5000/api/recipes/RECIPE_ID/unshare \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{
    "userId": "USER_ID"
  }'
```

### Get Recipes Shared With You

```bash
curl -X GET "http://localhost:5000/api/shared-with-me?page=1&limit=10" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### Get Public Recipes

```bash
# Get all public recipes
curl -X GET http://localhost:5000/api/public-recipes

# Filter by cuisine
curl -X GET "http://localhost:5000/api/public-recipes?cuisineType=Italian"

# With pagination
curl -X GET "http://localhost:5000/api/public-recipes?page=1&limit=10"
```

### Get Recipes from Users You Follow

```bash
curl -X GET "http://localhost:5000/api/recipes-from-following?page=1&limit=10" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

## 🧪 Using Postman

### 1. Create a New Postman Collection

2. Add requests for each endpoint above

3. Create Postman environment variables:
   - `token`: Your JWT token
   - `baseUrl`: http://localhost:5000/api
   - `recipeId`: ID of a recipe
   - `userId`: ID of a user

4. Use `{{token}}` in headers and `{{baseUrl}}` in URLs

### Example:
```
GET {{baseUrl}}/recipes
Header: Authorization: Bearer {{token}}
```

---

## 📊 Test Data

### Test Users

```
Username: testuser1
Email: test1@example.com
Password: test123

Username: testuser2
Email: test2@example.com
Password: test123
```

### Test Recipes

- Spaghetti Carbonara (Italian, 30 mins)
- Chicken Stir Fry (Asian, 25 mins)
- Beef Tacos (Mexican, 20 mins)

---

## 🚀 Postman Collection Export

Save this as `RecipeHub.postman_collection.json`:

```json
{
  "info": {
    "name": "RecipeHub API",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "item": [
    {
      "name": "Auth",
      "item": [
        {
          "name": "Register",
          "request": {
            "method": "POST",
            "url": "{{baseUrl}}/auth/register"
          }
        },
        {
          "name": "Login",
          "request": {
            "method": "POST",
            "url": "{{baseUrl}}/auth/login"
          }
        }
      ]
    },
    {
      "name": "Recipes",
      "item": [
        {
          "name": "Create Recipe",
          "request": {
            "method": "POST",
            "url": "{{baseUrl}}/recipes",
            "header": {
              "Authorization": "Bearer {{token}}"
            }
          }
        },
        {
          "name": "Get Recipes",
          "request": {
            "method": "GET",
            "url": "{{baseUrl}}/recipes",
            "header": {
              "Authorization": "Bearer {{token}}"
            }
          }
        }
      ]
    }
  ]
}
```

---

## 💡 Tips

- Always include the `Authorization: Bearer TOKEN` header for protected endpoints
- Use proper `Content-Type: application/json` header for POST/PUT requests
- Test registration first to get a token
- Use the token to test other endpoints
- Check response status codes (200, 201, 400, 401, 404, 500)
- Pretty-print JSON responses with `jq`:
  ```bash
  curl ... | jq .
  ```

---

## 🐛 Common Errors

| Error | Cause | Solution |
|-------|-------|----------|
| 401 Unauthorized | Missing/invalid token | Check your token is correct |
| 404 Not Found | Recipe/user doesn't exist | Check the ID is correct |
| 400 Bad Request | Missing required fields | Check request body |
| 500 Server Error | Backend crash | Check backend logs |

---

Happy testing! 🧪
