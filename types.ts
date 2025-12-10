
export type Language = 'en' | 'fr' | 'ar' | 'tm';

export interface Product {
  id: number;
  name: string;
  nameFr: string;
  nameAr?: string;
  nameTm?: string;
  description: string;
  descriptionFr: string;
  descriptionAr?: string;
  descriptionTm?: string;
  longDescription?: string;
  longDescriptionFr?: string;
  longDescriptionAr?: string;
  longDescriptionTm?: string;
  price: string;
  category: string;
  categoryFr: string; // Used for filtering match
  categoryAr?: string;
  categoryTm?: string;
  image: string;
  ingredients?: string[];
  ingredientsFr?: string[];
  ingredientsAr?: string[];
  ingredientsTm?: string[];
  allergens?: string[];
  allergensFr?: string[];
  allergensAr?: string[];
  allergensTm?: string[];
  calories?: string;
  pairing?: string;
  pairingFr?: string;
  pairingAr?: string;
  pairingTm?: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export interface NavLink {
  name: string;
  href: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CartContextType {
  items: CartItem[];
  isOpen: boolean;
  addToCart: (product: Product) => void;
  removeFromCart: (id: number) => void;
  updateQuantity: (id: number, delta: number) => void;
  toggleCart: () => void;
  cartTotal: number;
  cartCount: number;
}

// Added 'game' to PageType
export type PageType = 'home' | 'about' | 'menu' | 'gallery' | 'contact' | 'product-details' | 'game';
