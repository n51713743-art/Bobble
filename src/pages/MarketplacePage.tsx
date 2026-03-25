import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Filter, SlidersHorizontal, X, ChevronDown } from 'lucide-react';
import { useStore } from '../store/useStore';
import { Product, CATEGORIES, Category, FilterState } from '../types';
import { ProductCard } from '../components/product/ProductCard';
import { QuickViewModal } from '../components/product/QuickViewModal';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { SkeletonList } from '../components/ui/SkeletonCard';
import { cn } from '../utils/cn';

const SORT_OPTIONS = [
  { value: 'popular', label: 'Популярные' },
  { value: 'newest', label: 'Новые' },
  { value: 'price-asc', label: 'Дешевле' },
  { value: 'price-desc', label: 'Дороже' },
  { value: 'rating', label: 'По рейтингу' },
];

const ITEMS_PER_PAGE = 9;

export const MarketplacePage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { products } = useStore();
  const [loading, setLoading] = useState(true);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [filterOpen, setFilterOpen] = useState(false);
  const [page, setPage] = useState(1);

  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [category, setCategory] = useState<Category | ''>(
    (searchParams.get('category') as Category) || ''
  );
  const [sort, setSort] = useState(searchParams.get('sort') || 'popular');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [minRating, setMinRating] = useState<number>(0);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const params = new URLSearchParams();
    if (search) params.set('search', search);
    if (category) params.set('category', category);
    if (sort !== 'popular') params.set('sort', sort);
    setSearchParams(params, { replace: true });
    setPage(1);
  }, [search, category, sort]);

  const filteredProducts = useMemo(() => {
    let result = products.filter(p => p.status === 'approved');

    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        p =>
          p.title.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.tags.some(t => t.toLowerCase().includes(q))
      );
    }

    if (category) {
      result = result.filter(p => p.category === category);
    }

    if (minPrice) {
      result = result.filter(p => p.price >= Number(minPrice));
    }

    if (maxPrice) {
      result = result.filter(p => p.price <= Number(maxPrice));
    }

    if (minRating > 0) {
      result = result.filter(p => p.rating_avg >= minRating);
    }

    switch (sort) {
      case 'popular':
        result.sort((a, b) => b.downloads_count - a.downloads_count);
        break;
      case 'newest':
        result.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
        break;
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating_avg - a.rating_avg);
        break;
    }

    return result;
  }, [products, search, category, minPrice, maxPrice, minRating, sort]);

  const paginatedProducts = filteredProducts.slice(0, page * ITEMS_PER_PAGE);
  const hasMore = paginatedProducts.length < filteredProducts.length;

  const clearFilters = () => {
    setSearch('');
    setCategory('');
    setSort('popular');
    setMinPrice('');
    setMaxPrice('');
    setMinRating(0);
  };

  const hasActiveFilters = search || category || minPrice || maxPrice || minRating > 0;

  return (
    <div className="min-h-screen bg-slate-950 pt-20 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="py-8">
          <h1 className="text-3xl font-bold text-white mb-2">Каталог товаров</h1>
          <p className="text-slate-400">
            {filteredProducts.length} {filteredProducts.length === 1 ? 'товар' : 'товаров'} найдено
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <div className={cn(
            'lg:w-64 shrink-0',
            'lg:block',
            filterOpen ? 'block' : 'hidden lg:block'
          )}>
            <div className="bg-slate-800/50 border border-slate-700/50 rounded-2xl p-5 space-y-6 sticky top-24">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                  <SlidersHorizontal className="w-4 h-4 text-violet-400" />
                  Фильтры
                </h3>
                {hasActiveFilters && (
                  <button
                    onClick={clearFilters}
                    className="text-xs text-violet-400 hover:text-violet-300 transition-colors"
                  >
                    Сбросить
                  </button>
                )}
              </div>

              {/* Category filter */}
              <div>
                <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
                  Категория
                </h4>
                <div className="space-y-1">
                  <button
                    onClick={() => setCategory('')}
                    className={cn(
                      'w-full flex items-center gap-2 px-3 py-2 rounded-xl text-sm transition-colors text-left',
                      category === ''
                        ? 'bg-violet-500/20 text-violet-400'
                        : 'text-slate-400 hover:text-white hover:bg-slate-700/50'
                    )}
                  >
                    🏪 Все категории
                  </button>
                  {(Object.entries(CATEGORIES) as [Category, typeof CATEGORIES[Category]][]).map(([key, cat]) => (
                    <button
                      key={key}
                      onClick={() => setCategory(key)}
                      className={cn(
                        'w-full flex items-center gap-2 px-3 py-2 rounded-xl text-sm transition-colors text-left',
                        category === key
                          ? 'bg-violet-500/20 text-violet-400'
                          : 'text-slate-400 hover:text-white hover:bg-slate-700/50'
                      )}
                    >
                      {cat.icon} {cat.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price filter */}
              <div>
                <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
                  Цена (₽)
                </h4>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    placeholder="От"
                    value={minPrice}
                    onChange={e => setMinPrice(e.target.value)}
                    className="w-full bg-slate-700/50 border border-slate-600 rounded-xl text-white text-sm px-3 py-2
                      focus:outline-none focus:border-violet-500 placeholder-slate-500"
                  />
                  <span className="text-slate-500">—</span>
                  <input
                    type="number"
                    placeholder="До"
                    value={maxPrice}
                    onChange={e => setMaxPrice(e.target.value)}
                    className="w-full bg-slate-700/50 border border-slate-600 rounded-xl text-white text-sm px-3 py-2
                      focus:outline-none focus:border-violet-500 placeholder-slate-500"
                  />
                </div>
              </div>

              {/* Rating filter */}
              <div>
                <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
                  Минимальный рейтинг
                </h4>
                <div className="space-y-1">
                  {[0, 3, 4, 4.5].map(r => (
                    <button
                      key={r}
                      onClick={() => setMinRating(r)}
                      className={cn(
                        'w-full flex items-center gap-2 px-3 py-2 rounded-xl text-sm transition-colors text-left',
                        minRating === r
                          ? 'bg-violet-500/20 text-violet-400'
                          : 'text-slate-400 hover:text-white hover:bg-slate-700/50'
                      )}
                    >
                      {r === 0 ? 'Любой' : `★ ${r}+`}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 min-w-0">
            {/* Search & Sort bar */}
            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Поиск товаров..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  className="w-full bg-slate-800/50 border border-slate-700 rounded-xl text-white text-sm
                    pl-10 pr-4 py-2.5 focus:outline-none focus:border-violet-500 placeholder-slate-500"
                />
                {search && (
                  <button
                    onClick={() => setSearch('')}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Sort select */}
              <div className="relative">
                <select
                  value={sort}
                  onChange={e => setSort(e.target.value)}
                  className="appearance-none bg-slate-800/50 border border-slate-700 rounded-xl text-white text-sm
                    px-4 py-2.5 pr-10 focus:outline-none focus:border-violet-500 cursor-pointer min-w-44"
                >
                  {SORT_OPTIONS.map(opt => (
                    <option key={opt.value} value={opt.value} className="bg-slate-800">
                      {opt.label}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
              </div>

              {/* Mobile filter toggle */}
              <Button
                variant="outline"
                size="md"
                onClick={() => setFilterOpen(!filterOpen)}
                icon={<Filter className="w-4 h-4" />}
                className="lg:hidden"
              >
                Фильтры
                {hasActiveFilters && (
                  <span className="ml-1 w-2 h-2 rounded-full bg-violet-400" />
                )}
              </Button>
            </div>

            {/* Active filters */}
            {hasActiveFilters && (
              <div className="flex flex-wrap gap-2 mb-4">
                {category && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-violet-500/20 text-violet-400 rounded-full text-sm">
                    {CATEGORIES[category as Category]?.icon} {CATEGORIES[category as Category]?.label}
                    <button onClick={() => setCategory('')}>
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
                {minPrice && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-violet-500/20 text-violet-400 rounded-full text-sm">
                    От {minPrice}₽
                    <button onClick={() => setMinPrice('')}><X className="w-3 h-3" /></button>
                  </span>
                )}
                {maxPrice && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-violet-500/20 text-violet-400 rounded-full text-sm">
                    До {maxPrice}₽
                    <button onClick={() => setMaxPrice('')}><X className="w-3 h-3" /></button>
                  </span>
                )}
                {minRating > 0 && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-violet-500/20 text-violet-400 rounded-full text-sm">
                    ★ {minRating}+
                    <button onClick={() => setMinRating(0)}><X className="w-3 h-3" /></button>
                  </span>
                )}
              </div>
            )}

            {/* Products Grid */}
            {loading ? (
              <SkeletonList count={9} />
            ) : filteredProducts.length === 0 ? (
              <div className="text-center py-20">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-xl font-semibold text-white mb-2">Ничего не найдено</h3>
                <p className="text-slate-400 mb-6">Попробуйте изменить фильтры или поисковый запрос</p>
                <Button variant="outline" onClick={clearFilters}>Сбросить фильтры</Button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                  {paginatedProducts.map(product => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onQuickView={setQuickViewProduct}
                    />
                  ))}
                </div>

                {hasMore && (
                  <div className="text-center mt-10">
                    <Button
                      variant="outline"
                      size="lg"
                      onClick={() => setPage(p => p + 1)}
                    >
                      Загрузить ещё ({filteredProducts.length - paginatedProducts.length})
                    </Button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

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
