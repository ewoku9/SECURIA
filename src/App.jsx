import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import QuickFilter from './components/QuickFilter';
import Categories from './components/Categories';
import Promo from './components/Promo';
import Products from './components/Products';
import Benefits from './components/Benefits';
import Services from './components/Services';
import News from './components/News';
import Footer from './components/Footer';
import { categories, products as initialProducts, promos, news, benefits } from './data';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [cartCount, setCartCount] = useState(0);
  const [products, setProducts] = useState(initialProducts);

  const handleAddToCart = () => setCartCount((c) => c + 1);

  const handleToggleFav = (id) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, favorite: !p.favorite } : p))
    );
  };

  const favCount = products.filter((p) => p.favorite).length;

  return (
    <div className="min-h-screen">
      <Header
        cartCount={cartCount}
        favCount={favCount}
        onSearch={setSearchQuery}
        searchQuery={searchQuery}
      />
      <main>
        <Hero />
        <QuickFilter />
        <Categories categories={categories} searchQuery={searchQuery} />
        <Promo promos={promos} />
        <Products
          products={products}
          searchQuery={searchQuery}
          onAddToCart={handleAddToCart}
          onToggleFav={handleToggleFav}
        />
        <Benefits benefits={benefits} />
        <Services />
        <News news={news} />
      </main>
      <Footer />
    </div>
  );
}
