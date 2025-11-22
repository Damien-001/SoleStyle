import React, { useState } from 'react';
import { ShoppingBag, Menu, X, Home, Grid } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { CartItem } from '../types';

interface NavbarProps {
  cartItems: CartItem[];
}

const Navbar: React.FC<NavbarProps> = ({ cartItems }) => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const navLinkClass = (path: string) => `
    relative px-4 py-2 text-sm font-medium transition-colors duration-300
    ${location.pathname === path 
      ? 'text-white after:content-[""] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-primary' 
      : 'text-gray-400 hover:text-white'
    }
  `;

  const toggleMenu = () => setIsOpen(!isOpen);

  const handleNavigate = (path: string) => {
    navigate(path);
    setIsOpen(false);
  };

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-background/70 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <div 
              className="flex-shrink-0 cursor-pointer group"
              onClick={() => handleNavigate('/')}
            >
              <h1 className="text-2xl font-display font-extrabold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400 group-hover:from-primary group-hover:to-accent transition-all duration-300">
                SoleStyle<span className="text-primary">.</span>
              </h1>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:block">
              <div className="flex items-baseline space-x-4">
                <button onClick={() => handleNavigate('/')} className={navLinkClass('/')}>
                  Accueil
                </button>
                <button onClick={() => handleNavigate('/catalog')} className={navLinkClass('/catalog')}>
                  Collection
                </button>
              </div>
            </div>

            {/* Cart & Mobile Menu Button */}
            <div className="flex items-center gap-4">
              <button 
                onClick={() => handleNavigate('/cart')}
                className="relative p-2 text-gray-400 hover:text-white transition-colors group"
                aria-label="Panier"
              >
                <ShoppingBag size={24} className="group-hover:scale-110 transition-transform" />
                {totalItems > 0 && (
                  <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-gradient-to-r from-primary to-secondary rounded-full shadow-lg animate-fade-in">
                    {totalItems}
                  </span>
                )}
              </button>
              
              <div className="md:hidden">
                <button
                  onClick={toggleMenu}
                  className="p-2 text-gray-400 hover:text-white transition-colors"
                >
                  {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div 
        className={`fixed inset-0 z-40 bg-background/95 backdrop-blur-xl md:hidden transition-all duration-300 ease-in-out ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        style={{ top: '80px' }}
      >
        <div className="px-4 pt-4 pb-8 space-y-4">
          <button 
            onClick={() => handleNavigate('/')}
            className="flex items-center w-full px-4 py-3 text-lg font-medium text-gray-300 hover:text-white hover:bg-white/5 rounded-xl transition-colors"
          >
            <Home className="mr-3" size={20} />
            Accueil
          </button>
          <button 
            onClick={() => handleNavigate('/catalog')}
            className="flex items-center w-full px-4 py-3 text-lg font-medium text-gray-300 hover:text-white hover:bg-white/5 rounded-xl transition-colors"
          >
            <Grid className="mr-3" size={20} />
            Collection
          </button>
        </div>
      </div>
    </>
  );
};

export default Navbar;