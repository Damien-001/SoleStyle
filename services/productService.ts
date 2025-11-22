import { Product, Category } from '../types';

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Velocity Runner X",
    price: 98500,
    category: Category.SPORT,
    image: "https://picsum.photos/seed/shoe1/800/800",
    images: [
      "https://picsum.photos/seed/shoe1/800/800",
      "https://picsum.photos/seed/shoe1-side/800/800",
      "https://picsum.photos/seed/shoe1-detail/800/800",
      "https://picsum.photos/seed/shoe1-wear/800/800"
    ],
    description: "Chaussure de running haute performance pour la vitesse.",
    longDescription: "Vivez l'expérience ultime de vitesse et de confort avec la Velocity Runner X. Dotée de notre technologie exclusive AeroFoam, cette chaussure offre un retour d'énergie exceptionnel à chaque foulée. La tige en maille respirante garde vos pieds au frais pendant les entraînements intenses.",
    isNew: true,
    isTrending: true
  },
  {
    id: 2,
    name: "Urban Legend Low",
    price: 78500,
    category: Category.CASUAL,
    image: "https://picsum.photos/seed/shoe2/800/800",
    images: [
      "https://picsum.photos/seed/shoe2/800/800",
      "https://picsum.photos/seed/shoe2-side/800/800",
      "https://picsum.photos/seed/shoe2-detail/800/800",
      "https://picsum.photos/seed/shoe2-wear/800/800"
    ],
    description: "Le style streetwear classique rencontre le confort moderne.",
    longDescription: "L'Urban Legend Low est le compagnon idéal pour vos aventures quotidiennes. Fabriquée en toile et daim de qualité supérieure, elle offre un look intemporel qui s'accorde avec toutes les tenues. La semelle intérieure rembourrée assure un confort tout au long de la journée.",
    isPremium: true
  },
  {
    id: 3,
    name: "Executive Oxford",
    price: 163000,
    category: Category.FORMAL,
    image: "https://picsum.photos/seed/shoe3/800/800",
    images: [
      "https://picsum.photos/seed/shoe3/800/800",
      "https://picsum.photos/seed/shoe3-side/800/800",
      "https://picsum.photos/seed/shoe3-detail/800/800",
      "https://picsum.photos/seed/shoe3-wear/800/800"
    ],
    description: "Richelieu en cuir fait main pour le professionnel moderne.",
    longDescription: "Rehaussez votre tenue formelle avec l'Executive Oxford. Méticuleusement cousue main à partir de cuir italien pleine fleur, cette chaussure respire le raffinement. La semelle renforcée offre stabilité et longévité.",
    isPremium: true
  },
  {
    id: 4,
    name: "Court Master Pro",
    price: 85000,
    category: Category.SPORT,
    image: "https://picsum.photos/seed/shoe4/800/800",
    images: [
      "https://picsum.photos/seed/shoe4/800/800",
      "https://picsum.photos/seed/shoe4-side/800/800",
      "https://picsum.photos/seed/shoe4-detail/800/800",
      "https://picsum.photos/seed/shoe4-wear/800/800"
    ],
    description: "Domination sur le terrain avec une adhérence supérieure.",
    longDescription: "Conçue pour l'agilité, la Court Master Pro dispose d'un motif de traction en chevrons pour une adhérence supérieure sur toutes les surfaces. Le système de maintien de la cheville protège contre les torsions lors des changements de direction rapides.",
  },
  {
    id: 5,
    name: "Weekend Loafer",
    price: 59000,
    category: Category.CASUAL,
    image: "https://picsum.photos/seed/shoe5/800/800",
    images: [
      "https://picsum.photos/seed/shoe5/800/800",
      "https://picsum.photos/seed/shoe5-side/800/800",
      "https://picsum.photos/seed/shoe5-detail/800/800",
      "https://picsum.photos/seed/shoe5-wear/800/800"
    ],
    description: "Confort à enfiler pour les journées détente.",
    longDescription: "Adoptez le style décontracté avec le Mocassin Week-end. L'extérieur en daim doux et l'intérieur en mousse à mémoire de forme donnent l'impression de marcher sur des nuages. Parfait pour un brunch, la conduite ou une promenade décontractée.",
    isTrending: true
  },
  {
    id: 6,
    name: "Midnight Derby",
    price: 124000,
    category: Category.FORMAL,
    image: "https://picsum.photos/seed/shoe6/800/800",
    images: [
      "https://picsum.photos/seed/shoe6/800/800",
      "https://picsum.photos/seed/shoe6-side/800/800",
      "https://picsum.photos/seed/shoe6-detail/800/800",
      "https://picsum.photos/seed/shoe6-wear/800/800"
    ],
    description: "Derby élégant en cuir noir pour les soirées.",
    longDescription: "Le Midnight Derby est l'incarnation de l'élégance. Sa finition brillante et sa silhouette épurée en font le choix idéal pour les galas, les mariages et les dîners haut de gamme.",
  },
  {
    id: 7,
    name: "Trail Blazer GTX",
    price: 111500,
    category: Category.SPORT,
    image: "https://picsum.photos/seed/shoe7/800/800",
    images: [
      "https://picsum.photos/seed/shoe7/800/800",
      "https://picsum.photos/seed/shoe7-side/800/800",
      "https://picsum.photos/seed/shoe7-detail/800/800",
      "https://picsum.photos/seed/shoe7-wear/800/800"
    ],
    description: "Chaussure tout-terrain robuste pour l'exploration.",
    longDescription: "Partez à la conquête de tous les sentiers avec la Trail Blazer GTX. Imperméable, durable et équipée d'une plaque de protection, cette chaussure est conçue pour résister aux éléments tout en gardant vos pieds au sec et protégés.",
    isNew: true
  },
  {
    id: 8,
    name: "Retro High 85",
    price: 130500,
    category: Category.CASUAL,
    image: "https://picsum.photos/seed/shoe8/800/800",
    images: [
      "https://picsum.photos/seed/shoe8/800/800",
      "https://picsum.photos/seed/shoe8-side/800/800",
      "https://picsum.photos/seed/shoe8-detail/800/800",
      "https://picsum.photos/seed/shoe8-wear/800/800"
    ],
    description: "Basket montante d'inspiration vintage.",
    longDescription: "Clin d'œil à l'âge d'or des baskets de basket-ball, la Retro High 85 combine une esthétique vintage avec des matériaux modernes. Le col rembourré et la semelle à coussin d'air offrent un confort supérieur.",
    isTrending: true
  },
  {
    id: 9,
    name: "Monk Strap Elite",
    price: 141000,
    category: Category.FORMAL,
    image: "https://picsum.photos/seed/shoe9/800/800",
    images: [
      "https://picsum.photos/seed/shoe9/800/800",
      "https://picsum.photos/seed/shoe9-side/800/800",
      "https://picsum.photos/seed/shoe9-detail/800/800",
      "https://picsum.photos/seed/shoe9-wear/800/800"
    ],
    description: "Double boucle pour un look pointu.",
    longDescription: "Faites sensation avec la Monk Strap Elite. Le design à double boucle ajoute une touche de style aux tenues formelles traditionnelles. Fabriquée en cuir de veau poli pour une brillance distincte.",
    isPremium: true
  }
];

export const getProducts = (): Product[] => PRODUCTS;

export const getProductById = (id: number): Product | undefined => {
  return PRODUCTS.find(p => p.id === id);
};

export const getProductsByCategory = (category: Category): Product[] => {
  return PRODUCTS.filter(p => p.category === category);
};

export const getFeaturedProducts = (): Product[] => {
  return PRODUCTS.filter(p => p.isNew || p.isTrending).slice(0, 3);
};

export const getSimilarProducts = (product: Product): Product[] => {
  return PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 3);
};