import { ArrowRight, Camera, Lock, Shield, Server, Wifi, ChevronRight } from 'lucide-react';

const stats = [
  { value: '20+', label: 'лет на рынке' },
  { value: '10 000+', label: 'товаров в каталоге' },
  { value: 'KZ', label: 'Доставка по Казахстану' },
  { value: 'B2B', label: 'условия для монтажников' },
];

const floatingItems = [
  { icon: Camera, color: 'from-blue-500 to-blue-600',   delay: '0ms'   },
  { icon: Lock,   color: 'from-violet-500 to-violet-600', delay: '80ms'  },
  { icon: Shield, color: 'from-red-500 to-red-600',     delay: '160ms' },
  { icon: Server, color: 'from-slate-600 to-slate-700', delay: '240ms' },
  { icon: Wifi,   color: 'from-green-500 to-green-600', delay: '320ms' },
];

export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-[#0F172A] via-slate-800 to-slate-900 relative overflow-hidden">

      {/* Background blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-blue-500/8 rounded-full blur-3xl" />
        <div className="absolute top-1/2 right-0 w-64 h-64 bg-violet-500/8 rounded-full blur-3xl" />
        <svg className="absolute inset-0 w-full h-full opacity-[0.04]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16 md:py-24 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* ── Left ─────────────────────────────────────────────── */}
          <div className="animate-fade-up">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/15 text-white/80 text-xs font-medium px-4 py-2 rounded-full mb-6">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              Официальный дистрибьютор Hikvision, ZKTeco, Ajax
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-[3.25rem] font-black text-white leading-tight tracking-tight mb-6">
              Оборудование для{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
                систем безопасности
              </span>{' '}
              под любой объект
            </h1>

            <p className="text-lg text-gray-300 leading-relaxed mb-8 max-w-xl">
              Видеонаблюдение, СКУД, пожарная безопасность, кабельная продукция
              и сервисное сопровождение по всему Казахстану.
            </p>

            <div className="flex flex-wrap gap-3 mb-12">
              <a
                href="#catalog"
                className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-2xl font-semibold text-base transition-all hover:shadow-lg hover:shadow-blue-500/25 active:scale-95"
              >
                Перейти в каталог
                <ArrowRight size={17} />
              </a>
              <a
                href="#services"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 text-white px-6 py-3 rounded-2xl font-semibold text-base transition-all duration-200"
              >
                Получить консультацию
                <ChevronRight size={17} />
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {stats.map((s) => (
                <div key={s.label} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-4 text-center">
                  <div className="text-2xl font-black text-white mb-1">{s.value}</div>
                  <div className="text-xs text-gray-400 leading-tight">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Right: animated visual ───────────────────────────── */}
          <div className="hidden lg:flex justify-center items-center relative">
            <div className="relative w-72 h-72">

              {/* Central shield */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-40 h-40 bg-gradient-to-br from-blue-600 to-blue-800 rounded-[2rem] flex items-center justify-center shadow-2xl shadow-blue-500/40">
                  <Shield size={60} className="text-white" strokeWidth={1.5} />
                </div>
              </div>

              {/* Rotating orbital ring */}
              <div
                className="absolute inset-0 rounded-full border border-white/10"
                style={{ animation: 'spin 20s linear infinite' }}
              >
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-blue-500 rounded-full shadow-lg shadow-blue-500/60" />
              </div>
              <div className="absolute inset-4 rounded-full border border-white/5" />

              {/* Floating device icons */}
              {floatingItems.map((item, i) => {
                const angle  = (i / floatingItems.length) * 2 * Math.PI - Math.PI / 2;
                const radius = 130;
                const x = Math.cos(angle) * radius;
                const y = Math.sin(angle) * radius;
                return (
                  <div
                    key={i}
                    className="absolute -translate-x-1/2 -translate-y-1/2 animate-fade-up"
                    style={{ left: `calc(50% + ${x}px)`, top: `calc(50% + ${y}px)`, animationDelay: item.delay }}
                  >
                    <div className={`bg-gradient-to-br ${item.color} w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg hover:scale-110 transition-transform cursor-default`}>
                      <item.icon size={22} className="text-white" strokeWidth={1.5} />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Floating info cards */}
            <div className="absolute top-4 right-0 bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl p-4 text-white min-w-[140px]">
              <div className="text-xs text-gray-400 mb-1">Новых заказов</div>
              <div className="text-2xl font-bold">+127</div>
              <div className="text-xs text-green-400 flex items-center gap-1 mt-1">
                <span className="w-1.5 h-1.5 bg-green-400 rounded-full" />
                сегодня
              </div>
            </div>
            <div className="absolute bottom-4 left-0 bg-white/10 backdrop-blur-sm border border-white/15 rounded-2xl p-4 text-white min-w-[150px]">
              <div className="text-xs text-gray-400 mb-1">Клиентов в 2026</div>
              <div className="text-2xl font-bold">3 400+</div>
              <div className="text-xs text-blue-400 flex items-center gap-1 mt-1">
                <span className="w-1.5 h-1.5 bg-blue-400 rounded-full" />
                активных партнёров
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
