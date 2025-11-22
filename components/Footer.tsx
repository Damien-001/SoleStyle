import React from 'react';
import { Github, Twitter, Instagram } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const Footer: React.FC = () => {
  const navigate = useNavigate();

  const handleCategoryClick = (category: string) => {
    navigate(`/catalog?category=${category}`);
    window.scrollTo(0, 0);
  };

  return (
    <footer className="bg-surfaceHighlight border-t border-white/5 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <h2 className="text-2xl font-display font-bold mb-4 text-white">SoleStyle<span className="text-primary">.</span></h2>
            <p className="text-gray-400 max-w-xs">
              Redéfinir la chaussure avec un mélange parfait de style, de confort et d'innovation. Marchez avec confiance.
            </p>
          </div>
          
          <div>
            <h3 className="font-bold mb-4 text-white">Boutique</h3>
            <ul className="space-y-2 text-gray-400">
              <li onClick={() => handleCategoryClick('All')} className="hover:text-primary cursor-pointer transition-colors">Nouveautés</li>
              <li onClick={() => handleCategoryClick('All')} className="hover:text-primary cursor-pointer transition-colors">Meilleures Ventes</li>
              <li onClick={() => handleCategoryClick('Sport')} className="hover:text-primary cursor-pointer transition-colors">Sport</li>
              <li onClick={() => handleCategoryClick('Casual')} className="hover:text-primary cursor-pointer transition-colors">Casual</li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-4 text-white">Aide</h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link to="/faq" className="hover:text-primary transition-colors">FAQ</Link>
              </li>
              <li>
                <Link to="/shipping" className="hover:text-primary transition-colors">Livraison & Retours</Link>
              </li>
              <li>
                <Link to="/size-guide" className="hover:text-primary transition-colors">Guide des Tailles</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-primary transition-colors">Nous contacter</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-gray-500 text-sm">
            © 2025 SoleStyle. Tous droits réservés.
          </div>
          <div className="flex gap-6">
            <a href="#" className="text-gray-400 hover:text-white transition-colors"><Twitter size={20} /></a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors"><Instagram size={20} /></a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors"><Github size={20} /></a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;