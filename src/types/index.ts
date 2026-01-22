export interface User {
  id: string;
  email: string;
  name: string;
  role: 'customer' | 'admin';
  createdAt: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  subcategory: string;
  price: number;
  compareAtPrice?: number;
  description: string;
  sizes: string[];
  colors: string[];
  material: string;
  stockCount: number;
  sku: string;
  tags: string[];
  rating: number;
  reviewCount: number;
  imageUrl: string;
  images: string[];
  shippingNotes: string;
  careInstructions: string;
  fitNotes?: string;
  featured: boolean;
  isNew: boolean;
  isBestSeller: boolean;
  isLimitedStock: boolean;
  isClearance: boolean;
  createdAt: string;
}

export interface CartItem {
  productId: string;
  quantity: number;
  size?: string;
  color?: string;
  addedAt: string;
}

export interface Cart {
  items: CartItem[];
  updatedAt: string;
}

export interface ShippingAddress {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

export interface PaymentMethod {
  id: string;
  name: string;
  type: 'esewa' | 'khalti' | 'card' | 'cod';
  icon: string;
  description: string;
}

export interface PaymentDetails {
  method: PaymentMethod;
  walletId?: string;
  cardDetails?: {
    name: string;
    number: string;
    expiry: string;
    cvv: string;
  };
}

export interface Order {
  id: string;
  userId: string;
  items: (CartItem & { product: Product })[];
  shippingAddress: ShippingAddress;
  paymentMethod: string;
  paymentStatus: 'paid' | 'failed' | 'cod_pending';
  deliveryStatus: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  transactionRef?: string;
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
  createdAt: string;
  updatedAt: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  imageUrl: string;
  subcategories: string[];
}

export interface FilterOptions {
  categories: string[];
  priceRange: [number, number];
  sizes: string[];
  availability: 'all' | 'in_stock' | 'out_of_stock';
  rating: number;
}

export interface SortOption {
  value: string;
  label: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  checkAuth: () => void;
}

export interface ProductState {
  products: Product[];
  categories: Category[];
  loading: boolean;
  error: string | null;
  fetchProducts: () => Promise<void>;
  fetchCategories: () => Promise<void>;
  getProduct: (id: string) => Product | undefined;
  getProductsByCategory: (category: string) => Product[];
  searchProducts: (query: string) => Product[];
  filterProducts: (filters: Partial<FilterOptions>) => Product[];
}

export interface CartState {
  cart: Cart;
  addItem: (productId: string, quantity: number, size?: string, color?: string) => void;
  updateItem: (productId: string, quantity: number, size?: string, color?: string) => void;
  removeItem: (productId: string, size?: string, color?: string) => void;
  clearCart: () => void;
  getCartTotal: () => number;
  getCartItemCount: () => number;
}

export interface OrderState {
  orders: Order[];
  loading: boolean;
  error: string | null;
  fetchOrders: () => Promise<void>;
  createOrder: (orderData: Omit<Order, 'id' | 'createdAt' | 'updatedAt'>) => Promise<Order>;
  updateOrderStatus: (orderId: string, status: Order['deliveryStatus']) => Promise<void>;
  getOrder: (id: string) => Order | undefined;
}