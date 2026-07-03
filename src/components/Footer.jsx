import { Shield, Phone, Mail, MapPin, ArrowRight, Instagram, Youtube, Send } from 'lucide-react';

const catalogLinks = [
  'Видеонаблюдение', 'Контроль доступа', 'Охранно-пожарные',
  'Источники питания', 'Кабельная продукция', 'Пожаротушение',
];
const serviceLinks = [
  'Проектирование', 'Монтаж и настройка', 'Техобслуживание', 'Гарантийный ремонт',
];
const learnLinks = ['Семинары и вебинары', 'Сертификация', 'База знаний', 'Документация'];

export default function Footer() {
  return (
    <footer id="footer" className="bg-[#111827] text-white">
      <div className="max-w-7xl mx-auto px-4 pt-12 pb-6">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 mb-10">

          {/* Brand */}
          <div className="col-span-2 md:col-span-3 lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-blue-700 rounded-md flex items-center justify-center flex-shrink-0">
                <Shield size={16} className="text-white" />
              </div>
              <div className="leading-tight">
                <span className="block text-base font-black tracking-tight">SECURIA</span>
                <span className="block text-[9px] text-gray-500 font-medium tracking-widest uppercase">Security Systems</span>
              </div>
            </div>
            <p className="text-xs text-gray-500 leading-relaxed mb-5 max-w-xs">
              Ведущий поставщик оборудования для систем безопасности в Казахстане.
              Официальный дистрибьютор крупнейших мировых брендов с 2004 года.
            </p>
            <div className="space-y-2 mb-5">
              <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="flex items-start gap-2.5 text-xs text-gray-500 hover:text-white transition-colors">
                <MapPin size={13} className="text-blue-500 flex-shrink-0 mt-0.5" />
                г. Алматы, ул. Байзакова, 60
              </a>
              <a href="tel:+77072253000" className="flex items-center gap-2.5 text-xs text-gray-500 hover:text-white transition-colors">
                <Phone size={13} className="text-blue-500 flex-shrink-0" />
                +7 (707) 225-30-00
              </a>
              <a href="mailto:sales@security.kz" className="flex items-center gap-2.5 text-xs text-gray-500 hover:text-white transition-colors">
                <Mail size={13} className="text-blue-500 flex-shrink-0" />
                sales@security.kz
              </a>
            </div>
            <div className="flex items-center gap-2">
              {[{ Icon: Send, label: 'Telegram' }, { Icon: Instagram, label: 'Instagram' }, { Icon: Youtube, label: 'Youtube' }].map(({ Icon, label }) => (
                <button
                  key={label}
                  aria-label={label}
                  className="w-8 h-8 border border-gray-700 rounded-lg flex items-center justify-center text-gray-500 hover:border-blue-500 hover:text-blue-400 transition-all"
                >
                  <Icon size={14} />
                </button>
              ))}
            </div>
          </div>

          {/* Catalog */}
          <div>
            <h4 className="text-xs font-bold text-white mb-3 uppercase tracking-wider">Каталог</h4>
            <ul className="space-y-2">
              {catalogLinks.map((l) => (
                <li key={l}>
                  <a href="#catalog" className="text-xs text-gray-500 hover:text-white transition-colors">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-xs font-bold text-white mb-3 uppercase tracking-wider">Услуги</h4>
            <ul className="space-y-2">
              {serviceLinks.map((l) => (
                <li key={l}>
                  <a href="#services" className="text-xs text-gray-500 hover:text-white transition-colors">
                    {l}
                  </a>
                </li>
              ))}
            </ul>

            <h4 className="text-xs font-bold text-white mt-5 mb-3 uppercase tracking-wider">Обучение</h4>
            <ul className="space-y-2">
              {learnLinks.map((l) => (
                <li key={l}>
                  <a href="#news" className="text-xs text-gray-500 hover:text-white transition-colors">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-xs font-bold text-white mb-3 uppercase tracking-wider">Новости на email</h4>
            <p className="text-xs text-gray-500 mb-3 leading-relaxed">
              Акции, новинки и технические обновления
            </p>
            <input
              type="email"
              placeholder="Ваш email"
              className="w-full bg-white/5 border border-gray-700 rounded-lg px-3 py-2.5 text-xs text-white placeholder:text-gray-600 focus:outline-none focus:border-blue-500 mb-2 transition-colors"
            />
            <button className="w-full bg-blue-700 hover:bg-blue-600 text-white py-2.5 rounded-lg text-xs font-semibold transition-colors flex items-center justify-center gap-2">
              Подписаться <ArrowRight size={12} />
            </button>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-800 pt-5 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-[11px] text-gray-600">
            © 2004–2026 SECURIA. Все права защищены. Оборудование для систем безопасности в Казахстане.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-[11px] text-gray-600 hover:text-white transition-colors">Политика конфиденциальности</a>
            <a href="#" className="text-[11px] text-gray-600 hover:text-white transition-colors">Оферта</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
