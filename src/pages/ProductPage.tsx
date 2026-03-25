import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  ShoppingCart, Download, ArrowLeft, Check, Share2,
  Calendar, Tag, ChevronLeft, ChevronRight, Star
} from 'lucide-react';
import { useStore } from '../store/useStore';
import { Product, CATEGORIES } from '../types';
import { Button } from '../components/ui/Button';
import { StarRating } from '../components/ui/StarRating';
import { Badge } from '../components/ui/Badge';
import { Card } from '../components/ui/Card';
import { ProductCard } from '../components/product/ProductCard';
import { formatPrice, formatDate, cn } from '../utils/cn';
import { mockReviews } from '../data/mockData';
import toast from 'react-hot-toast';

export const ProductPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { products, addToCart, isInCart, hasPurchased, isAuthenticated, currentUser } = useStore();

  const [activeImage, setActiveImage] = useState(0);
  const [reviewText, setReviewText] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [submittingReview, setSubmittingReview] = useState(false);
  const [localReviews, setLocalReviews] = useState(mockReviews);

  const product = products.find(p => p.id === id);
  const inCart = id ? isInCart(id) : false;
  const purchased = id ? hasPurchased(id) : false;

  const relatedProducts = product
    ? products
        .filter(p => p.category === product.category && p.id !== product.id && p.status === 'approved')
        .slice(0, 4)
    : [];

  const productReviews = localReviews.filter(r => r.product_id === id);

  if (!product) {
    return (
      <div className="min-h-screen bg-slate-950 pt-24 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">😕</div>
          <h2 className="text-2xl font-bold text-white mb-2">Товар не найден</h2>
          <p className="text-slate-400 mb-6">Возможно, он был удалён или ещё не опубликован</p>
          <Button onClick={() => navigate('/marketplace')}>
            <ArrowLeft className="w-4 h-4 mr-2" /> Вернуться в каталог
          </Button>
        </div>
      </div>
    );
  }

  const category = CATEGORIES[product.category];

  const handleBuy = () => {
    if (!isAuthenticated) {
      navigate('/auth');
      return;
    }
    if (purchased) {
      navigate('/dashboard');
      return;
    }
    if (!inCart) addToCart(product);
    navigate('/checkout');
  };

  const handleAddToCart = () => {
    if (!isAuthenticated) {
      navigate('/auth');
      return;
    }
    addToCart(product);
    toast.success('Добавлено в корзину!');
  };

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast.success('Ссылка скопирована!');
    } catch {
      toast.error('Не удалось скопировать ссылку');
    }
  };

  const handleSubmitReview = async () => {
    if (!isAuthenticated) {
      navigate('/auth');
      return;
    }
    if (!reviewText.trim()) {
      toast.error('Напишите отзыв');
      return;
    }
    setSubmittingReview(true);
    await new Promise(r => setTimeout(r, 800));
    const newReview = {
      id: `rev-${Date.now()}`,
      user_id: currentUser!.id,
      user: currentUser!,
      product_id: product.id,
      rating: reviewRating,
      comment: reviewText,
      created_at: new Date().toISOString(),
    };
    setLocalReviews(prev => [newReview, ...prev]);
    setReviewText('');
    setReviewRating(5);
    setSubmittingReview(false);
    toast.success('Отзыв опубликован!');
  };

  return (
    <div className="min-h-screen bg-slate-950 pt-20 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 py-6 text-sm text-slate-400">
          <button onClick={() => navigate('/')} className="hover:text-white transition-colors">Главная</button>
          <span>/</span>
          <button onClick={() => navigate('/marketplace')} className="hover:text-white transition-colors">Каталог</button>
          <span>/</span>
          <button
            onClick={() => navigate(`/marketplace?category=${product.category}`)}
            className="hover:text-white transition-colors"
          >
            {category.label}
          </button>
          <span>/</span>
          <span className="text-white truncate max-w-48">{product.title}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: Images + Info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Image Gallery */}
            <Card padding="none" className="overflow-hidden">
              <div className="relative h-72 sm:h-96 bg-slate-800">
                {product.preview_images.length > 0 ? (
                  <img
                    src={product.preview_images[activeImage]}
                    alt={product.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <span className="text-8xl">{category.icon}</span>
                  </div>
                )}

                {product.preview_images.length > 1 && (
                  <>
                    <button
                      onClick={() => setActiveImage(i => Math.max(0, i - 1))}
                      className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-xl bg-black/50 text-white hover:bg-black/70 transition-colors"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => setActiveImage(i => Math.min(product.preview_images.length - 1, i + 1))}
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-xl bg-black/50 text-white hover:bg-black/70 transition-colors"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>

              {product.preview_images.length > 1 && (
                <div className="flex gap-2 p-3 overflow-x-auto">
                  {product.preview_images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveImage(i)}
                      className={cn(
                        'shrink-0 w-16 h-16 rounded-xl overflow-hidden border-2 transition-all',
                        i === activeImage ? 'border-violet-500' : 'border-transparent'
                      )}
                    >
                      <img src={img} alt={`Preview ${i + 1}`} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </Card>

            {/* Description */}
            <Card>
              <h2 className="text-xl font-bold text-white mb-4">Описание</h2>
              <div className="text-slate-300 leading-relaxed whitespace-pre-line">
                {product.description}
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mt-6">
                {product.tags.map(tag => (
                  <button
                    key={tag}
                    onClick={() => navigate(`/marketplace?search=${tag}`)}
                    className="px-3 py-1.5 bg-slate-700 text-slate-300 rounded-xl text-sm hover:bg-violet-500/20 hover:text-violet-400 transition-colors"
                  >
                    <Tag className="w-3 h-3 inline mr-1" />#{tag}
                  </button>
                ))}
              </div>
            </Card>

            {/* Reviews */}
            <Card>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-white">
                  Отзывы ({productReviews.length})
                </h2>
                <div className="flex items-center gap-2">
                  <StarRating rating={product.rating_avg} size="md" />
                  <span className="text-slate-400">({product.rating_count})</span>
                </div>
              </div>

              {/* Rating breakdown */}
              <div className="space-y-2 mb-6 p-4 bg-slate-700/30 rounded-xl">
                {[5, 4, 3, 2, 1].map(r => (
                  <div key={r} className="flex items-center gap-3">
                    <span className="text-sm text-slate-400 w-4">{r}</span>
                    <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                    <div className="flex-1 h-2 bg-slate-600 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-amber-400 rounded-full"
                        style={{ width: `${r === 5 ? 70 : r === 4 ? 20 : r === 3 ? 7 : 2}%` }}
                      />
                    </div>
                    <span className="text-xs text-slate-500 w-8">
                      {r === 5 ? '70%' : r === 4 ? '20%' : r === 3 ? '7%' : r === 2 ? '2%' : '1%'}
                    </span>
                  </div>
                ))}
              </div>

              {/* Add review */}
              {isAuthenticated && purchased && (
                <div className="mb-6 p-4 bg-slate-700/30 rounded-xl">
                  <h3 className="text-sm font-medium text-white mb-3">Оставить отзыв</h3>
                  <div className="mb-3">
                    <StarRating rating={reviewRating} interactive onRate={setReviewRating} size="lg" />
                  </div>
                  <textarea
                    value={reviewText}
                    onChange={e => setReviewText(e.target.value)}
                    placeholder="Поделитесь вашим опытом..."
                    rows={3}
                    className="w-full bg-slate-700 border border-slate-600 rounded-xl text-white text-sm px-4 py-3
                      focus:outline-none focus:border-violet-500 placeholder-slate-500 resize-none"
                  />
                  <Button
                    size="sm"
                    onClick={handleSubmitReview}
                    loading={submittingReview}
                    className="mt-2"
                  >
                    Отправить отзыв
                  </Button>
                </div>
              )}

              {/* Reviews list */}
              {productReviews.length === 0 ? (
                <div className="text-center py-8 text-slate-400">
                  <Star className="w-10 h-10 mx-auto mb-2 opacity-30" />
                  <p>Пока нет отзывов. Будьте первым!</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {productReviews.map(review => (
                    <div key={review.id} className="flex gap-3 p-4 bg-slate-700/30 rounded-xl">
                      <img
                        src={review.user?.avatar_url || `https://api.dicebear.com/7.x/avataaars/svg?seed=${review.user_id}`}
                        alt={review.user?.name}
                        className="w-9 h-9 rounded-full shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm font-medium text-white">{review.user?.name || 'Пользователь'}</span>
                          <span className="text-xs text-slate-500">{formatDate(review.created_at)}</span>
                        </div>
                        <StarRating rating={review.rating} size="sm" />
                        <p className="text-sm text-slate-300 mt-2 leading-relaxed">{review.comment}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </Card>
          </div>

          {/* Right: Purchase card */}
          <div className="space-y-4">
            <div className="sticky top-24">
              <Card>
                {/* Category */}
                <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-medium mb-4 ${category.color}`}>
                  {category.icon} {category.label}
                </span>

                <h1 className="text-2xl font-bold text-white mb-3 leading-tight">
                  {product.title}
                </h1>

                {/* Seller */}
                <div className="flex items-center gap-2 mb-4">
                  <img
                    src={product.seller?.avatar_url || `https://api.dicebear.com/7.x/avataaars/svg?seed=${product.seller_id}`}
                    alt={product.seller?.name}
                    className="w-7 h-7 rounded-full"
                  />
                  <span className="text-sm text-slate-300">{product.seller?.name}</span>
                </div>

                {/* Rating */}
                <div className="flex items-center gap-3 mb-4">
                  <StarRating rating={product.rating_avg} showCount count={product.rating_count} />
                  <span className="text-sm text-slate-500">{product.downloads_count.toLocaleString('ru-RU')} загрузок</span>
                </div>

                {/* Price */}
                <div className="text-4xl font-black text-white mb-6">
                  {formatPrice(product.price)}
                </div>

                {/* Actions */}
                <div className="space-y-3">
                  <Button
                    size="lg"
                    onClick={handleBuy}
                    icon={purchased ? <Download className="w-5 h-5" /> : <ShoppingCart className="w-5 h-5" />}
                    className="w-full justify-center"
                  >
                    {purchased ? 'Скачать товар' : 'Купить сейчас'}
                  </Button>

                  {!purchased && !inCart && (
                    <Button
                      variant="outline"
                      size="lg"
                      onClick={handleAddToCart}
                      className="w-full justify-center"
                    >
                      В корзину
                    </Button>
                  )}

                  {inCart && !purchased && (
                    <Button
                      variant="outline"
                      size="lg"
                      onClick={() => navigate('/checkout')}
                      icon={<Check className="w-4 h-4" />}
                      className="w-full justify-center"
                    >
                      В корзине — оформить
                    </Button>
                  )}

                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleShare}
                    icon={<Share2 className="w-4 h-4" />}
                    className="w-full justify-center"
                  >
                    Поделиться
                  </Button>
                </div>

                {/* Info */}
                <div className="mt-6 space-y-3 pt-4 border-t border-slate-700">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-400">Добавлен</span>
                    <span className="text-slate-300 flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {formatDate(product.created_at)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-400">Загрузок</span>
                    <span className="text-slate-300">{product.downloads_count.toLocaleString('ru-RU')}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-400">Комиссия</span>
                    <Badge variant="info">10%</Badge>
                  </div>
                </div>

                {/* Guarantees */}
                <div className="mt-4 space-y-2 pt-4 border-t border-slate-700">
                  {[
                    '✅ Мгновенный доступ после оплаты',
                    '🔒 Безопасная оплата через Stripe',
                    '⬇️ Ссылка действительна 24 часа',
                    '🔄 Гарантия возврата 7 дней',
                  ].map(text => (
                    <p key={text} className="text-xs text-slate-400">{text}</p>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-white mb-6">Похожие товары</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
