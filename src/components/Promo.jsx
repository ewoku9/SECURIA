import { Camera, Shield, Wrench, ArrowRight } from 'lucide-react';

const iconMap = { Camera, Shield, Wrench };

export default function Promo({ promos }) {
  return (
    <section className="py-8 bg-[#F1F4F8] border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {promos.map((promo) => {
            const Icon = iconMap[promo.icon] || Shield;
            return promo.dark ? (
              /* Dark variant */
              <div
                key={promo.id}
                className="bg-[#1B2537] border border-[#2a3a52] rounded-xl p-5 flex flex-col group hover:border-blue-500/40 transition-all duration-200"
              >
                <div className="flex items-start justify-between mb-3">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-blue-400 border border-blue-500/30 px-2 py-0.5 rounded">
                    {promo.label}
                  </span>
                  <Icon size={16} className="text-gray-500 group-hover:text-blue-400 transition-colors" />
                </div>
                <h3 className="text-sm font-bold text-white mb-1.5 leading-snug">{promo.title}</h3>
                <p className="text-xs text-gray-400 leading-relaxed flex-1 mb-4">{promo.description}</p>
                <button className="self-start flex items-center gap-1.5 text-xs font-semibold text-blue-400 hover:text-blue-300 transition-colors group/btn">
                  {promo.detail}
                  <ArrowRight size={12} className="group-hover/btn:translate-x-0.5 transition-transform" />
                </button>
              </div>
            ) : (
              /* Light variant */
              <div
                key={promo.id}
                className="bg-white border border-gray-200 rounded-xl p-5 flex flex-col group hover:border-blue-300 hover:shadow-md transition-all duration-200"
              >
                <div className="flex items-start justify-between mb-3">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-blue-700 border border-blue-200 bg-blue-50 px-2 py-0.5 rounded">
                    {promo.label}
                  </span>
                  <Icon size={16} className="text-gray-300 group-hover:text-blue-500 transition-colors" />
                </div>
                <h3 className="text-sm font-bold text-gray-900 mb-1.5 leading-snug">{promo.title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed flex-1 mb-4">{promo.description}</p>
                <button className="self-start flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:text-blue-800 transition-colors group/btn">
                  {promo.detail}
                  <ArrowRight size={12} className="group-hover/btn:translate-x-0.5 transition-transform" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
