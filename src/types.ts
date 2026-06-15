export interface Farmer {
  id: string;
  name: string;
  farmName: string;
  avatarUrl: string;
  badges: string[];
  bio: string;
  location: string;
  rating: number;
  joined: string;
  totalSales: number;
  isVerified: boolean;
  speciality: string;
  isBlocked?: boolean;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  unit: string;
  category: string;
  imageUrl: string;
  farmerId: string;
  tags: string[];
  inStock: boolean;
  isOrganic?: boolean;
  isNearby?: boolean;
  isNew?: boolean;
  rating: number;
  description: string;
}

export interface Category {
  id: string;
  name: string;
  imageUrl: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}
