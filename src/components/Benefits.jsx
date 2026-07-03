import { Truck, BadgeCheck, CreditCard, Headphones } from 'lucide-react';

const iconMap = { Truck, BadgeCheck, CreditCard, Headphones };

export default function Benefits({ benefits }) {
  return (
    <section className="bg-[#F1F4F8] border-b border-gray-200 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {benefits.map((b) => {
            const Icon = iconMap[b.icon] || Truck;
            return (
              <div
                key={b.title}
                className="bg-white border border-gray-200 rounded-xl p-4 flex items-start gap-3 group hover:border-blue-200 transition-colors"
              >
                <div className="w-9 h-9 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center flex-shrink-0 group-hover:bg-blue-100 transition-colors">
                  <Icon size={17} className="text-blue-600" strokeWidth={1.5} />
                </div>
                <div className="min-w-0">
                  <h3 className="text-xs font-bold text-gray-900 mb-0.5 leading-tight">{b.title}</h3>
                  <p className="text-[11px] text-gray-500 leading-relaxed">{b.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
