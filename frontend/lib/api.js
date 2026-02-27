import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  getProfile: () => api.get('/users/profile'),
  updateProfile: (data) => api.put('/users/profile', data),
  getPublicProfile: (userId) => api.get(`/users/${userId}/public`),
  followUser: (userId) => api.post(`/users/${userId}/follow`),
  unfollowUser: (userId) => api.post(`/users/${userId}/unfollow`),
};

export const recipeAPI = {
  createRecipe: (data) => api.post('/recipes', data),
  getRecipes: (params) => api.get('/recipes', { params }),
  getRecipeById: (id) => api.get(`/recipes/${id}`),
  updateRecipe: (id, data) => api.put(`/recipes/${id}`, data),
  deleteRecipe: (id) => api.delete(`/recipes/${id}`),
  searchRecipes: (params) => api.get('/recipes/search', { params }),
  addRating: (id, data) => api.post(`/recipes/${id}/rate`, data),
  getAISuggestions: (id) => api.get(`/recipes/${id}/ai-suggestions`),
};

export const shareAPI = {
  shareRecipe: (id, data) => api.post(`/recipes/${id}/share`, data),
  unshareRecipe: (id, data) => api.post(`/recipes/${id}/unshare`, data),
  getSharedWithMe: (params) => api.get('/shared-with-me', { params }),
  getPublicRecipes: (params) => api.get('/public-recipes', { params }),
  getRecipesFromFollowing: (params) => api.get('/recipes-from-following', { params }),
};

export default api;
