import React from 'react';
import { Truck, RotateCcw, ShieldCheck } from 'lucide-react';

const Shipping: React.FC = () => {
  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <h1 className="text-4xl font-display font-bold mb-4">Livraison & Retours</h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Nous nous engageons à vous offrir une expérience d'achat fluide, de la commande jusqu'à la réception, avec une politique de retour flexible.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16 animate-slide-up">
          <div className="bg-surfaceHighlight p-6 rounded-2xl border border-white/5 text-center">
            <div className="w-12 h-12 bg-primary/20 text-primary rounded-full flex items-center justify-center mx-auto mb-4">
              <Truck size={24} />
            </div>
            <h3 className="text-xl font-bold mb-2">Livraison Rapide</h3>
            <p className="text-gray-400 text-sm">Expédition sous 24h pour toute commande passée avant 14h.</p>
          </div>
          <div className="bg-surfaceHighlight p-6 rounded-2xl border border-white/5 text-center">
            <div className="w-12 h-12 bg-secondary/20 text-secondary rounded-full flex items-center justify-center mx-auto mb-4">
              <RotateCcw size={24} />
            </div>
            <h3 className="text-xl font-bold mb-2">Retours Gratuits</h3>
            <p className="text-gray-400 text-sm">30 jours pour changer d'avis. Étiquette de retour incluse.</p>
          </div>
          <div className="bg-surfaceHighlight p-6 rounded-2xl border border-white/5 text-center">
            <div className="w-12 h-12 bg-accent/20 text-accent rounded-full flex items-center justify-center mx-auto mb-4">
              <ShieldCheck size={24} />
            </div>
            <h3 className="text-xl font-bold mb-2">Garantie Satisfait</h3>
            <p className="text-gray-400 text-sm">Remboursement intégral si le produit ne vous convient pas.</p>
          </div>
        </div>

        <div className="space-y-12 animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <section>
            <h2 className="text-2xl font-display font-bold mb-6 border-l-4 border-primary pl-4">Options de Livraison</h2>
            <div className="bg-surfaceHighlight/30 rounded-xl overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/10 bg-white/5">
                    <th className="p-4 text-sm font-bold text-white">Mode</th>
                    <th className="p-4 text-sm font-bold text-white">Délai</th>
                    <th className="p-4 text-sm font-bold text-white">Tarif</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  <tr>
                    <td className="p-4 text-gray-300">Standard</td>
                    <td className="p-4 text-gray-400">3-5 jours ouvrables</td>
                    <td className="p-4 text-gray-300">Gratuit dès 100 000 FCFA (sinon 5 000 FCFA)</td>
                  </tr>
                  <tr>
                    <td className="p-4 text-gray-300">Express</td>
                    <td className="p-4 text-gray-400">1-2 jours ouvrables</td>
                    <td className="p-4 text-gray-300">10 000 FCFA</td>
                  </tr>
                  <tr>
                    <td className="p-4 text-gray-300">Point Relais</td>
                    <td className="p-4 text-gray-400">3-6 jours ouvrables</td>
                    <td className="p-4 text-gray-300">3 000 FCFA</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-display font-bold mb-6 border-l-4 border-secondary pl-4">Procédure de Retour</h2>
            <div className="space-y-4 text-gray-400">
              <p>
                Pour effectuer un retour, suivez ces étapes simples :
              </p>
              <ol className="list-decimal list-inside space-y-2 ml-4">
                <li>Connectez-vous à votre compte et allez dans "Mes Commandes".</li>
                <li>Sélectionnez la commande concernée et cliquez sur "Retourner un article".</li>
                <li>Imprimez l'étiquette de retour prépayée générée.</li>
                <li>Placez les articles dans leur emballage d'origine et collez l'étiquette sur le colis.</li>
                <li>Déposez le colis dans le bureau de poste ou point relais le plus proche.</li>
              </ol>
              <p className="mt-4 text-sm italic">
                Note : Les remboursements sont traités sous 5 à 10 jours ouvrables après réception de votre retour.
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Shipping;