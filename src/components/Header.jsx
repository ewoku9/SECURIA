import { useState, useEffect } from 'react';
import {
  Shield, Search, Heart, ShoppingCart, User, Menu, X,
  Phone, Mail, Clock, MapPin, ChevronDown,
} from 'lucide-react';

const navLinks = [
  { label: 'Главная', href: '/' },
  { label: 'Каталог', href: '#catalog' },
  { label: 'Услуги', href: '#services' },
  { label: 'Обучение', href: '#news' },
  { label: 'Новости', href: '#news' },
  { label: 'Контакты', href: '#footer' },
];

export default function Header({ cartCount, favCount, onSearch, searchQuery }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [callModal, setCallModal] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* ── Top info bar ─────────────────────────────────────────── */}
      <div className="bg-[#1B2537] text-white hidden md:block">
        <div className="max-w-7xl mx-auto px-4 h-8 flex items-center justify-between text-xs">
          <div className="flex items-center divide-x divide-white/10">
            <span className="flex items-center gap-1.5 text-gray-400 pr-4">
              <MapPin size={11} className="text-blue-400 flex-shrink-0" />
              г. Алматы
            </span>
            <span className="flex items-center gap-1.5 text-gray-400 px-4">
              <Clock size={11} className="text-blue-400 flex-shrink-0" />
              Пн–Пт, 9:00–18:00
            </span>
          </div>
          <div className="flex items-center gap-5">
            <a href="tel:+77072253000" className="flex items-center gap-1.5 text-gray-400 hover:text-white transition-colors">
              <Phone size={11} className="text-blue-400" />
              +7 (707) 225-30-00
            </a>
            <a href="mailto:sales@security.kz" className="flex items-center gap-1.5 text-gray-400 hover:text-white transition-colors">
              <Mail size={11} className="text-blue-400" />
              sales@security.kz
            </a>
            <button
              onClick={() => setCallModal(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-xs font-medium transition-colors"
            >
              Заказать звонок
            </button>
          </div>
        </div>
      </div>

      {/* ── Main header ──────────────────────────────────────────── */}
      <header className={`sticky top-0 z-50 bg-white border-b border-gray-200 ${scrolled ? 'shadow-md' : ''} transition-shadow duration-200`}>
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center gap-3">
            {/* Logo */}
            <a href="/" className="flex items-center gap-2 flex-shrink-0">
              <div className="w-8 h-8 bg-blue-700 rounded-md flex items-center justify-center">
                <Shield size={16} className="text-white" />
              </div>
              <div className="hidden sm:block leading-tight">
                <span className="block text-base font-black text-gray-900 tracking-tight">SECURIA</span>
                <span className="block text-[9px] text-gray-400 font-medium tracking-widest uppercase">Security Systems</span>
              </div>
            </a>

            {/* Catalog button */}
            <button className="hidden md:flex items-center gap-1.5 bg-blue-700 hover:bg-blue-800 text-white px-3 py-2 rounded-lg text-sm font-semibold transition-colors flex-shrink-0">
              <Menu size={15} />
              Каталог
              <ChevronDown size={13} />
            </button>

            {/* Search bar */}
            <div className="flex-1 relative">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearch(e.target.value)}
                placeholder="Поиск по каталогу: товар, артикул, бренд..."
                className="w-full pl-9 pr-4 py-2.5 border border-gray-300 rounded-lg text-sm bg-gray-50 focus:bg-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30 transition-all placeholder:text-gray-400"
              />
            </div>

            {/* Action icons */}
            <div className="flex items-center gap-0.5 flex-shrink-0">
              <button className="relative p-2 text-gray-500 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all">
                <Heart size={18} />
                {favCount > 0 && (
                  <span className="absolute top-1 right-1 w-3.5 h-3.5 bg-red-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center leading-none">
                    {favCount}
                  </span>
                )}
              </button>
              <button className="relative p-2 text-gray-500 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all">
                <ShoppingCart size={18} />
                {cartCount > 0 && (
                  <span className="absolute top-1 right-1 w-3.5 h-3.5 bg-blue-600 text-white text-[9px] font-bold rounded-full flex items-center justify-center leading-none">
                    {cartCount > 9 ? '9+' : cartCount}
                  </span>
                )}
              </button>
              <button className="hidden sm:flex items-center gap-1.5 p-2 text-gray-500 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all text-xs font-medium">
                <User size={18} />
                <span className="hidden lg:block">Войти</span>
              </button>
              {/* Mobile burger */}
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="p-2 text-gray-500 hover:bg-gray-100 rounded-lg transition-all md:hidden"
              >
                {menuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>

        {/* ── Nav bar (desktop) ─────────────────────────────────── */}
        <div className="hidden md:block border-t border-gray-100 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 flex items-center">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="px-4 py-2.5 text-xs font-medium text-gray-600 hover:text-blue-700 border-b-2 border-transparent hover:border-blue-600 transition-all whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
            <div className="ml-auto flex items-center gap-3 py-1.5 text-[11px] text-gray-400">
              <span className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full" />
                10 000+ позиций в наличии
              </span>
              <span className="text-gray-300">|</span>
              <span>Доставка по Казахстану</span>
            </div>
          </div>
        </div>

        {/* ── Mobile menu ──────────────────────────────────────────── */}
        {menuOpen && (
          <div className="md:hidden border-t border-gray-200 bg-white shadow-lg">
            <div className="px-4 py-3 space-y-1">
              <div className="relative mb-3">
                <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => onSearch(e.target.value)}
                  placeholder="Поиск по каталогу..."
                  className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-blue-500 bg-gray-50"
                />
              </div>
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="block px-3 py-2.5 text-sm text-gray-700 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-3 border-t border-gray-100 space-y-2">
                <a href="tel:+77072253000" className="flex items-center gap-2 text-sm text-gray-600 px-3 py-2">
                  <Phone size={14} className="text-blue-600" />
                  +7 (707) 225-30-00
                </a>
                <button
                  onClick={() => { setCallModal(true); setMenuOpen(false); }}
                  className="w-full bg-blue-700 hover:bg-blue-800 text-white py-2.5 rounded-lg text-sm font-semibold transition-colors"
                >
                  Заказать звонок
                </button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* ── Call modal ───────────────────────────────────────────── */}
      {callModal && (
        <div
          className="fixed inset-0 z-[100] bg-black/50 flex items-center justify-center p-4"
          onClick={() => setCallModal(false)}
        >
          <div
            className="bg-white rounded-xl p-6 max-w-sm w-full shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-base font-bold text-gray-900">Заказать звонок</h3>
              <button onClick={() => setCallModal(false)} className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-400">
                <X size={16} />
              </button>
            </div>
            <div className="space-y-3">
              <input
                type="text"
                placeholder="Ваше имя"
                className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30"
              />
              <input
                type="tel"
                placeholder="+7 (___) ___-__-__"
                className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30"
              />
              <button
                className="w-full bg-blue-700 hover:bg-blue-800 text-white py-2.5 rounded-lg text-sm font-semibold transition-colors"
                onClick={() => setCallModal(false)}
              >
                Перезвоните мне
              </button>
            </div>
            <p className="text-xs text-gray-400 mt-3 text-center">Перезвоним в течение 15 минут в рабочее время</p>
          </div>
        </div>
      )}
    </>
  );
}
