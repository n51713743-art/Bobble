import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Zap, Shield, Download, TrendingUp, Star, Users, Package } from 'lucide-react';
import { useStore } from '../store/useStore';
import { Product, CATEGORIES, Category } from '../types';
import { ProductCard } from '../components/product/ProductCard';
import { Button } from '../components/ui/Button';
import { SkeletonList } from '../components/ui/SkeletonCard';
import { QuickViewModal } from '../components/product/QuickViewModal';
import { formatPrice } from '../utils/cn';

const STATS = [
  { icon: Package, label: 'Товаров', value: '500+' },
  { icon: Users, label: 'Продавцов', value: '120+' },
  { icon: Download, label: 'Загрузок', value: '25К+' },
  { icon: Star, label: 'Средний рейтинг', value: '4.8' },
];

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const { products } = useStore();
  const [loading, setLoading] = useState(true);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(t);
  }, []);

  const approvedProducts = products.filter(p => p.status === 'approved');
  const popularProducts = [...approvedProducts].sort((a, b) => b.downloads_count - a.downloads_count).slice(0, 8);
  const newProducts = [...approvedProducts].sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()).slice(0, 4);

  const topSellers = [
    { id: 'seller-1', name: 'Alex Design', sales: 2890, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=alex', products: 12 },
    { id: 'seller-2', name: 'Maria Templates', sales: 1750, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=maria', products: 8 },
    { id: 'seller-3', name: 'Ivan AI Studio', sales: 1320, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=ivan', products: 15 },
  ];

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-28 pb-20">
        {/* Background */}
        <div className="absolute inset-0">
          <img
            src="/images/hero-bg.jpg"
            alt="Hero"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/60 via-slate-950/40 to-slate-950" />
        </div>

        {/* Decorative blobs */}
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-violet-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-40 right-1/4 w-80 h-80 bg-indigo-500/20 rounded-full blur-3xl animate-pulse delay-1000" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400 text-sm font-medium mb-6">
            <Zap className="w-4 h-4" />
            Маркетплейс цифровых товаров №1
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-7xl font-black text-white mb-6 leading-tight">
            Покупайте и продавайте
            <br />
            <span className="bg-gradient-to-r from-violet-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent">
              цифровые товары
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Notion шаблоны, Figma кит, AI промпты, Lightroom пресеты и многое другое.
            От лучших дизайнеров и креаторов.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Button
              size="lg"
              onClick={() => navigate('/marketplace')}
              icon={<ArrowRight className="w-5 h-5" />}
              iconPosition="right"
              className="w-full sm:w-auto shadow-2xl shadow-violet-500/30"
            >
              Перейти в каталог
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => navigate('/auth?tab=register&role=seller')}
              className="w-full sm:w-auto"
            >
              Стать продавцом
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {STATS.map(stat => (
              <div
                key={stat.label}
                className="bg-slate-800/40 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-4"
              >
                <stat.icon className="w-5 h-5 text-violet-400 mx-auto mb-2" />
                <div className="text-2xl font-bold text-white">{stat.value}</div>
                <div className="text-xs text-slate-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">Категории</h2>
            <p className="text-slate-400 mt-1">Найдите нужный цифровой продукт</p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3">
          {(Object.entries(CATEGORIES) as [Category, typeof CATEGORIES[Category]][]).map(([key, cat]) => (
            <button
              key={key}
              onClick={() => navigate(`/marketplace?category=${key}`)}
              className="flex flex-col items-center gap-3 p-4 bg-slate-800/50 border border-slate-700/50 rounded-2xl
                hover:border-violet-500/50 hover:bg-violet-500/5 transition-all duration-300 group"
            >
              <span className="text-3xl group-hover:scale-110 transition-transform duration-300">{cat.icon}</span>
              <span className="text-xs font-medium text-slate-300 text-center leading-tight">{cat.label}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Popular Products */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white flex items-center gap-3">
              <TrendingUp className="w-7 h-7 text-violet-400" />
              Популярные товары
            </h2>
            <p className="text-slate-400 mt-1">Самые загружаемые продукты</p>
          </div>
          <Button variant="outline" size="sm" onClick={() => navigate('/marketplace?sort=popular')}>
            Все <ArrowRight className="w-4 h-4 ml-1" />
          </Button>
        </div>

        {loading ? (
          <SkeletonList count={8} />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {popularProducts.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={setQuickViewProduct}
              />
            ))}
          </div>
        )}
      </section>

      {/* New Products */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">✨ Новинки</h2>
            <p className="text-slate-400 mt-1">Свежие поступления</p>
          </div>
          <Button variant="outline" size="sm" onClick={() => navigate('/marketplace?sort=newest')}>
            Все <ArrowRight className="w-4 h-4 ml-1" />
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {newProducts.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickView={setQuickViewProduct}
            />
          ))}
        </div>
      </section>

      {/* Top Sellers */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">🏆 Топ продавцы</h2>
          <p className="text-slate-400 mt-1">Лучшие авторы месяца</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {topSellers.map((seller, index) => (
            <div
              key={seller.id}
              className="relative flex items-center gap-4 p-6 bg-slate-800/50 border border-slate-700/50 rounded-2xl
                hover:border-violet-500/40 hover:bg-slate-800 transition-all duration-300 cursor-pointer"
            >
              {index === 0 && (
                <div className="absolute -top-3 -right-3 w-8 h-8 bg-amber-500 rounded-full flex items-center justify-center text-sm font-bold text-amber-950">
                  🥇
                </div>
              )}
              {index === 1 && (
                <div className="absolute -top-3 -right-3 w-8 h-8 bg-slate-400 rounded-full flex items-center justify-center text-sm font-bold text-slate-900">
                  🥈
                </div>
              )}
              {index === 2 && (
                <div className="absolute -top-3 -right-3 w-8 h-8 bg-amber-700 rounded-full flex items-center justify-center text-sm font-bold text-amber-100">
                  🥉
                </div>
              )}
              <img
                src={seller.avatar}
                alt={seller.name}
                className="w-14 h-14 rounded-full border-2 border-violet-500/30"
              />
              <div>
                <p className="font-semibold text-white">{seller.name}</p>
                <p className="text-sm text-slate-400">{seller.products} товаров</p>
                <p className="text-sm font-medium text-violet-400">
                  {formatPrice(seller.sales)} продаж
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-violet-600 via-purple-600 to-indigo-700 p-8 sm:p-12 text-center">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-indigo-900/40 rounded-full blur-2xl translate-y-1/2 -translate-x-1/2" />
          
          <div className="relative">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Shield className="w-5 h-5 text-violet-200" />
              <span className="text-violet-200 text-sm font-medium">Безопасная платформа</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Начните продавать сегодня
            </h2>
            <p className="text-violet-200 text-lg mb-8 max-w-xl mx-auto">
              Загружайте свои цифровые товары и получайте доход. Комиссия всего 10%. Выплаты без задержек.
            </p>
            <Button
              variant="secondary"
              size="lg"
              onClick={() => navigate('/auth?tab=register&role=seller')}
              className="bg-white text-violet-700 hover:bg-violet-50 shadow-xl"
            >
              Зарегистрироваться как продавец
            </Button>
          </div>
        </div>
      </section>

      {/* Quick View Modal */}
      {quickViewProduct && (
        <QuickViewModal
          product={quickViewProduct}
          isOpen={!!quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
        />
      )}
    </div>
  );
};
