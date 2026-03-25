import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Mail, Heart, MessageCircle, Rss } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 border-t border-slate-800 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="col-span-1">
            <Link to="/" className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-violet-500 to-indigo-600 rounded-lg flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">
                DigiStore
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed">
              Маркетплейс цифровых товаров. Покупайте и продавайте шаблоны, промпты, пресеты и многое другое.
            </p>
            <div className="flex items-center gap-3 mt-4">
              <a href="#" className="p-2 text-slate-500 hover:text-violet-400 transition-colors rounded-lg hover:bg-slate-800">
                <MessageCircle className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 text-slate-500 hover:text-violet-400 transition-colors rounded-lg hover:bg-slate-800">
                <Rss className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 text-slate-500 hover:text-violet-400 transition-colors rounded-lg hover:bg-slate-800">
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Marketplace */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Маркетплейс</h4>
            <ul className="space-y-2.5">
              {[
                { to: '/marketplace', label: 'Все товары' },
                { to: '/marketplace?category=notion', label: 'Notion шаблоны' },
                { to: '/marketplace?category=figma', label: 'Figma шаблоны' },
                { to: '/marketplace?category=ai-prompts', label: 'AI промпты' },
                { to: '/marketplace?category=courses', label: 'Курсы' },
              ].map(link => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-slate-400 hover:text-violet-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Sellers */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Продавцам</h4>
            <ul className="space-y-2.5">
              {[
                { to: '/seller', label: 'Кабинет продавца' },
                { to: '/seller/new', label: 'Добавить товар' },
                { to: '/auth?tab=register&role=seller', label: 'Стать продавцом' },
              ].map(link => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-slate-400 hover:text-violet-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Поддержка</h4>
            <ul className="space-y-2.5">
              {[
                { to: '#', label: 'Помощь' },
                { to: '#', label: 'Политика возврата' },
                { to: '#', label: 'Условия использования' },
                { to: '#', label: 'Конфиденциальность' },
              ].map(link => (
                <li key={link.label}>
                  <a
                    href={link.to}
                    className="text-sm text-slate-400 hover:text-violet-400 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-500">
            © 2024 DigiStore. Все права защищены.
          </p>
          <p className="text-sm text-slate-500 flex items-center gap-1">
            Сделано с <Heart className="w-3 h-3 text-red-400 fill-red-400" /> для творцов
          </p>
        </div>
      </div>
    </footer>
  );
};
