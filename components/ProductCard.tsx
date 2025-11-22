import React from 'react';
import { Plus, Star } from 'lucide-react';
import { Product } from '../types';
import { useNavigate } from 'react-router-dom';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const navigate = useNavigate();

  return (
    <div 
      onClick={() => navigate(`/product/${product.id}`)}
      className="group relative bg-surface/50 backdrop-blur-md border border-white/5 rounded-2xl overflow-hidden transition-all duration-300 hover:transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/20 cursor-pointer flex flex-col h-full animate-slide-up"
    >
      {/* Badge */}
      <div className="absolute top-3 left-3 z-10 flex gap-2">
        {product.isNew && (
          <span className="bg-primary/90 text-white text-xs font-bold px-2 py-1 rounded-full backdrop-blur-sm shadow-lg">
            NOUVEAU
          </span>
        )}
        {product.isPremium && (
          <span className="bg-gradient-to-r from-amber-400 to-orange-500 text-white text-xs font-bold px-2 py-1 rounded-full backdrop-blur-sm shadow-lg flex items-center gap-1">
            <Star size={10} fill="currentColor" /> PREMIUM
          </span>
        )}
        {product.isTrending && (
          <span className="bg-secondary/90 text-white text-xs font-bold px-2 py-1 rounded-full backdrop-blur-sm shadow-lg">
            TENDANCE
          </span>
        )}
      </div>

      {/* Image */}
      <div className="relative aspect-square overflow-hidden bg-surfaceHighlight">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-surface to-transparent opacity-60" />
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-grow">
        <div className="text-xs text-gray-400 mb-1 font-medium uppercase tracking-wider">{product.category}</div>
        <h3 className="text-lg font-display font-bold text-white mb-1 group-hover:text-primary transition-colors">{product.name}</h3>
        <p className="text-sm text-gray-400 line-clamp-2 mb-4 flex-grow">{product.description}</p>
        
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/5">
          <span className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
            {product.price.toLocaleString('fr-FR')} FCFA
          </span>
          <button className="bg-white/10 hover:bg-primary hover:text-white text-white p-2 rounded-full transition-all duration-300 backdrop-blur-sm">
            <Plus size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;