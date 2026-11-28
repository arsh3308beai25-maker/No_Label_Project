import React from 'react';
import { useDispatch } from 'react-redux';
import Hero from '../components/Hero';
import Filters from '../components/Filters';
import ProductList from '../components/ProductList';
import { addToCart } from '../store/cartSlice';

const HomePage = ({
  products,
  activeCategory,
  setActiveCategory,
  searchQuery,
  setSearchQuery,
  sortBy,
  setSortBy,
  onOpenSizeChart,
  onOpenCart
}) => {
  const dispatch = useDispatch();

  const handleAddToCart = (product, size) => {
    dispatch(addToCart({ product, size }));
    if (onOpenCart) {
      onOpenCart();
    }
  };

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      activeCategory === 'All' || product.category === activeCategory;
    const matchesSearch =
      product.name.toLowerCase().includes((searchQuery || '').toLowerCase()) ||
      product.desc.toLowerCase().includes((searchQuery || '').toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-low-high') {
      return a.price - b.price;
    }
    if (sortBy === 'price-high-low') {
      return b.price - a.price;
    }
    return 0;
  });

  return (
    <div className="home-page">
      <Hero />

      <main className="main-content">
        <div className="section-header">
          <h2>THE COLLECTION</h2>
          <p>India's ultimate blank label essentials. Zero branding, maximum quality.</p>
        </div>

        <Filters
          activeCategory={activeCategory}
          setActiveCategory={setActiveCategory}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          sortBy={sortBy}
          setSortBy={setSortBy}
        />

        <ProductList
          products={sortedProducts}
          onAddToCart={handleAddToCart}
          onOpenSizeChart={onOpenSizeChart}
        />
      </main>
    </div>
  );
};

export default HomePage;
