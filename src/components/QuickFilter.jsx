import { useState } from 'react';
import { Sliders, Check } from 'lucide-react';

const objectTypes = ['Офис', 'Склад', 'Магазин', 'Жилой дом', 'Производство', 'Банк'];
const systemTypes = ['Видеонаблюдение', 'Контроль доступа', 'Охранная сигнализация', 'Пожарная система'];
const budgets = ['до 100 000 ₸', '100 000 – 500 000 ₸', '500 000 – 2 000 000 ₸', 'свыше 2 000 000 ₸'];

export default function QuickFilter() {
  const [form, setForm] = useState({ object: '', systems: [], budget: '', phone: '' });
  const [submitted, setSubmitted] = useState(false);

  const toggleSystem = (s) => {
    setForm((prev) => ({
      ...prev,
      systems: prev.systems.includes(s)
        ? prev.systems.filter((v) => v !== s)
        : [...prev.systems, s],
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section className="bg-white border-b border-gray-200 py-6">
      <div className="max-w-7xl mx-auto px-4">
        <div className="bg-[#F1F4F8] border border-gray-200 rounded-xl p-5">
          {/* Heading */}
          <div className="flex items-center gap-2 mb-4">
            <Sliders size={15} className="text-blue-600 flex-shrink-0" />
            <h2 className="text-sm font-bold text-gray-900">Быстрый подбор оборудования</h2>
            <span className="hidden md:block text-xs text-gray-400 ml-1">
              — опишите задачу, наш инженер подберёт решение за 15 минут
            </span>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end">

              {/* Object type */}
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">
                  Тип объекта
                </label>
                <select
                  value={form.object}
                  onChange={(e) => setForm((p) => ({ ...p, object: e.target.value }))}
                  className="w-full border border-gray-200 bg-white rounded-lg px-3 py-2.5 text-sm text-gray-700 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30"
                >
                  <option value="">Выберите тип...</option>
                  {objectTypes.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>

              {/* System types (multi-select chips) */}
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">
                  Что нужно
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {systemTypes.map((s) => {
                    const active = form.systems.includes(s);
                    return (
                      <button
                        key={s}
                        type="button"
                        onClick={() => toggleSystem(s)}
                        className={`flex items-center gap-1 text-[11px] px-2 py-1 rounded border transition-colors font-medium ${
                          active
                            ? 'bg-blue-700 border-blue-700 text-white'
                            : 'bg-white border-gray-200 text-gray-600 hover:border-blue-400 hover:text-blue-600'
                        }`}
                      >
                        {active && <Check size={9} />}
                        {s}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Budget */}
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">
                  Бюджет
                </label>
                <select
                  value={form.budget}
                  onChange={(e) => setForm((p) => ({ ...p, budget: e.target.value }))}
                  className="w-full border border-gray-200 bg-white rounded-lg px-3 py-2.5 text-sm text-gray-700 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30"
                >
                  <option value="">Выберите бюджет...</option>
                  {budgets.map((b) => (
                    <option key={b} value={b}>{b}</option>
                  ))}
                </select>
              </div>

              {/* Phone + Submit */}
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">
                  Телефон
                </label>
                <div className="flex gap-2">
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                    placeholder="+7 (___) ___-__-__"
                    className="flex-1 min-w-0 border border-gray-200 bg-white rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/30"
                  />
                  <button
                    type="submit"
                    className={`flex-shrink-0 px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap ${
                      submitted
                        ? 'bg-green-600 text-white'
                        : 'bg-blue-700 hover:bg-blue-800 text-white'
                    }`}
                  >
                    {submitted ? '✓ Отправлено' : 'Подобрать'}
                  </button>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
