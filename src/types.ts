export interface Product {
  id: string;
  name: string;
  description: string;
  category: string;
  stock: number;
  originalPrice: number;
  salePrice: number;
  discount: number;
  colors: string[];
  sizes: string[];
  images: string[];
  isActive?: boolean;
  isFeatured?: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Order {
  id: string;
  customerName: string;
  phone: string;
  city: string;
  address: string;
  quantity: number;
  notes?: string;
  productId: string;
  productName: string;
  selectedWhatsAppNumber: string;
  status: 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled';
  totalPrice: number;
  createdAt: string;
}

export interface Settings {
  storeName: string;
  logo: string;
  whatsappNumber1: string;
  whatsappNumber2: string;
  instagramLink: string;
  tiktokLink: string;
  facebookLink: string;
  contactEmail: string;
  storeAddress: string;
  footerText: string;
}

export interface Category {
  id: string;
  name: string;
}

export interface DashboardStats {
  totalProducts: number;
  totalOrders: number;
  productsInStock: number;
  outOfStock: number;
  newestProductsCount: number;
}
