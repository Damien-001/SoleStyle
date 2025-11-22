import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Minus, Plus, ShoppingBag } from 'lucide-react';
import { getProductById, getSimilarProducts } from '../services/productService';
import { Product, Category } from '../types';
import ProductCard from '../components/ProductCard';

interface ProductDetailProps {
  addToCart: (product: Product, size: number) => void;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ addToCart }) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | undefined>(undefined);
  const [activeImage, setActiveImage] = useState<string>('');
  const [selectedSize, setSelectedSize] = useState<number | null>(null);
  const [isAdding, setIsAdding] = useState(false);

  useEffect(() => {
    if (id) {
      const found = getProductById(parseInt(id));
      if (found) {
        setProduct(found);
        setActiveImage(found.image);
        setSelectedSize(null);
        window.scrollTo(0, 0);
      } else {
        navigate('/catalog');
      }
    }
  }, [id, navigate]);

  if (!product) return null;

  const similarProducts = getSimilarProducts(product);
  const sizes = [38, 39, 40, 41, 42, 43, 44, 45];
  // Use product.images if available, otherwise fallback to just the main image
  const galleryImages = product.images && product.images.length > 0 ? product.images : [product.image];

  const handleAddToCart = () => {
    if (!selectedSize) return;
    
    setIsAdding(true);
    addToCart(product, selectedSize);
    
    setTimeout(() => {
      setIsAdding(false);
    }, 500);
  };

  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center text-gray-400 hover:text-white mb-8 transition-colors"
        >
          <ArrowLeft size={20} className="mr-2" /> Retour
        </button>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Image Gallery Section */}
          <div className="flex flex-col gap-4">
            {/* Main Image */}
            <div className="relative aspect-square rounded-3xl overflow-hidden bg-surfaceHighlight group animate-fade-in">
              <img 
                src={activeImage} 
                alt={product.name} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent pointer-events-none" />
            </div>
            
            {/* Thumbnails */}
            {galleryImages.length > 1 && (
              <div className="grid grid-cols-4 gap-4 animate-slide-up" style={{ animationDelay: '0.1s' }}>
                {galleryImages.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveImage(img)}
                    className={`relative aspect-square rounded-xl overflow-hidden border-2 transition-all duration-300 ${
                      activeImage === img 
                        ? 'border-primary ring-2 ring-primary/30 scale-95' 
                        : 'border-transparent hover:border-white/20 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img 
                      src={img} 
                      alt={`${product.name} view ${index + 1}`} 
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info Section */}
          <div className="flex flex-col justify-center animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <div className="mb-2">
              <span className="text-primary font-semibold tracking-wider uppercase text-sm">{product.category}</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-display font-bold mb-4 text-white">{product.name}</h1>
            <p className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent mb-8">
              {product.price.toLocaleString('fr-FR')} FCFA
            </p>

            <p className="text-gray-400 leading-relaxed mb-8 text-lg">
              {product.longDescription}
            </p>

            {/* Size Selector */}
            <div className="mb-8">
              <div className="flex justify-between mb-4">
                <span className="text-sm font-medium text-gray-300">Choisir la taille (EU)</span>
                <span 
                  onClick={() => navigate('/size-guide')}
                  className="text-sm text-primary cursor-pointer hover:underline"
                >
                  Guide des tailles
                </span>
              </div>
              <div className="grid grid-cols-4 gap-3">
                {sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`py-3 rounded-xl font-medium transition-all duration-200 ${
                      selectedSize === size
                        ? 'bg-white text-background shadow-lg scale-105'
                        : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
              {selectedSize === null && (
                <p className="text-red-400 text-sm mt-2 animate-pulse opacity-0 transition-opacity duration-300" id="size-error">
                  Veuillez sélectionner une taille
                </p>
              )}
            </div>

            {/* Add to Cart */}
            <button
              onClick={handleAddToCart}
              disabled={!selectedSize}
              className={`w-full py-4 px-6 rounded-xl font-bold text-lg flex items-center justify-center gap-3 transition-all duration-300 ${
                selectedSize
                  ? 'bg-gradient-to-r from-primary to-indigo-600 text-white shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:scale-[1.02] active:scale-[0.98]'
                  : 'bg-surfaceHighlight text-gray-500 cursor-not-allowed'
              }`}
            >
              <ShoppingBag size={24} />
              {isAdding ? 'Ajouté au panier !' : 'Ajouter au panier'}
            </button>
          </div>
        </div>

        {/* Similar Products */}
        <div className="mt-24">
          <h2 className="text-2xl font-display font-bold mb-8">Vous aimerez aussi</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {similarProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;