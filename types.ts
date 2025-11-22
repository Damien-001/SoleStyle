export enum Category {
  SPORT = 'Sport',
  CASUAL = 'Casual',
  FORMAL = 'Habillé'
}

export interface Product {
  id: number;
  name: string;
  price: number;
  category: Category;
  image: string;
  images?: string[];
  description: string;
  longDescription: string;
  isNew?: boolean;
  isPremium?: boolean;
  isTrending?: boolean;
}

export interface CartItem extends Product {
  size: number;
  quantity: number;
  uniqueId: string; // Composite key of id + size
}

export interface ToastMessage {
  id: string;
  message: string;
  type: 'success' | 'info';
}