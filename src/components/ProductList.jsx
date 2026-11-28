import React from 'react';
import ProductCard from './ProductCard';

const ProductList = ({ products, onAddToCart, onOpenSizeChart }) => {
  if (products.length === 0) {
    return (
      <div className="no-products">
        <h3>No Items Found</h3>
        <p>We couldn't find any products matching your criteria. Try adjusting your filters or search term.</p>
      </div>
    );
  }

  return (
    <section className="product-list-section">
      <div className="product-grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={onAddToCart}
            onOpenSizeChart={onOpenSizeChart}
          />
        ))}
      </div>
    </section>
  );
};

export default ProductList;
