import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { Mail, Lock, User, Sparkles, Eye, EyeOff, Store, ShoppingBag } from 'lucide-react';
import { useStore } from '../store/useStore';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { cn } from '../utils/cn';
import toast from 'react-hot-toast';

const DEMO_ACCOUNTS = [
  { label: '👤 Покупатель', email: 'buyer@digistore.com', password: 'buyer123', role: 'buyer' },
  { label: '🏪 Продавец', email: 'seller@digistore.com', password: 'seller123', role: 'seller' },
  { label: '🛡️ Админ', email: 'admin@digistore.com', password: 'admin123', role: 'admin' },
];

export const AuthPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { login, register, isAuthenticated } = useStore();

  const [tab, setTab] = useState<'login' | 'register'>(
    searchParams.get('tab') === 'register' ? 'register' : 'login'
  );
  const [role, setRole] = useState<'buyer' | 'seller'>(
    searchParams.get('role') === 'seller' ? 'seller' : 'buyer'
  );
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (isAuthenticated) navigate('/dashboard');
  }, [isAuthenticated, navigate]);

  const validate = () => {
    const e: Record<string, string> = {};
    if (!email) e.email = 'Введите email';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = 'Некорректный email';
    if (!password) e.password = 'Введите пароль';
    else if (password.length < 6) e.password = 'Минимум 6 символов';
    if (tab === 'register' && !name.trim()) e.name = 'Введите имя';
    return e;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setLoading(true);

    try {
      if (tab === 'login') {
        const result = await login(email, password);
        if (result.success) {
          toast.success('Добро пожаловать!');
          navigate('/dashboard');
        } else {
          toast.error(result.error || 'Ошибка входа');
        }
      } else {
        const result = await register(email, password, name, role);
        if (result.success) {
          toast.success('Аккаунт создан!');
          navigate(role === 'seller' ? '/seller' : '/dashboard');
        } else {
          toast.error(result.error || 'Ошибка регистрации');
        }
      }
    } catch {
      toast.error('Произошла ошибка. Попробуйте ещё раз.');
    } finally {
      setLoading(false);
    }
  };

  const handleDemoLogin = async (account: typeof DEMO_ACCOUNTS[0]) => {
    setLoading(true);
    const result = await login(account.email, account.password);
    if (result.success) {
      toast.success(`Вход как ${account.label}`);
      if (account.role === 'admin') navigate('/admin');
      else if (account.role === 'seller') navigate('/seller');
      else navigate('/dashboard');
    } else {
      toast.error(result.error || 'Ошибка');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-slate-950 flex">
      {/* Left panel - decorative */}
      <div className="hidden lg:flex flex-col justify-between w-1/2 bg-gradient-to-br from-violet-900 via-purple-900 to-indigo-900 p-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-indigo-500/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

        <Link to="/" className="flex items-center gap-2.5">
          <div className="w-9 h-9 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <span className="text-2xl font-bold text-white">DigiStore</span>
        </Link>

        <div className="relative">
          <h2 className="text-4xl font-black text-white mb-4 leading-tight">
            Маркетплейс<br />цифровых товаров
          </h2>
          <p className="text-violet-200 text-lg mb-8">
            Покупайте шаблоны, промпты и пресеты от лучших авторов
          </p>

          <div className="space-y-4">
            {[
              { icon: '🚀', title: 'Мгновенный доступ', desc: 'Скачивайте сразу после оплаты' },
              { icon: '🔒', title: 'Безопасные платежи', desc: 'Через Stripe с защитой данных' },
              { icon: '💰', title: 'Зарабатывайте', desc: 'Продавайте свои цифровые товары' },
            ].map(item => (
              <div key={item.title} className="flex items-start gap-3">
                <span className="text-2xl">{item.icon}</span>
                <div>
                  <div className="text-white font-medium">{item.title}</div>
                  <div className="text-violet-300 text-sm">{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="text-violet-400 text-sm">
          © 2024 DigiStore — лучший маркетплейс цифровых товаров
        </div>
      </div>

      {/* Right panel - form */}
      <div className="flex-1 flex items-center justify-center px-6 py-20">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <Link to="/" className="flex items-center gap-2 mb-8 lg:hidden">
            <div className="w-8 h-8 bg-violet-600 rounded-lg flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="text-xl font-bold text-white">DigiStore</span>
          </Link>

          <div className="mb-8">
            <h1 className="text-2xl font-bold text-white mb-1">
              {tab === 'login' ? 'Добро пожаловать!' : 'Создать аккаунт'}
            </h1>
            <p className="text-slate-400">
              {tab === 'login'
                ? 'Войдите в свой аккаунт'
                : 'Зарегистрируйтесь бесплатно'
              }
            </p>
          </div>

          {/* Tabs */}
          <div className="flex gap-1 bg-slate-800 rounded-xl p-1 mb-6">
            <button
              onClick={() => setTab('login')}
              className={cn(
                'flex-1 py-2.5 text-sm font-medium rounded-lg transition-all duration-200',
                tab === 'login'
                  ? 'bg-violet-600 text-white shadow-lg'
                  : 'text-slate-400 hover:text-white'
              )}
            >
              Войти
            </button>
            <button
              onClick={() => setTab('register')}
              className={cn(
                'flex-1 py-2.5 text-sm font-medium rounded-lg transition-all duration-200',
                tab === 'register'
                  ? 'bg-violet-600 text-white shadow-lg'
                  : 'text-slate-400 hover:text-white'
              )}
            >
              Регистрация
            </button>
          </div>

          {/* Role selection for register */}
          {tab === 'register' && (
            <div className="flex gap-3 mb-6">
              <button
                onClick={() => setRole('buyer')}
                className={cn(
                  'flex-1 flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all duration-200',
                  role === 'buyer'
                    ? 'border-violet-500 bg-violet-500/10 text-violet-400'
                    : 'border-slate-700 text-slate-400 hover:border-slate-600'
                )}
              >
                <ShoppingBag className="w-5 h-5" />
                <span className="text-sm font-medium">Покупатель</span>
              </button>
              <button
                onClick={() => setRole('seller')}
                className={cn(
                  'flex-1 flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all duration-200',
                  role === 'seller'
                    ? 'border-violet-500 bg-violet-500/10 text-violet-400'
                    : 'border-slate-700 text-slate-400 hover:border-slate-600'
                )}
              >
                <Store className="w-5 h-5" />
                <span className="text-sm font-medium">Продавец</span>
              </button>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {tab === 'register' && (
              <Input
                label="Имя"
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="Ваше имя"
                icon={<User className="w-4 h-4" />}
                error={errors.name}
              />
            )}

            <Input
              label="Email"
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="your@email.com"
              icon={<Mail className="w-4 h-4" />}
              error={errors.email}
            />

            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-slate-300">Пароль</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className={cn(
                    'w-full bg-slate-800/50 border rounded-xl text-white placeholder-slate-500',
                    'px-4 py-2.5 pl-10 pr-10 text-sm transition-all duration-200',
                    'focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500',
                    errors.password ? 'border-red-500' : 'border-slate-700'
                  )}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {errors.password && <p className="text-xs text-red-400">{errors.password}</p>}
            </div>

            <Button
              type="submit"
              size="lg"
              loading={loading}
              className="w-full justify-center mt-2"
            >
              {tab === 'login' ? 'Войти' : 'Создать аккаунт'}
            </Button>
          </form>

          {/* Demo accounts */}
          <div className="mt-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex-1 h-px bg-slate-700" />
              <span className="text-xs text-slate-500">Демо аккаунты</span>
              <div className="flex-1 h-px bg-slate-700" />
            </div>
            <div className="grid grid-cols-3 gap-2">
              {DEMO_ACCOUNTS.map(acc => (
                <button
                  key={acc.email}
                  onClick={() => handleDemoLogin(acc)}
                  disabled={loading}
                  className="p-3 bg-slate-800/50 border border-slate-700 rounded-xl text-xs text-slate-400
                    hover:border-violet-500/50 hover:text-violet-400 transition-all duration-200 disabled:opacity-50"
                >
                  {acc.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
