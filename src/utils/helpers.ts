import { Product, CartItem } from '@/types';

export const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(price);
};

export const formatDate = (date: string): string => {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date(date));
};

export const formatDateTime = (date: string): string => {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(date));
};

export const generateId = (): string => {
  return Math.random().toString(36).substr(2, 9);
};

export const generateOrderNumber = (): string => {
  const timestamp = Date.now().toString().slice(-6);
  const random = Math.random().toString(36).substr(2, 4).toUpperCase();
  return `CSD-${timestamp}-${random}`;
};

export const generateTransactionRef = (): string => {
  const year = new Date().getFullYear();
  const random = Math.random().toString(36).substr(2, 8).toUpperCase();
  return `TXN-${year}-${random}`;
};

export const calculateDiscount = (price: number, compareAtPrice?: number): number => {
  if (!compareAtPrice || compareAtPrice <= price) return 0;
  return Math.round(((compareAtPrice - price) / compareAtPrice) * 100);
};

export const getDiscountedPrice = (product: Product): number => {
  return product.compareAtPrice && product.compareAtPrice > product.price
    ? product.price
    : product.price;
};

export const isProductOnSale = (product: Product): boolean => {
  return !!(product.compareAtPrice && product.compareAtPrice > product.price);
};

export const getProductBadges = (product: Product): string[] => {
  const badges: string[] = [];
  
  if (product.isNew) badges.push('New');
  if (product.isBestSeller) badges.push('Best Seller');
  if (product.isClearance) badges.push('Clearance');
  if (product.isLimitedStock) badges.push('Limited Stock');
  if (isProductOnSale(product)) badges.push('Sale');
  
  return badges;
};

export const getStockStatus = (stockCount: number): {
  status: 'in_stock' | 'low_stock' | 'out_of_stock';
  message: string;
  color: string;
} => {
  if (stockCount === 0) {
    return {
      status: 'out_of_stock',
      message: 'Out of Stock',
      color: 'text-red-600',
    };
  } else if (stockCount <= 5) {
    return {
      status: 'low_stock',
      message: `Only ${stockCount} left`,
      color: 'text-orange-600',
    };
  } else {
    return {
      status: 'in_stock',
      message: 'In Stock',
      color: 'text-green-600',
    };
  }
};

export const getCartItemKey = (productId: string, size?: string, color?: string): string => {
  return `${productId}-${size || 'no-size'}-${color || 'no-color'}`;
};

export const calculateCartTotal = (items: CartItem[], products: Product[]): number => {
  return items.reduce((total, item) => {
    const product = products.find(p => p.id === item.productId);
    if (!product) return total;
    return total + (getDiscountedPrice(product) * item.quantity);
  }, 0);
};

export const calculateCartItemCount = (items: CartItem[]): number => {
  return items.reduce((count, item) => count + item.quantity, 0);
};

export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let timeout: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
};

export const slugify = (text: string): string => {
  return text
    .toLowerCase()
    .replace(/[^\w ]+/g, '')
    .replace(/ +/g, '-');
};

export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return text.substr(0, maxLength) + '...';
};

export const getImagePlaceholder = (width: number, height: number, text?: string): string => {
  const displayText = text || `${width}x${height}`;
  return `https://via.placeholder.com/${width}x${height}/6B7C32/FFFFFF?text=${encodeURIComponent(displayText)}`;
};

export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePhone = (phone: string): boolean => {
  const phoneRegex = /^\+?[\d\s\-\(\)]{10,}$/;
  return phoneRegex.test(phone);
};

export const validateZipCode = (zipCode: string): boolean => {
  const zipRegex = /^\d{5}(-\d{4})?$/;
  return zipRegex.test(zipCode);
};

export const sleep = (ms: number): Promise<void> => {
  return new Promise(resolve => setTimeout(resolve, ms));
};