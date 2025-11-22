import React from 'react';

const SizeGuide: React.FC = () => {
  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-4xl font-display font-bold mb-4">Guide des Tailles</h1>
          <p className="text-gray-400">
            Trouvez la pointure parfaite. Utilisez notre tableau de conversion pour vous assurer un confort optimal.
          </p>
        </div>

        <div className="bg-surfaceHighlight/50 backdrop-blur-sm border border-white/5 rounded-2xl overflow-hidden animate-slide-up">
          <div className="overflow-x-auto">
            <table className="w-full text-center">
              <thead>
                <tr className="bg-primary/20 text-white">
                  <th className="py-4 px-6 font-bold">EU</th>
                  <th className="py-4 px-6 font-bold">US (Homme)</th>
                  <th className="py-4 px-6 font-bold">UK</th>
                  <th className="py-4 px-6 font-bold">CM</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5 text-gray-300">
                <tr className="hover:bg-white/5 transition-colors">
                  <td className="py-3 px-6">38</td>
                  <td className="py-3 px-6">5.5</td>
                  <td className="py-3 px-6">5</td>
                  <td className="py-3 px-6">24.0</td>
                </tr>
                <tr className="hover:bg-white/5 transition-colors">
                  <td className="py-3 px-6">39</td>
                  <td className="py-3 px-6">6.5</td>
                  <td className="py-3 px-6">6</td>
                  <td className="py-3 px-6">24.5</td>
                </tr>
                <tr className="hover:bg-white/5 transition-colors">
                  <td className="py-3 px-6">40</td>
                  <td className="py-3 px-6">7</td>
                  <td className="py-3 px-6">6</td>
                  <td className="py-3 px-6">25.0</td>
                </tr>
                <tr className="hover:bg-white/5 transition-colors">
                  <td className="py-3 px-6">41</td>
                  <td className="py-3 px-6">8</td>
                  <td className="py-3 px-6">7</td>
                  <td className="py-3 px-6">26.0</td>
                </tr>
                <tr className="hover:bg-white/5 transition-colors">
                  <td className="py-3 px-6">42</td>
                  <td className="py-3 px-6">8.5</td>
                  <td className="py-3 px-6">7.5</td>
                  <td className="py-3 px-6">26.5</td>
                </tr>
                <tr className="hover:bg-white/5 transition-colors">
                  <td className="py-3 px-6">43</td>
                  <td className="py-3 px-6">9.5</td>
                  <td className="py-3 px-6">8.5</td>
                  <td className="py-3 px-6">27.5</td>
                </tr>
                <tr className="hover:bg-white/5 transition-colors">
                  <td className="py-3 px-6">44</td>
                  <td className="py-3 px-6">10</td>
                  <td className="py-3 px-6">9</td>
                  <td className="py-3 px-6">28.0</td>
                </tr>
                <tr className="hover:bg-white/5 transition-colors">
                  <td className="py-3 px-6">45</td>
                  <td className="py-3 px-6">11</td>
                  <td className="py-3 px-6">10</td>
                  <td className="py-3 px-6">29.0</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-12 p-6 bg-surfaceHighlight rounded-xl border border-white/10 animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <h3 className="text-xl font-bold mb-4 text-white">Comment mesurer ?</h3>
          <ul className="space-y-3 text-gray-400 list-disc ml-5">
            <li>Placez une feuille de papier au sol, contre un mur.</li>
            <li>Posez votre pied sur la feuille, le talon bien collé au mur.</li>
            <li>Marquez l'extrémité de l'orteil le plus long.</li>
            <li>Mesurez la distance entre le bord de la feuille et la marque.</li>
            <li>Référez-vous à la colonne "CM" du tableau ci-dessus.</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default SizeGuide;