export type UserRole = 'buyer' | 'seller' | 'admin';
export type ProductStatus = 'pending' | 'approved' | 'rejected';
export type OrderStatus = 'pending' | 'completed' | 'refunded';
export type PayoutStatus = 'pending' | 'paid' | 'failed';

export type Category =
  | 'notion'
  | 'figma'
  | 'ai-prompts'
  | 'lightroom'
  | 'icons'
  | 'fonts'
  | 'courses';

export const CATEGORIES: Record<Category, { label: string; icon: string; color: string }> = {
  notion: { label: 'Notion шаблоны', icon: '📝', color: 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200' },
  figma: { label: 'Figma шаблоны', icon: '🎨', color: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200' },
  'ai-prompts': { label: 'Промпты для AI', icon: '🤖', color: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' },
  lightroom: { label: 'Пресеты Lightroom', icon: '📷', color: 'bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200' },
  icons: { label: 'Иконки и иллюстрации', icon: '✨', color: 'bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200' },
  fonts: { label: 'Шрифты', icon: '🔤', color: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' },
  courses: { label: 'Курсы и гайды', icon: '📚', color: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200' },
};

export interface User {
  id: string;
  email: string;
  name: string;
  avatar_url?: string;
  role: UserRole;
  balance: number;
  created_at: string;
}

export interface Product {
  id: string;
  seller_id: string;
  seller?: User;
  title: string;
  description: string;
  price: number;
  category: Category;
  file_url?: string;
  preview_images: string[];
  downloads_count: number;
  rating_avg: number;
  rating_count: number;
  status: ProductStatus;
  tags: string[];
  created_at: string;
}

export interface Order {
  id: string;
  buyer_id: string;
  buyer?: User;
  product_id: string;
  product?: Product;
  amount: number;
  commission: number;
  seller_earning: number;
  stripe_session_id: string;
  status: OrderStatus;
  created_at: string;
}

export interface Review {
  id: string;
  user_id: string;
  user?: User;
  product_id: string;
  rating: number;
  comment: string;
  created_at: string;
}

export interface Payout {
  id: string;
  seller_id: string;
  amount: number;
  status: PayoutStatus;
  created_at: string;
}

export interface SortOption {
  value: string;
  label: string;
}

export interface FilterState {
  category?: Category;
  minPrice?: number;
  maxPrice?: number;
  minRating?: number;
  search?: string;
  sort?: string;
}
