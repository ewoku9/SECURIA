import { useRef, useState } from 'react';
import {
  Camera, Shield, Flame, Zap, Cable, Droplets, Phone, Radio, DoorOpen, Wrench,
  ChevronLeft, ChevronRight, ArrowRight,
} from 'lucide-react';

const iconMap = { Camera, Shield, Flame, Zap, Cable, Droplets, Phone, Radio, DoorOpen, Wrench };

const CARD_W = 268; // card width + gap

export default function Categories({ categories, searchQuery }) {
  const [activeId, setActiveId] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const scrollRef = useRef(null);

  const filtered = searchQuery
    ? categories.filter((c) =>
        c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.description.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : categories;

  const scroll = (dir) => {
    scrollRef.current?.scrollBy({ left: dir * CARD_W, behavior: 'smooth' });
  };

  return (
    <section id="catalog" className="py-8 bg-[#F1F4F8] border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4">

        {/* Section heading */}
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="section-title">Каталог оборудования</h2>
            <p className="section-subtitle">Более 10 000 наименований от ведущих производителей</p>
          </div>
          {searchQuery && (
            <span className="text-xs text-gray-500">
              Найдено: <b className="text-gray-900">{filtered.length}</b> категорий
            </span>
          )}
        </div>

        {/* Mobile category toggle */}
        <button
          className="md:hidden w-full flex items-center justify-between px-4 py-2.5 mb-4 bg-[#1B2537] text-white rounded-lg text-sm font-semibold"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          <span className="flex items-center gap-2">
            <Shield size={15} />
            Все категории
          </span>
          <ChevronRight size={15} className={`transition-transform ${mobileOpen ? 'rotate-90' : ''}`} />
        </button>

        {/* Mobile dropdown */}
        {mobileOpen && (
          <div className="md:hidden bg-white border border-gray-200 rounded-xl overflow-hidden mb-4 divide-y divide-gray-100">
            {categories.map((cat) => {
              const Icon = iconMap[cat.icon] || Shield;
              return (
                <button
                  key={cat.id}
                  className="w-full flex items-center gap-3 px-4 py-3 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-700 transition-colors text-left"
                  onClick={() => setMobileOpen(false)}
                >
                  <Icon size={14} className="text-gray-400 flex-shrink-0" />
                  <span className="flex-1">{cat.name}</span>
                  <span className="text-[11px] text-gray-400">{cat.count.toLocaleString('ru')}</span>
                </button>
              );
            })}
          </div>
        )}

        <div className="flex gap-4">
          {/* ── Left sidebar (desktop) ───────────────────────────── */}
          <aside className="hidden md:flex flex-col w-[196px] flex-shrink-0">
            <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
              <div className="bg-[#1B2537] px-4 py-2.5">
                <span className="text-xs font-bold text-white uppercase tracking-wider">Каталог</span>
              </div>
              <ul className="divide-y divide-gray-100">
                {categories.map((cat) => {
                  const Icon = iconMap[cat.icon] || Shield;
                  const isActive = activeId === cat.id;
                  return (
                    <li key={cat.id}>
                      <button
                        onClick={() => setActiveId(isActive ? null : cat.id)}
                        className={`w-full flex items-center gap-2.5 px-3 py-2.5 text-left transition-colors text-xs ${
                          isActive
                            ? 'bg-blue-50 text-blue-700 font-semibold'
                            : 'text-gray-700 hover:bg-gray-50 hover:text-blue-700'
                        }`}
                      >
                        <Icon
                          size={13}
                          className={`flex-shrink-0 ${isActive ? 'text-blue-600' : 'text-gray-400'}`}
                        />
                        <span className="flex-1 leading-tight">{cat.name}</span>
                        <span className="text-[10px] text-gray-400 flex-shrink-0 font-mono">
                          {cat.count.toLocaleString('ru')}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </aside>

          {/* ── Carousel (main) ──────────────────────────────────── */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                {activeId
                  ? categories.find((c) => c.id === activeId)?.name
                  : 'Все категории'}
              </span>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => scroll(-1)}
                  className="w-7 h-7 border border-gray-200 bg-white rounded-lg flex items-center justify-center text-gray-500 hover:border-blue-400 hover:text-blue-600 transition-colors"
                >
                  <ChevronLeft size={14} />
                </button>
                <button
                  onClick={() => scroll(1)}
                  className="w-7 h-7 border border-gray-200 bg-white rounded-lg flex items-center justify-center text-gray-500 hover:border-blue-400 hover:text-blue-600 transition-colors"
                >
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>

            {filtered.length === 0 ? (
              <div className="flex items-center justify-center h-44 bg-white border border-gray-200 rounded-xl text-gray-400 text-sm">
                По запросу «{searchQuery}» ничего не найдено
              </div>
            ) : (
              <div
                ref={scrollRef}
                className="flex gap-3 overflow-x-auto scrollbar-hide pb-1"
                style={{ scrollSnapType: 'x mandatory' }}
              >
                {filtered.map((cat) => {
                  const Icon = iconMap[cat.icon] || Shield;
                  return (
                    <CategoryCard key={cat.id} cat={cat} Icon={Icon} />
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function CategoryCard({ cat, Icon }) {
  return (
    <div
      style={{ scrollSnapAlign: 'start', minWidth: '256px', maxWidth: '256px' }}
      className="bg-white border border-gray-200 rounded-xl p-4 cursor-pointer group hover:border-blue-400 hover:shadow-md transition-all duration-200 flex flex-col"
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2 min-w-0">
          <Icon
            size={15}
            className="text-gray-400 group-hover:text-blue-600 transition-colors flex-shrink-0"
          />
          <h4 className="text-sm font-semibold text-gray-900 group-hover:text-blue-700 transition-colors leading-tight truncate">
            {cat.name}
          </h4>
        </div>
        <span className="text-[10px] text-gray-400 bg-gray-100 px-1.5 py-0.5 rounded font-mono flex-shrink-0 ml-2">
          {cat.count.toLocaleString('ru')}
        </span>
      </div>

      {/* Subcategories */}
      <ul className="flex-1 space-y-1.5 mb-3">
        {(cat.subcategories || []).slice(0, 4).map((sub) => (
          <li key={sub} className="flex items-center gap-1.5">
            <span className="w-1 h-1 rounded-full bg-gray-300 flex-shrink-0" />
            <span className="text-xs text-gray-500 hover:text-blue-600 transition-colors cursor-pointer truncate">
              {sub}
            </span>
          </li>
        ))}
      </ul>

      {/* Footer */}
      <div className="flex items-center gap-1 text-blue-600 text-xs font-semibold pt-3 border-t border-gray-100 group-hover:gap-2 transition-all">
        Смотреть все
        <ArrowRight size={12} />
      </div>
    </div>
  );
}
