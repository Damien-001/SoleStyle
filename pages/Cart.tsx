import React, { useState } from 'react';
import { Trash2, ArrowRight, ShoppingBag, CreditCard } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { CartItem } from '../types';

interface CartProps {
  cartItems: CartItem[];
  updateQuantity: (uniqueId: string, delta: number) => void;
  removeFromCart: (uniqueId: string) => void;
  clearCart: () => void;
  showToast: (msg: string, type: 'success' | 'info') => void;
}

const Cart: React.FC<CartProps> = ({ cartItems, updateQuantity, removeFromCart, clearCart, showToast }) => {
  const navigate = useNavigate();
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shippingThreshold = 100000;
  const shippingCost = 5000;
  const shipping = subtotal > shippingThreshold ? 0 : shippingCost;
  const total = subtotal + shipping;

  const handleCheckout = () => {
    setIsCheckingOut(true);
    showToast('Traitement de votre commande...', 'info');
    
    setTimeout(() => {
      setIsCheckingOut(false);
      clearCart();
      showToast('Commande confirmée ! Merci.', 'success');
      navigate('/');
    }, 2000);
  };

  if (cartItems.length === 0) {
    return (
      <div className="pt-32 pb-20 min-h-screen flex flex-col items-center justify-center text-center px-4">
        <div className="w-24 h-24 bg-surfaceHighlight rounded-full flex items-center justify-center mb-6 animate-float">
          <ShoppingBag size={48} className="text-gray-500" />
        </div>
        <h2 className="text-3xl font-display font-bold mb-4">Votre panier est vide</h2>
        <p className="text-gray-400 mb-8 max-w-md">
          Il semblerait que vous n'ayez pas encore craqué. 
          Trouvons la paire qui correspond à votre style.
        </p>
        <button 
          onClick={() => navigate('/catalog')}
          className="bg-primary hover:bg-primary/90 text-white px-8 py-3 rounded-full font-bold transition-all shadow-lg shadow-primary/25"
        >
          Commencer le shopping
        </button>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-display font-bold mb-8">Mon Panier ({cartItems.length})</h1>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Cart Items List */}
          <div className="lg:col-span-2 space-y-6 animate-slide-up">
            {cartItems.map((item) => (
              <div 
                key={item.uniqueId} 
                className="flex flex-col sm:flex-row items-center gap-6 p-4 bg-surfaceHighlight/50 backdrop-blur-sm rounded-2xl border border-white/5 hover:border-white/10 transition-colors"
              >
                <div className="w-full sm:w-32 h-32 flex-shrink-0 bg-surfaceHighlight rounded-xl overflow-hidden">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>

                <div className="flex-grow text-center sm:text-left">
                  <div className="text-xs text-primary font-bold uppercase mb-1">{item.category}</div>
                  <h3 className="text-xl font-bold mb-1">{item.name}</h3>
                  <p className="text-gray-400 text-sm mb-4">Taille : EU {item.size}</p>
                  
                  <div className="flex items-center justify-center sm:justify-start gap-4">
                    <div className="flex items-center bg-surface rounded-lg p-1 border border-white/10">
                      <button 
                        onClick={() => updateQuantity(item.uniqueId, -1)}
                        className="p-2 hover:bg-white/10 rounded-md transition-colors"
                        disabled={item.quantity <= 1}
                      >
                        <Minus size={16} className={item.quantity <= 1 ? 'text-gray-600' : 'text-white'} />
                      </button>
                      <span className="w-8 text-center font-medium">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.uniqueId, 1)}
                        className="p-2 hover:bg-white/10 rounded-md transition-colors"
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                    <button 
                      onClick={() => removeFromCart(item.uniqueId)}
                      className="text-gray-500 hover:text-red-400 transition-colors p-2"
                      aria-label="Supprimer l'article"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                </div>

                <div className="text-xl font-bold text-right min-w-[120px]">
                  {(item.price * item.quantity).toLocaleString('fr-FR')} FCFA
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-28 p-6 bg-surfaceHighlight/80 backdrop-blur-md rounded-3xl border border-white/10 animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <h2 className="text-xl font-bold mb-6">Récapitulatif</h2>
              
              <div className="space-y-4 mb-6 text-sm">
                <div className="flex justify-between text-gray-400">
                  <span>Sous-total</span>
                  <span className="text-white">{subtotal.toLocaleString('fr-FR')} FCFA</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Livraison</span>
                  <span className={shipping === 0 ? 'text-green-400' : 'text-white'}>
                    {shipping === 0 ? 'Gratuite' : `${shipping.toLocaleString('fr-FR')} FCFA`}
                  </span>
                </div>
                {shipping > 0 && (
                  <div className="text-xs text-gray-500 italic">
                    Livraison offerte dès {shippingThreshold.toLocaleString('fr-FR')} FCFA d'achat
                  </div>
                )}
                <div className="h-px bg-white/10 my-4" />
                <div className="flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                    {total.toLocaleString('fr-FR')} FCFA
                  </span>
                </div>
              </div>

              <button 
                onClick={handleCheckout}
                disabled={isCheckingOut}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-bold shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2"
              >
                {isCheckingOut ? (
                  'Traitement...'
                ) : (
                  <>
                    Passer la commande <ArrowRight size={20} />
                  </>
                )}
              </button>
              
              <div className="mt-6 flex items-center justify-center gap-4 text-gray-500">
                 <CreditCard size={20} />
                 <span className="text-xs">Simulation de paiement sécurisé</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Helper icons needed for this file that weren't imported globally
const Minus = ({ size, className }: { size: number, className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><line x1="5" y1="12" x2="19" y2="12"></line></svg>
);
const Plus = ({ size, className }: { size: number, className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
);

export default Cart;