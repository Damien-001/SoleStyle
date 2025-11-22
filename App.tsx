import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import FAQ from './pages/FAQ';
import Shipping from './pages/Shipping';
import SizeGuide from './pages/SizeGuide';
import Contact from './pages/Contact';
import Footer from './components/Footer';
import ToastContainer from './components/Toast';
import { CartItem, Product, ToastMessage } from './types';
import { v4 as uuidv4 } from 'uuid';

// ScrollToTop helper
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App: React.FC = () => {
  // State
  const [cart, setCart] = useState<CartItem[]>([]);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Load Cart from LocalStorage
  useEffect(() => {
    const savedCart = localStorage.getItem('solestyle_cart');
    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch (e) {
        console.error("Failed to parse cart", e);
      }
    }
  }, []);

  // Save Cart to LocalStorage
  useEffect(() => {
    localStorage.setItem('solestyle_cart', JSON.stringify(cart));
  }, [cart]);

  // Toast Actions
  const addToast = (message: string, type: 'success' | 'info' = 'success') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts(prev => [...prev, { id, message, type }]);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Cart Actions
  const addToCart = (product: Product, size: number) => {
    setCart(prevCart => {
      // Check if same product + same size exists
      const existingItem = prevCart.find(item => item.id === product.id && item.size === size);
      
      if (existingItem) {
        addToast(`Quantité mise à jour pour ${product.name} (Taille ${size})`, 'info');
        return prevCart.map(item => 
          (item.id === product.id && item.size === size)
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      
      addToast(`${product.name} ajouté au panier`, 'success');
      return [...prevCart, { 
        ...product, 
        size, 
        quantity: 1,
        uniqueId: `${product.id}-${size}` 
      }];
    });
  };

  const updateQuantity = (uniqueId: string, delta: number) => {
    setCart(prevCart => prevCart.map(item => {
      if (item.uniqueId === uniqueId) {
        const newQuantity = item.quantity + delta;
        return newQuantity > 0 ? { ...item, quantity: newQuantity } : item;
      }
      return item;
    }));
  };

  const removeFromCart = (uniqueId: string) => {
    setCart(prevCart => prevCart.filter(item => item.uniqueId !== uniqueId));
    addToast('Article retiré du panier', 'info');
  };

  const clearCart = () => {
    setCart([]);
  };

  return (
    <Router>
      <div className="bg-background text-white min-h-screen flex flex-col font-sans selection:bg-primary selection:text-white">
        <ScrollToTop />
        <Navbar cartItems={cart} />
        
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/catalog" element={<Catalog />} />
            <Route path="/product/:id" element={<ProductDetail addToCart={addToCart} />} />
            <Route 
              path="/cart" 
              element={
                <Cart 
                  cartItems={cart} 
                  updateQuantity={updateQuantity} 
                  removeFromCart={removeFromCart}
                  clearCart={clearCart}
                  showToast={addToast}
                />
              } 
            />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/shipping" element={<Shipping />} />
            <Route path="/size-guide" element={<SizeGuide />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>

        <Footer />
        <ToastContainer toasts={toasts} removeToast={removeToast} />
      </div>
    </Router>
  );
};

export default App;