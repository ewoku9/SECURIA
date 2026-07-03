import { MessageCircle, Settings, Wrench, CheckCircle, ArrowRight, Phone } from 'lucide-react';

const steps = [
  {
    num: '01',
    icon: MessageCircle,
    title: 'Консультация',
    desc: 'Расскажите об объекте — офис, склад, жилой комплекс. Подберём оптимальное решение и рассчитаем бюджет.',
  },
  {
    num: '02',
    icon: Settings,
    title: 'Подбор решения',
    desc: 'Разработаем проект системы безопасности, спецификацию оборудования и согласуем с вами каждый этап.',
  },
  {
    num: '03',
    icon: Wrench,
    title: 'Монтаж и сервис',
    desc: 'Профессиональная установка и настройка. Гарантийное и постгарантийное обслуживание.',
  },
];

const features = [
  'Бесплатный выезд инженера на объект',
  'Проект в подарок при заказе от 500 000 ₸',
  'Гарантия на монтажные работы 2 года',
  'Техподдержка после установки',
];

export default function Services() {
  return (
    <section id="services" className="py-10 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-start">

          {/* ── Left ─────────────────────────────────────────────── */}
          <div>
            <div className="inline-flex items-center gap-1.5 bg-blue-50 border border-blue-100 text-blue-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-4 uppercase tracking-wide">
              <Wrench size={11} />
              Монтаж под ключ
            </div>
            <h2 className="text-2xl font-black text-gray-900 mb-3 leading-tight">
              Монтаж и настройка систем безопасности
            </h2>
            <p className="text-sm text-gray-500 leading-relaxed mb-5">
              Подберём оборудование, спроектируем систему, установим камеры, СКУД,
              сигнализацию и пожарную автоматику. Работаем в Алматы, Астане и по всему Казахстану.
            </p>

            <ul className="space-y-2 mb-6">
              {features.map((f) => (
                <li key={f} className="flex items-start gap-2.5">
                  <CheckCircle size={14} className="text-green-500 flex-shrink-0 mt-0.5" />
                  <span className="text-sm text-gray-700">{f}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-2.5">
              <button className="btn-primary">
                Оставить заявку
                <ArrowRight size={15} />
              </button>
              <a href="tel:+77072253000" className="btn-outline">
                <Phone size={14} />
                +7 (707) 225-30-00
              </a>
            </div>
          </div>

          {/* ── Right: steps ─────────────────────────────────────── */}
          <div className="space-y-3">
            {steps.map((step) => (
              <div
                key={step.num}
                className="flex items-start gap-4 bg-[#F1F4F8] border border-gray-200 rounded-xl p-4 group hover:border-blue-200 transition-colors"
              >
                <div className="flex-shrink-0 text-right">
                  <span className="text-[10px] font-black text-gray-300 tracking-widest block">{step.num}</span>
                  <div className="w-9 h-9 bg-white border border-gray-200 rounded-lg flex items-center justify-center group-hover:border-blue-300 transition-colors">
                    <step.icon size={17} className="text-blue-600" strokeWidth={1.5} />
                  </div>
                </div>
                <div className="flex-1 min-w-0 pt-1">
                  <h3 className="text-sm font-bold text-gray-900 mb-1 group-hover:text-blue-700 transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-xs text-gray-500 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
