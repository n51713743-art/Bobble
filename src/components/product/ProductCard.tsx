import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShoppingCart, Download, Eye, TrendingUp, Check } from 'lucide-react';
import { Product, CATEGORIES } from '../../types';
import { useStore } from '../../store/useStore';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { StarRating } from '../ui/StarRating';
import { formatPrice, truncate } from '../../utils/cn';

interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onQuickView }) => {
  const navigate = useNavigate();
  const { addToCart, isInCart, hasPurchased, isAuthenticated } = useStore();
  const [imageError, setImageError] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const inCart = isInCart(product.id);
  const purchased = hasPurchased(product.id);
  const category = CATEGORIES[product.category];

  const handleCartClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!isAuthenticated) {
      navigate('/auth');
      return;
    }
    if (purchased) {
      navigate('/dashboard');
      return;
    }
    if (inCart) {
      navigate('/checkout');
      return;
    }
    addToCart(product);
  };

  const handleCardClick = () => {
    navigate(`/product/${product.id}`);
  };

  const placeholderColors: Record<string, string> = {
    notion: 'from-slate-700 to-slate-800',
    figma: 'from-purple-800 to-purple-900',
    'ai-prompts': 'from-blue-800 to-blue-900',
    lightroom: 'from-amber-800 to-amber-900',
    icons: 'from-pink-800 to-pink-900',
    fonts: 'from-green-800 to-green-900',
    courses: 'from-orange-800 to-orange-900',
  };

  return (
    <div
      className="group relative bg-slate-800/50 border border-slate-700/50 rounded-2xl overflow-hidden
        hover:border-violet-500/40 hover:shadow-2xl hover:shadow-violet-500/10
        transition-all duration-300 cursor-pointer flex flex-col"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleCardClick}
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden flex-shrink-0">
        {!imageError && product.preview_images.length > 0 ? (
          <img
            src={product.preview_images[0]}
            alt={product.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            onError={() => setImageError(true)}
          />
        ) : (
          <div
            className={`w-full h-full bg-gradient-to-br ${placeholderColors[product.category]} flex items-center justify-center`}
          >
            <span className="text-5xl">{category?.icon}</span>
          </div>
        )}

        {/* Overlay on hover */}
        <div
          className={`absolute inset-0 bg-black/50 flex items-center justify-center gap-2
            transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`}
        >
          <button
            onClick={(e) => {
              e.stopPropagation();
              onQuickView?.(product);
            }}
            className="p-2.5 bg-white/20 backdrop-blur-sm rounded-xl text-white hover:bg-white/30 transition-colors"
            title="Быстрый просмотр"
          >
            <Eye className="w-4 h-4" />
          </button>
        </div>

        {/* Category badge */}
        <div className="absolute top-3 left-3">
          <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium backdrop-blur-sm ${category?.color}`}>
            {category?.icon} {category?.label}
          </span>
        </div>

        {/* Popular badge */}
        {product.downloads_count > 1000 && (
          <div className="absolute top-3 right-3">
            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-medium bg-amber-500/90 text-amber-950 backdrop-blur-sm">
              <TrendingUp className="w-3 h-3" /> Хит
            </span>
          </div>
        )}

        {/* Purchased indicator */}
        {purchased && (
          <div className="absolute top-3 right-3">
            <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-medium bg-emerald-500/90 text-emerald-950 backdrop-blur-sm">
              <Check className="w-3 h-3" /> Куплено
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        {/* Seller */}
        <div className="flex items-center gap-2 mb-2">
          <img
            src={product.seller?.avatar_url || `https://api.dicebear.com/7.x/avataaars/svg?seed=${product.seller_id}`}
            alt={product.seller?.name}
            className="w-5 h-5 rounded-full"
          />
          <span className="text-xs text-slate-400 truncate">{product.seller?.name}</span>
        </div>

        {/* Title */}
        <h3 className="text-sm font-semibold text-white mb-1.5 leading-tight flex-1">
          {truncate(product.title, 60)}
        </h3>

        {/* Rating & Downloads */}
        <div className="flex items-center justify-between mb-3">
          <StarRating rating={product.rating_avg} size="sm" />
          <span className="text-xs text-slate-500 flex items-center gap-1">
            <Download className="w-3 h-3" />
            {product.downloads_count.toLocaleString('ru-RU')}
          </span>
        </div>

        {/* Price & Action */}
        <div className="flex items-center justify-between gap-2">
          <span className="text-lg font-bold text-white">
            {formatPrice(product.price)}
          </span>
          <Button
            variant={purchased ? 'secondary' : inCart ? 'outline' : 'primary'}
            size="sm"
            onClick={handleCartClick}
            icon={
              purchased ? <Download className="w-3.5 h-3.5" /> :
              inCart ? <Check className="w-3.5 h-3.5" /> :
              <ShoppingCart className="w-3.5 h-3.5" />
            }
            className="shrink-0"
          >
            {purchased ? 'Скачать' : inCart ? 'В корзине' : 'В корзину'}
          </Button>
        </div>
      </div>
    </div>
  );
};
