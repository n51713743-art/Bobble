import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ShoppingCart, Download, ExternalLink, Check } from 'lucide-react';
import { Product, CATEGORIES } from '../../types';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { StarRating } from '../ui/StarRating';
import { useStore } from '../../store/useStore';
import { formatPrice } from '../../utils/cn';

interface QuickViewModalProps {
  product: Product;
  isOpen: boolean;
  onClose: () => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({
  product,
  isOpen,
  onClose,
}) => {
  const navigate = useNavigate();
  const { addToCart, isInCart, hasPurchased, isAuthenticated } = useStore();

  const inCart = isInCart(product.id);
  const purchased = hasPurchased(product.id);
  const category = CATEGORIES[product.category];

  const handleBuy = () => {
    if (!isAuthenticated) {
      navigate('/auth');
      onClose();
      return;
    }
    if (purchased) {
      navigate('/dashboard');
      onClose();
      return;
    }
    if (!inCart) addToCart(product);
    navigate('/checkout');
    onClose();
  };

  const handleAddToCart = () => {
    if (!isAuthenticated) {
      navigate('/auth');
      onClose();
      return;
    }
    addToCart(product);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="lg">
      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Image */}
          <div className="rounded-xl overflow-hidden bg-slate-700 h-60">
            {product.preview_images.length > 0 ? (
              <img
                src={product.preview_images[0]}
                alt={product.title}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <span className="text-6xl">{category?.icon}</span>
              </div>
            )}
          </div>

          {/* Info */}
          <div className="flex flex-col">
            <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium w-fit mb-3 ${category?.color}`}>
              {category?.icon} {category?.label}
            </span>

            <h2 className="text-xl font-bold text-white mb-2 leading-tight">{product.title}</h2>

            <div className="flex items-center gap-3 mb-4">
              <StarRating rating={product.rating_avg} showCount count={product.rating_count} />
              <span className="text-sm text-slate-500">•</span>
              <span className="text-sm text-slate-400">{product.downloads_count.toLocaleString('ru-RU')} загрузок</span>
            </div>

            <p className="text-sm text-slate-400 leading-relaxed mb-4 line-clamp-4">
              {product.description}
            </p>

            <div className="flex items-center gap-2 mb-4 flex-wrap">
              {product.tags.slice(0, 4).map(tag => (
                <span key={tag} className="px-2.5 py-1 bg-slate-700 text-slate-300 rounded-lg text-xs">
                  #{tag}
                </span>
              ))}
            </div>

            <div className="mt-auto space-y-3">
              <div className="text-3xl font-black text-white">{formatPrice(product.price)}</div>

              <div className="flex flex-col gap-2">
                <Button
                  size="md"
                  onClick={handleBuy}
                  icon={purchased ? <Download className="w-4 h-4" /> : <ShoppingCart className="w-4 h-4" />}
                  className="w-full justify-center"
                >
                  {purchased ? 'Скачать' : 'Купить сейчас'}
                </Button>

                {!purchased && !inCart && (
                  <Button
                    variant="outline"
                    size="md"
                    onClick={handleAddToCart}
                    className="w-full justify-center"
                  >
                    В корзину
                  </Button>
                )}

                {inCart && !purchased && (
                  <Button
                    variant="outline"
                    size="md"
                    onClick={() => { navigate('/checkout'); onClose(); }}
                    icon={<Check className="w-4 h-4" />}
                    className="w-full justify-center"
                  >
                    В корзине — перейти
                  </Button>
                )}

                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => { navigate(`/product/${product.id}`); onClose(); }}
                  icon={<ExternalLink className="w-4 h-4" />}
                  className="w-full justify-center"
                >
                  Полная страница товара
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
};
