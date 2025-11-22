import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Category } from '../types';
import { getProducts, getProductsByCategory } from '../services/productService';
import ProductCard from '../components/ProductCard';

const Catalog: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') as Category | 'All' || 'All';
  const [activeFilter, setActiveFilter] = useState<Category | 'All'>(initialCategory);
  
  useEffect(() => {
    const cat = searchParams.get('category') as Category;
    if (cat && Object.values(Category).includes(cat)) {
      setActiveFilter(cat);
    } else {
      setActiveFilter('All');
    }
  }, [searchParams]);

  const handleFilterChange = (filter: Category | 'All') => {
    setActiveFilter(filter);
    if (filter === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ category: filter });
    }
  };

  const products = activeFilter === 'All' 
    ? getProducts() 
    : getProductsByCategory(activeFilter);

  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">Notre Collection</h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Découvrez la paire parfaite pour votre style de vie. Des équipements sportifs haute performance aux tenues de soirée élégantes.
          </p>
        </div>

        {/* Filters */}
        <div className="flex justify-center mb-12 animate-slide-up">
          <div className="flex gap-2 p-1 bg-surfaceHighlight rounded-full border border-white/5 overflow-x-auto max-w-full">
            {['All', ...Object.values(Category)].map((filter) => (
              <button
                key={filter}
                onClick={() => handleFilterChange(filter as Category | 'All')}
                className={`px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300 whitespace-nowrap ${
                  activeFilter === filter
                    ? 'bg-primary text-white shadow-lg'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {filter === 'All' ? 'Tout' : filter}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        {products.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 text-gray-500">
            Aucun produit trouvé dans cette catégorie.
          </div>
        )}
      </div>
    </div>
  );
};

export default Catalog;