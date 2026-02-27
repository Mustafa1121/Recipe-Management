import { create } from 'zustand';

export const useAuthStore = create((set) => ({
  user: null,
  token: null,
  isLoading: false,
  error: null,

  setUser: (user) => set({ user }),
  setToken: (token) => set({ token }),
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),

  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    set({ user: null, token: null });
  },
}));

export const useRecipeStore = create((set) => ({
  recipes: [],
  currentRecipe: null,
  isLoading: false,
  error: null,
  filters: {
    status: null,
    cuisineType: null,
    preparationTime: null,
  },

  setRecipes: (recipes) => set({ recipes }),
  setCurrentRecipe: (currentRecipe) => set({ currentRecipe }),
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error }),
  setFilters: (filters) => set((state) => ({ filters: { ...state.filters, ...filters } })),
}));

export const useUIStore = create((set) => ({
  isModalOpen: false,
  modalType: null,
  sidebarOpen: true,

  openModal: (type) => set({ isModalOpen: true, modalType: type }),
  closeModal: () => set({ isModalOpen: false, modalType: null }),
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
}));
