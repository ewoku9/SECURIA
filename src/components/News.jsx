import { Calendar, ArrowRight, Newspaper, CalendarDays } from 'lucide-react';

export default function News({ news }) {
  const articles = news.filter((n) => n.type === 'news');
  const events = news.filter((n) => n.type === 'event');

  return (
    <section id="news" className="py-10 bg-[#F1F4F8] border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="section-title">Новости и мероприятия</h2>
            <p className="section-subtitle">Актуальные обновления, акции и обучение</p>
          </div>
          <button className="btn-outline text-xs py-1.5 px-3 hidden md:flex">
            Все новости →
          </button>
        </div>

        <div className="grid lg:grid-cols-3 gap-5">
          {/* News (2/3) */}
          <div className="lg:col-span-2 space-y-3">
            <div className="flex items-center gap-2 mb-3">
              <Newspaper size={14} className="text-blue-600" />
              <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Новости</span>
            </div>
            {articles.map((item) => (
              <div
                key={item.id}
                className="bg-white border border-gray-200 rounded-xl p-4 group hover:border-blue-200 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3 mb-2">
                  <span className={`text-[10px] font-semibold px-2 py-0.5 rounded ${item.color}`}>
                    {item.category}
                  </span>
                  <span className="text-[11px] text-gray-400 flex items-center gap-1">
                    <Calendar size={10} />
                    {item.date}
                  </span>
                </div>
                <h4 className="text-sm font-bold text-gray-900 mb-1 group-hover:text-blue-700 transition-colors leading-snug">
                  {item.title}
                </h4>
                <p className="text-xs text-gray-500 leading-relaxed mb-3">{item.description}</p>
                <button className="text-xs font-semibold text-blue-600 flex items-center gap-1 hover:gap-2 transition-all">
                  Читать <ArrowRight size={11} />
                </button>
              </div>
            ))}
          </div>

          {/* Events (1/3) */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <CalendarDays size={14} className="text-blue-600" />
              <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Мероприятия</span>
            </div>
            <div className="space-y-3">
              {events.map((item) => (
                <div
                  key={item.id}
                  className="bg-white border border-gray-200 rounded-xl p-4 group hover:border-blue-200 transition-colors cursor-pointer"
                >
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 bg-[#F1F4F8] border border-gray-200 rounded-lg px-2.5 py-1.5 text-center min-w-[44px] group-hover:border-blue-300 group-hover:bg-blue-50 transition-colors">
                      <div className="text-lg font-black text-gray-900 leading-none">
                        {item.date.split(' ')[0]}
                      </div>
                      <div className="text-[10px] text-gray-500 font-medium">
                        {item.date.split(' ')[1]}
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded inline-block mb-1 ${item.color}`}>
                        {item.category}
                      </span>
                      <h4 className="text-xs font-bold text-gray-900 leading-snug mb-1 group-hover:text-blue-700 transition-colors line-clamp-2">
                        {item.title}
                      </h4>
                      <p className="text-[11px] text-gray-400 leading-relaxed line-clamp-2">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div className="mt-4 bg-[#1B2537] border border-[#2a3a52] rounded-xl p-5">
              <h4 className="text-sm font-bold text-white mb-1.5">Обучение и сертификация</h4>
              <p className="text-xs text-gray-400 leading-relaxed mb-4">
                Прокачайте навыки монтажа систем безопасности на наших курсах
              </p>
              <button className="w-full bg-blue-700 hover:bg-blue-600 text-white py-2.5 rounded-lg text-xs font-semibold transition-colors flex items-center justify-center gap-2">
                Все мероприятия <ArrowRight size={13} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
