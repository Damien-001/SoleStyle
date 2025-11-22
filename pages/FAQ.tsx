import React from 'react';

const FAQ: React.FC = () => {
  const faqs = [
    {
      question: "Quels sont les délais de livraison ?",
      answer: "Nos délais de livraison standard sont de 3 à 5 jours ouvrables. Pour la livraison express, comptez 1 à 2 jours ouvrables."
    },
    {
      question: "Comment puis-je suivre ma commande ?",
      answer: "Une fois votre commande expédiée, vous recevrez un email de confirmation contenant un numéro de suivi et un lien pour suivre votre colis en temps réel."
    },
    {
      question: "Quelle est la politique de retour ?",
      answer: "Vous disposez de 30 jours après réception pour nous retourner vos articles s'ils ne vous conviennent pas. Les articles doivent être non portés et dans leur emballage d'origine."
    },
    {
      question: "Les paiements sont-ils sécurisés ?",
      answer: "Absolument. Nous utilisons le cryptage SSL pour toutes les transactions et ne stockons jamais vos informations bancaires complètes."
    },
    {
      question: "Livrez-vous à l'international ?",
      answer: "Oui, nous livrons dans la plupart des pays européens et en Amérique du Nord. Des frais de douane peuvent s'appliquer selon la destination."
    }
  ];

  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-4xl font-display font-bold mb-4">Questions Fréquentes</h1>
          <p className="text-gray-400">
            Trouvez les réponses à vos questions les plus courantes concernant SoleStyle.
          </p>
        </div>

        <div className="space-y-4 animate-slide-up">
          {faqs.map((faq, index) => (
            <div 
              key={index}
              className="bg-surfaceHighlight/50 backdrop-blur-sm border border-white/5 rounded-xl p-6 hover:border-primary/30 transition-colors"
            >
              <h3 className="text-lg font-bold text-white mb-2">{faq.question}</h3>
              <p className="text-gray-400 leading-relaxed">{faq.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FAQ;