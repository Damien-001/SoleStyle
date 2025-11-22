import React from 'react';
import { ArrowRight, Activity, Coffee, Briefcase } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { getFeaturedProducts } from '../services/productService';
import ProductCard from '../components/ProductCard';

const Home: React.FC = () => {
  const navigate = useNavigate();
  const featuredProducts = getFeaturedProducts();

  return (
    <div className="w-full overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-20">
        {/* Background Elements */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[128px] -z-10 mix-blend-screen" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-[128px] -z-10 mix-blend-screen" />
        
        <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 text-center lg:text-left z-10">
            <h1 className="text-5xl md:text-7xl font-display font-extrabold leading-tight animate-fade-in">
              Votre Style, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-accent animate-pulse">
                Votre Signature
              </span>
            </h1>
            <p className="text-lg text-gray-400 max-w-xl mx-auto lg:mx-0 font-light">
              Découvrez la fusion parfaite entre confort, innovation et perfection esthétique. 
              Rehaussez votre style avec notre collection premium.
            </p>
            <button 
              onClick={() => navigate('/catalog')}
              className="group relative inline-flex items-center gap-3 px-8 py-4 bg-white text-background font-bold rounded-full overflow-hidden transition-all hover:scale-105 hover:shadow-[0_0_40px_-10px_rgba(255,255,255,0.3)]"
            >
              Voir la Collection
              <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Floating Cards Hero Visual */}
          <div className="relative h-[500px] hidden lg:block">
            <div className="absolute top-10 left-10 w-64 p-4 rounded-2xl bg-white/5 backdrop-blur-lg border border-white/10 animate-float shadow-2xl z-20">
              <img src="https://picsum.photos/seed/shoe1/400/400" alt="Hero Shoe 1" className="rounded-xl mb-4 shadow-lg" />
              <div className="h-2 w-20 bg-white/20 rounded mb-2"></div>
              <div className="h-2 w-32 bg-white/10 rounded"></div>
            </div>
            <div className="absolute top-1/2 right-10 w-60 p-4 rounded-2xl bg-white/5 backdrop-blur-lg border border-white/10 animate-float shadow-2xl z-10" style={{ animationDelay: '1s' }}>
              <img src="https://picsum.photos/seed/shoe2/400/400" alt="Hero Shoe 2" className="rounded-xl mb-4 shadow-lg" />
              <div className="h-2 w-16 bg-white/20 rounded mb-2"></div>
            </div>
            <div className="absolute bottom-20 left-20 w-56 p-4 rounded-2xl bg-white/5 backdrop-blur-lg border border-white/10 animate-float shadow-2xl z-30" style={{ animationDelay: '2s' }}>
              <img src="https://picsum.photos/seed/shoe3/400/400" alt="Hero Shoe 3" className="rounded-xl mb-4 shadow-lg" />
              <div className="h-2 w-24 bg-white/20 rounded mb-2"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 bg-surface/30 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: 'Sport', icon: <Activity className="w-8 h-8 text-accent" />, desc: 'Performance & Agilité', gradient: 'from-blue-500/20 to-cyan-500/20', filterName: 'Sport' },
              { name: 'Casual', icon: <Coffee className="w-8 h-8 text-secondary" />, desc: 'Confort Quotidien', gradient: 'from-pink-500/20 to-rose-500/20', filterName: 'Casual' },
              { name: 'Habillé', icon: <Briefcase className="w-8 h-8 text-primary" />, desc: 'Élégant & Raffiné', gradient: 'from-violet-500/20 to-indigo-500/20', filterName: 'Habillé' },
            ].map((cat) => (
              <div 
                key={cat.name}
                onClick={() => navigate(`/catalog?category=${cat.filterName}`)}
                className={`group relative overflow-hidden rounded-3xl p-8 border border-white/5 bg-gradient-to-br ${cat.gradient} cursor-pointer transition-all hover:-translate-y-2 hover:shadow-2xl`}
              >
                <div className="relative z-10">
                  <div className="mb-4 p-3 bg-white/10 rounded-2xl w-fit backdrop-blur-md">
                    {cat.icon}
                  </div>
                  <h3 className="text-2xl font-display font-bold mb-2">{cat.name}</h3>
                  <p className="text-gray-400 group-hover:text-white transition-colors">{cat.desc}</p>
                </div>
                <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-white/5 rounded-full blur-2xl group-hover:bg-white/10 transition-colors" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-2">Tendances du Moment</h2>
              <p className="text-gray-400">Notre sélection de saison</p>
            </div>
            <button 
              onClick={() => navigate('/catalog')}
              className="text-primary hover:text-white transition-colors font-medium flex items-center gap-2"
            >
              Tout Voir <ArrowRight size={16} />
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;