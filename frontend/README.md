# RecipeHub Frontend

Modern Next.js + Shadcn UI recipe management web application.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
npm install
```

### Configuration

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

### Running

**Development mode:**
```bash
npm run dev
```

**Production build:**
```bash
npm run build
npm start
```

The app will start on `http://localhost:3000`

## 📱 Features

### User Authentication
- Register new account
- Login with email and password
- JWT token storage in localStorage
- Protected dashboard routes

### Recipe Management
- Create recipes with full details
- Edit existing recipes
- Delete recipes
- Upload recipe images
- Add ingredients with quantities and units
- Write step-by-step instructions
- Tag recipes (favorite, to-try, made-before)

### Search & Discovery
- Full-text search across recipes
- Filter by cuisine type
- Filter by preparation time
- Filter by difficulty level
- Browse public recipes
- Discover recipes from followed users

### Social Features
- Follow/unfollow other users
- Share recipes with specific users
- Make recipes public
- View shared recipes
- User profiles with stats
- Recipe ratings and reviews

### AI Features
- Get ingredient substitutes
- Wine pairing suggestions
- Cooking tips
- Recipe improvement suggestions

## 🏗️ Project Structure

```
frontend/
├── app/                    # Next.js App Router
│   ├── page.jsx           # Home page
│   ├── layout.jsx         # Root layout
│   ├── globals.css        # Global styles
│   ├── auth/              # Authentication pages
│   │   ├── login.jsx
│   │   └── register.jsx
│   ├── dashboard/         # User dashboard
│   │   └── page.jsx
│   └── recipes/           # Recipe pages
│       ├── page.jsx       # Recipe browser
│       └── [id]/
│           └── page.jsx   # Recipe detail
├── components/            # Reusable components
│   ├── Button.jsx
│   ├── Input.jsx
│   ├── Card.jsx
│   ├── Badge.jsx
│   └── Modal.jsx
├── lib/                   # Utilities
│   ├── api.js            # API client
│   └── utils.js          # Helper functions
├── store/                # Zustand stores
│   └── useStore.js       # Global state
├── styles/               # Global styles
│   └── globals.css
├── next.config.js        # Next.js config
├── tailwind.config.js    # Tailwind config
└── package.json
```

## 🎨 Components

### UI Components

#### Button
```jsx
<Button variant="default|outline|ghost|destructive" size="sm|md|lg">
  Click me
</Button>
```

#### Input
```jsx
<Input 
  type="text|email|password|number"
  placeholder="Enter value"
  value={value}
  onChange={handleChange}
/>
```

#### Card
```jsx
<Card>
  <CardHeader>
    <CardTitle>Title</CardTitle>
  </CardHeader>
  <CardContent>
    Content goes here
  </CardContent>
  <CardFooter>
    Footer content
  </CardFooter>
</Card>
```

#### Badge
```jsx
<Badge variant="default|success|warning|danger|favorite|to-try|made-before">
  Label
</Badge>
```

#### Modal
```jsx
<Modal isOpen={true} onClose={handleClose} title="Modal Title">
  Modal content goes here
</Modal>
```

## 🔌 API Integration

### Authentication API

```javascript
import { authAPI } from '@/lib/api';

// Register
const { data } = await authAPI.register({
  username: 'chef123',
  email: 'chef@example.com',
  password: 'secure123'
});

// Login
const { data: { user, token } } = await authAPI.login({
  email: 'chef@example.com',
  password: 'secure123'
});

// Get profile
const { data: profile } = await authAPI.getProfile();

// Update profile
await authAPI.updateProfile({
  username: 'newname',
  bio: 'Food lover'
});
```

### Recipe API

