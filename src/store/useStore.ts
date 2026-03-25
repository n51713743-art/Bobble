import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User, Product, Order, FilterState } from '../types';
import { mockUsers, mockProducts, mockOrders } from '../data/mockData';

interface CartItem {
  product: Product;
  quantity: number;
}

interface AppState {
  // Auth
  currentUser: User | null;
  isAuthenticated: boolean;
  
  // Data
  products: Product[];
  orders: Order[];
  
  // Cart
  cart: CartItem[];
  
  // UI
  theme: 'light' | 'dark';
  filters: FilterState;
  
  // Actions
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  register: (email: string, password: string, name: string, role?: 'buyer' | 'seller') => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  isInCart: (productId: string) => boolean;
  
  addOrder: (order: Order) => void;
  hasPurchased: (productId: string) => boolean;
  
  updateProduct: (product: Product) => void;
  addProduct: (product: Product) => void;
  deleteProduct: (productId: string) => void;
  
  setTheme: (theme: 'light' | 'dark') => void;
  setFilters: (filters: FilterState) => void;
  
  updateUserBalance: (userId: string, amount: number) => void;
  updateUserRole: (userId: string, role: User['role']) => void;
}

const DEMO_ACCOUNTS = [
  { email: 'admin@digistore.com', password: 'admin123', userId: 'admin-1' },
  { email: 'seller@digistore.com', password: 'seller123', userId: 'seller-1' },
  { email: 'seller2@digistore.com', password: 'seller123', userId: 'seller-2' },
  { email: 'buyer@digistore.com', password: 'buyer123', userId: 'buyer-1' },
];

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      currentUser: null,
      isAuthenticated: false,
      products: mockProducts,
      orders: mockOrders,
      cart: [],
      theme: 'dark',
      filters: {},

      login: async (email, password) => {
        await new Promise(r => setTimeout(r, 800));
        const account = DEMO_ACCOUNTS.find(a => a.email === email && a.password === password);
        if (!account) {
          return { success: false, error: 'Неверный email или пароль' };
        }
        const user = mockUsers.find(u => u.id === account.userId);
        if (!user) return { success: false, error: 'Пользователь не найден' };
        set({ currentUser: user, isAuthenticated: true });
        return { success: true };
      },

      register: async (email, password, name, role = 'buyer') => {
        await new Promise(r => setTimeout(r, 800));
        const newUser: User = {
          id: `user-${Date.now()}`,
          email,
          name,
          avatar_url: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`,
          role,
          balance: 0,
          created_at: new Date().toISOString(),
        };
        mockUsers.push(newUser);
        set({ currentUser: newUser, isAuthenticated: true });
        return { success: true };
      },

      logout: () => {
        set({ currentUser: null, isAuthenticated: false, cart: [] });
      },

      addToCart: (product) => {
        const { cart } = get();
        if (!cart.find(item => item.product.id === product.id)) {
          set({ cart: [...cart, { product, quantity: 1 }] });
        }
      },

      removeFromCart: (productId) => {
        set({ cart: get().cart.filter(item => item.product.id !== productId) });
      },

      clearCart: () => set({ cart: [] }),

      isInCart: (productId) => {
        return get().cart.some(item => item.product.id === productId);
      },

      addOrder: (order) => {
        set({ orders: [...get().orders, order] });
      },

      hasPurchased: (productId) => {
        const { currentUser, orders } = get();
        if (!currentUser) return false;
        return orders.some(
          o => o.buyer_id === currentUser.id && o.product_id === productId && o.status === 'completed'
        );
      },

      updateProduct: (product) => {
        set({ products: get().products.map(p => p.id === product.id ? product : p) });
      },

      addProduct: (product) => {
        set({ products: [...get().products, product] });
      },

      deleteProduct: (productId) => {
        set({ products: get().products.filter(p => p.id !== productId) });
      },

      setTheme: (theme) => {
        set({ theme });
        document.documentElement.classList.toggle('dark', theme === 'dark');
      },

      setFilters: (filters) => set({ filters }),

      updateUserBalance: (userId, amount) => {
        if (get().currentUser?.id === userId) {
          set({ currentUser: { ...get().currentUser!, balance: amount } });
        }
      },

      updateUserRole: (userId, role) => {
        const user = mockUsers.find(u => u.id === userId);
        if (user) user.role = role;
        if (get().currentUser?.id === userId) {
          set({ currentUser: { ...get().currentUser!, role } });
        }
      },
    }),
    {
      name: 'digistore-storage',
      partialize: (state) => ({
        currentUser: state.currentUser,
        isAuthenticated: state.isAuthenticated,
        cart: state.cart,
        theme: state.theme,
        orders: state.orders,
        products: state.products,
      }),
    }
  )
);
