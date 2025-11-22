import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Contact: React.FC = () => {
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('submitting');
    // Simulation d'envoi
    setTimeout(() => {
      setFormStatus('success');
      // Reset après 3 secondes
      setTimeout(() => setFormStatus('idle'), 3000);
    }, 1500);
  };

  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="text-4xl font-display font-bold mb-4">Contactez-nous</h1>
          <p className="text-gray-400">
            Une question ? Une suggestion ? Notre équipe est là pour vous aider.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Informations */}
          <div className="space-y-8 animate-slide-up">
            <div className="bg-surfaceHighlight/50 p-8 rounded-2xl border border-white/5 hover:border-primary/30 transition-colors group">
              <div className="w-12 h-12 bg-primary/20 text-primary rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Mail size={24} />
              </div>
              <h3 className="text-xl font-bold mb-2">Email</h3>
              <p className="text-gray-400 mb-2">Notre équipe vous répond sous 24h.</p>
              <a href="mailto:support@solestyle.com" className="text-primary font-medium hover:underline">support@solestyle.com</a>
            </div>

            <div className="bg-surfaceHighlight/50 p-8 rounded-2xl border border-white/5 hover:border-secondary/30 transition-colors group">
              <div className="w-12 h-12 bg-secondary/20 text-secondary rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Phone size={24} />
              </div>
              <h3 className="text-xl font-bold mb-2">Téléphone</h3>
              <p className="text-gray-400 mb-2">Du lundi au vendredi, 9h - 18h.</p>
              <a href="tel:+33123456789" className="text-secondary font-medium hover:underline">+33 1 23 45 67 89</a>
            </div>

            <div className="bg-surfaceHighlight/50 p-8 rounded-2xl border border-white/5 hover:border-accent/30 transition-colors group">
              <div className="w-12 h-12 bg-accent/20 text-accent rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <MapPin size={24} />
              </div>
              <h3 className="text-xl font-bold mb-2">Siège Social</h3>
              <p className="text-gray-400">
                123 Avenue de la Mode<br />
                75001 Paris, France
              </p>
            </div>
          </div>

          {/* Formulaire */}
          <div className="bg-surfaceHighlight p-8 rounded-3xl border border-white/10 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <h2 className="text-2xl font-bold mb-6">Envoyez-nous un message</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label htmlFor="firstName" className="block text-sm font-medium text-gray-400 mb-2">Prénom</label>
                  <input 
                    type="text" 
                    id="firstName"
                    required
                    className="w-full bg-background border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                    placeholder="Jean"
                  />
                </div>
                <div>
                  <label htmlFor="lastName" className="block text-sm font-medium text-gray-400 mb-2">Nom</label>
                  <input 
                    type="text" 
                    id="lastName"
                    required
                    className="w-full bg-background border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                    placeholder="Dupont"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-400 mb-2">Email</label>
                <input 
                  type="email" 
                  id="email"
                  required
                  className="w-full bg-background border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                  placeholder="jean.dupont@exemple.com"
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-gray-400 mb-2">Sujet</label>
                <select 
                  id="subject"
                  className="w-full bg-background border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                >
                  <option>Question sur ma commande</option>
                  <option>Information produit</option>
                  <option>Retour / Échange</option>
                  <option>Autre</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-400 mb-2">Message</label>
                <textarea 
                  id="message"
                  rows={4}
                  required
                  className="w-full bg-background border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all resize-none"
                  placeholder="Comment pouvons-nous vous aider ?"
                ></textarea>
              </div>

              <button 
                type="submit"
                disabled={formStatus !== 'idle'}
                className={`w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-all duration-300 ${
                  formStatus === 'success' 
                    ? 'bg-green-500 text-white' 
                    : 'bg-gradient-to-r from-primary to-secondary text-white hover:shadow-lg hover:shadow-primary/25'
                }`}
              >
                {formStatus === 'submitting' ? (
                  'Envoi en cours...'
                ) : formStatus === 'success' ? (
                  'Message envoyé !'
                ) : (
                  <>
                    Envoyer le message <Send size={18} />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;