```javascript
import { recipeAPI } from '@/lib/api';

// Create recipe
await recipeAPI.createRecipe({
  name: 'Spaghetti Carbonara',
  cuisineType: 'Italian',
  preparationTime: 10,
  cookingTime: 20,
  // ... other fields
});

// Get recipes
const { data: { recipes, pagination } } = await recipeAPI.getRecipes({
  page: 1,
  limit: 10,
  status: 'favorite'
});

// Search recipes
const { data } = await recipeAPI.searchRecipes({
  query: 'pasta',
  cuisineType: 'Italian',
  preparationTime: 30
});

// Get single recipe
const { data: recipe } = await recipeAPI.getRecipeById(id);

// Update recipe
await recipeAPI.updateRecipe(id, { name: 'New name' });

// Delete recipe
await recipeAPI.deleteRecipe(id);

// Add rating
await recipeAPI.addRating(id, { rating: 5, review: 'Excellent!' });

// Get AI suggestions
const { data: aiData } = await recipeAPI.getAISuggestions(id);
```

### Sharing API

```javascript
import { shareAPI } from '@/lib/api';

// Share recipe
await shareAPI.shareRecipe(id, {
  userIds: ['userid1', 'userid2'],
  permission: 'view'
});

// Make recipe public
await shareAPI.shareRecipe(id, { isPublic: true });

// Get shared recipes
const { data } = await shareAPI.getSharedWithMe({ page: 1 });

// Get public recipes
const { data } = await shareAPI.getPublicRecipes({ cuisineType: 'Italian' });
```

## 🎯 State Management

Using Zustand for global state:

```javascript
import { useAuthStore, useRecipeStore, useUIStore } from '@/store/useStore';

// Auth store
const { user, token, setUser, setToken, logout } = useAuthStore();

// Recipe store
const { recipes, currentRecipe, filters, setRecipes } = useRecipeStore();

// UI store
const { isModalOpen, openModal, closeModal } = useUIStore();
```

## 🎨 Styling

Using Tailwind CSS with custom color variables:

```css
/* Global colors */
--background: Main background color
--foreground: Main text color
--primary: Primary action color
--secondary: Secondary action color
--destructive: Error/delete color
--accent: Accent color
```

## 📱 Responsive Design

All components are fully responsive:
- Mobile-first approach
- Breakpoints: sm, md, lg, xl
- Flexible grid layouts
- Touch-friendly interactions

## 🔒 Authentication

- JWT tokens stored in localStorage
- Automatic token injection in API calls
- Protected routes (dashboard requires login)
- Logout functionality

## 📚 Pages

### Home (`/`)
- Welcome page
- Feature overview
- Call-to-action buttons

### Login (`/auth/login`)
- Email/password login
- Error handling
- Link to register

### Register (`/auth/register`)
- Create new account
- Password confirmation
- Link to login

### Dashboard (`/dashboard`)
- User statistics
- Recipe list
- Create recipe modal
- Profile access

### Browse Recipes (`/recipes`)
- Search and filter
- Pagination
- Public recipes
- Recipe cards with quick info

### Recipe Detail (`/recipes/[id]`)
- Full recipe details
- Ingredients checklist
- Step-by-step instructions
- Ratings and reviews
- AI suggestions
- Sharing options
- Wine pairings

## 🧪 Development

### Code Style
- React functional components
- ES6+ JavaScript
- Consistent naming conventions
- Component-based architecture

### Best Practices
- Separate components by concern
- Use custom hooks for logic
- Prop validation
- Error handling
- Loading states

## 📊 Performance

- Code splitting with Next.js
- Image optimization
- Lazy loading
- Efficient state management
- Minimal re-renders

## 🚀 Deployment

### Deploy to Vercel

1. Push code to GitHub
2. Connect repository to Vercel
3. Set environment variable `NEXT_PUBLIC_API_URL`
4. Deploy with one click

### Build for Production

```bash
npm run build
npm start
```

## 🔮 Future Enhancements

- Offline mode with service workers
- Image upload with preview
- Dark mode toggle
- PWA support
- Advanced filtering
- Meal planning
- Shopping list export
- Recipe collections
- Social feed
- Notifications
- Mobile app

---

Happy cooking! 🍳
