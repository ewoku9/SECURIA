import { useState } from 'react';
import {
  Camera, Shield, Zap, Radio, DoorOpen,
  Heart, ShoppingCart, Eye, ArrowLeftRight,
} from 'lucide-react';

const iconMap = { Camera, Shield, Zap, Radio, DoorOpen };

const badgeClass = {
  sale: 'bg-red-600 text-white',
  hit: 'bg-orange-500 text-white',
  new: 'bg-blue-600 text-white',
  stock: 'bg-green-600 text-white',
};

export default function Products({ products, searchQuery, onAddToCart, onToggleFav }) {
  const filtered = searchQuery
    ? products.filter((p) =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (p.brand && p.brand.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (p.sku && p.sku.toLowerCase().includes(searchQuery.toLowerCase()))
      )
    : products;

  return (
    <section className="py-8 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="section-title">Товары недели</h2>
            <p className="section-subtitle">Лучшие предложения по выгодным ценам</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="btn-outline text-xs py-1.5 px-3">
              Все товары →
            </button>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 bg-gray-50 rounded-xl border border-gray-200 text-gray-400">
            <Camera size={36} className="mb-2 opacity-20" />
            <p className="text-sm">По запросу «{searchQuery}» товары не найдены</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-3 gap-3">
            {filtered.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={onAddToCart}
                onToggleFav={onToggleFav}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function ProductCard({ product, onAddToCart, onToggleFav }) {
  const [added, setAdded] = useState(false);
  const Icon = iconMap[product.icon] || Camera;

  const handleCart = () => {
    setAdded(true);
    onAddToCart(product.id);
    setTimeout(() => setAdded(false), 1600);
  };

  const discount = product.oldPrice
    ? Math.round((1 - product.price / product.oldPrice) * 100)
    : null;

  return (
    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden group hover:border-blue-300 hover:shadow-md transition-all duration-200 flex flex-col">
      {/* ── Image / placeholder ───────────────────────────────── */}
      <div className="relative h-40 bg-gray-50 border-b border-gray-100 flex items-center justify-center overflow-hidden">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-contain p-3"
            loading="lazy"
          />
        ) : (
          <Icon size={54} className="text-gray-200 group-hover:text-gray-300 transition-colors" strokeWidth={1} />
        )}

        {/* Badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {product.badge && (
            <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${badgeClass[product.badgeType] || 'bg-gray-600 text-white'}`}>
              {product.badge}
            </span>
          )}
          {discount && (
            <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-red-600 text-white">
              −{discount}%
            </span>
          )}
        </div>

        {/* Action buttons (top right) */}
        <div className="absolute top-2 right-2 flex flex-col gap-1">
          <button
            onClick={() => onToggleFav(product.id)}
            className="w-7 h-7 bg-white border border-gray-200 rounded-lg flex items-center justify-center hover:border-red-300 transition-all shadow-sm"
            title="В избранное"
          >
            <Heart
              size={13}
              className={product.favorite ? 'fill-red-500 text-red-500' : 'text-gray-400'}
            />
          </button>
          <button
            className="w-7 h-7 bg-white border border-gray-200 rounded-lg flex items-center justify-center hover:border-blue-300 transition-all shadow-sm"
            title="Сравнить"
          >
            <ArrowLeftRight size={12} className="text-gray-400" />
          </button>
        </div>
      </div>

      {/* ── Card body ─────────────────────────────────────────── */}
      <div className="p-3 flex flex-col flex-1">
        {/* Brand · Category */}
        <div className="flex items-center gap-1.5 mb-1.5">
          {product.brand && (
            <span className="text-[10px] font-bold text-blue-700 uppercase tracking-wide">
              {product.brand}
            </span>
          )}
          {product.brand && <span className="text-gray-300 text-[10px]">·</span>}
          <span className="text-[10px] text-gray-400 truncate">{product.category}</span>
        </div>

        {/* Name */}
        <h3 className="text-xs font-semibold text-gray-900 mb-1 leading-snug group-hover:text-blue-700 transition-colors line-clamp-2">
          {product.name}
        </h3>

        {/* SKU */}
        {product.sku && (
          <p className="text-[10px] text-gray-400 mb-2 font-mono">
            Арт: {product.sku}
          </p>
        )}

        {/* Specs tags */}
        {product.specs && product.specs.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-2.5">
            {product.specs.map((spec) => (
              <span
                key={spec}
                className="text-[10px] bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded border border-gray-200"
              >
                {spec}
              </span>
            ))}
          </div>
        )}

        {/* Stock indicator */}
        <div className="flex items-center gap-1.5 mb-2 mt-auto">
          <span
            className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${product.inStock ? 'bg-green-500' : 'bg-red-500'}`}
          />
          <span className={`text-[10px] font-medium ${product.inStock ? 'text-green-700' : 'text-red-600'}`}>
            {product.inStock ? 'В наличии' : 'Под заказ'}
          </span>
        </div>

        {/* Price row */}
        <div className="flex items-baseline gap-2 mb-3">
          <span className="text-base font-black text-gray-900 leading-tight">
            {product.price.toLocaleString('ru')} ₸
          </span>
          {product.oldPrice && (
            <span className="text-xs text-gray-400 line-through">
              {product.oldPrice.toLocaleString('ru')} ₸
            </span>
          )}
        </div>

        {/* Buttons */}
        <div className="flex gap-1.5">
          <button
            onClick={handleCart}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-semibold transition-colors ${
              added
                ? 'bg-green-600 text-white'
                : 'bg-blue-700 hover:bg-blue-800 text-white'
            }`}
          >
            <ShoppingCart size={13} />
            {added ? 'Добавлено!' : 'В корзину'}
          </button>
          <button
            className="w-8 flex items-center justify-center border border-gray-200 hover:border-blue-400 hover:text-blue-600 rounded-lg text-gray-400 transition-colors bg-white"
            title="Подробнее"
          >
            <Eye size={13} />
          </button>
        </div>
      </div>
    </div>
  );
}
