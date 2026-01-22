import { User, Product, Order, PaymentDetails } from '@/types';
import { DEMO_CREDENTIALS, CATEGORIES } from '@/utils/constants';
import { generateId, generateOrderNumber, generateTransactionRef, sleep } from '@/utils/helpers';
import { mockProducts } from './mockData';

// Simulate network delay
const delay = () => sleep(Math.random() * 1000 + 500);

// Simulate occasional failures
const shouldFail = (failureRate = 0.1) => Math.random() < failureRate;

// Auth API
export const authApi = {
  async login(email: string, password: string): Promise<{ user: User; token: string }> {
    await delay();
    
    if (shouldFail(0.05)) {
      throw new Error('Network error. Please try again.');
    }

    const isCustomer = email === DEMO_CREDENTIALS.customer.email && 
                     password === DEMO_CREDENTIALS.customer.password;
    const isAdmin = email === DEMO_CREDENTIALS.admin.email && 
                   password === DEMO_CREDENTIALS.admin.password;

    if (!isCustomer && !isAdmin) {
      throw new Error('Invalid email or password');
    }

    const user: User = {
      id: isAdmin ? 'admin-1' : 'customer-1',
      email,
      name: isAdmin ? 'Admin User' : 'John Doe',
      role: isAdmin ? 'admin' : 'customer',
      createdAt: new Date().toISOString(),
    };

    const token = `mock-token-${user.id}-${Date.now()}`;

    // Store auth data
    localStorage.setItem('auth_token', token);
    localStorage.setItem('auth_user', JSON.stringify(user));
    localStorage.setItem('auth_expires', (Date.now() + 24 * 60 * 60 * 1000).toString());

    return { user, token };
  },

  async logout(): Promise<void> {
    await delay();
    localStorage.removeItem('auth_token');
    localStorage.removeItem('auth_user');
    localStorage.removeItem('auth_expires');
  },

  checkAuth(): { user: User; token: string } | null {
    const token = localStorage.getItem('auth_token');
    const userStr = localStorage.getItem('auth_user');
    const expiresStr = localStorage.getItem('auth_expires');

    if (!token || !userStr || !expiresStr) {
      return null;
    }

    const expires = parseInt(expiresStr);
    if (Date.now() > expires) {
      localStorage.removeItem('auth_token');
      localStorage.removeItem('auth_user');
      localStorage.removeItem('auth_expires');
      return null;
    }

    try {
      const user = JSON.parse(userStr);
      return { user, token };
    } catch {
      return null;
    }
  },
};

// Products API
export const productsApi = {
  async getProducts(): Promise<Product[]> {
    await delay();
    
    if (shouldFail(0.02)) {
      throw new Error('Failed to load products. Please try again.');
    }

    return mockProducts;
  },

  async getProduct(id: string): Promise<Product | null> {
    await delay();
    
    if (shouldFail(0.02)) {
      throw new Error('Failed to load product. Please try again.');
    }

    return mockProducts.find(p => p.id === id) || null;
  },

  async getCategories() {
    await delay();
    return CATEGORIES;
  },

  async createProduct(productData: Omit<Product, 'id' | 'createdAt'>): Promise<Product> {
    await delay();
    
    if (shouldFail(0.05)) {
      throw new Error('Failed to create product. Please try again.');
    }

    const product: Product = {
      ...productData,
      id: generateId(),
      createdAt: new Date().toISOString(),
    };

    // Store in localStorage for persistence
    const stored = localStorage.getItem('custom_products');
    const customProducts = stored ? JSON.parse(stored) : [];
    customProducts.push(product);
    localStorage.setItem('custom_products', JSON.stringify(customProducts));

    return product;
  },

  async updateProduct(id: string, updates: Partial<Product>): Promise<Product> {
    await delay();
    
    if (shouldFail(0.05)) {
      throw new Error('Failed to update product. Please try again.');
    }

    // Update in custom products if exists
    const stored = localStorage.getItem('custom_products');
    const customProducts = stored ? JSON.parse(stored) : [];
    const index = customProducts.findIndex((p: Product) => p.id === id);
    
    if (index !== -1) {
      customProducts[index] = { ...customProducts[index], ...updates };
      localStorage.setItem('custom_products', JSON.stringify(customProducts));
      return customProducts[index];
    }

    // For mock products, just return updated version (won't persist)
    const product = mockProducts.find(p => p.id === id);
    if (!product) {
      throw new Error('Product not found');
    }

    return { ...product, ...updates };
  },

  async deleteProduct(id: string): Promise<void> {
    await delay();
    
    if (shouldFail(0.05)) {
      throw new Error('Failed to delete product. Please try again.');
    }

    // Remove from custom products
    const stored = localStorage.getItem('custom_products');
    const customProducts = stored ? JSON.parse(stored) : [];
    const filtered = customProducts.filter((p: Product) => p.id !== id);
    localStorage.setItem('custom_products', JSON.stringify(filtered));
  },
};

// Orders API
export const ordersApi = {
  async getOrders(userId?: string): Promise<Order[]> {
    await delay();
    
    if (shouldFail(0.02)) {
      throw new Error('Failed to load orders. Please try again.');
    }

    const stored = localStorage.getItem('orders');
    const orders: Order[] = stored ? JSON.parse(stored) : [];
    
    if (userId) {
      return orders.filter(order => order.userId === userId);
    }
    
    return orders;
  },

  async getOrder(id: string): Promise<Order | null> {
    await delay();
    
    const stored = localStorage.getItem('orders');
    const orders: Order[] = stored ? JSON.parse(stored) : [];
    
    return orders.find(order => order.id === id) || null;
  },

  async createOrder(orderData: Omit<Order, 'id' | 'createdAt' | 'updatedAt'>): Promise<Order> {
    await delay();
    
    if (shouldFail(0.05)) {
      throw new Error('Failed to create order. Please try again.');
    }

    const order: Order = {
      ...orderData,
      id: generateOrderNumber(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const stored = localStorage.getItem('orders');
    const orders: Order[] = stored ? JSON.parse(stored) : [];
    orders.push(order);
    localStorage.setItem('orders', JSON.stringify(orders));

    return order;
  },

  async updateOrderStatus(orderId: string, deliveryStatus: Order['deliveryStatus']): Promise<Order> {
    await delay();
    
    if (shouldFail(0.05)) {
      throw new Error('Failed to update order status. Please try again.');
    }

    const stored = localStorage.getItem('orders');
    const orders: Order[] = stored ? JSON.parse(stored) : [];
    const index = orders.findIndex(order => order.id === orderId);
    
    if (index === -1) {
      throw new Error('Order not found');
    }

    orders[index] = {
      ...orders[index],
      deliveryStatus,
      updatedAt: new Date().toISOString(),
    };

    localStorage.setItem('orders', JSON.stringify(orders));
    return orders[index];
  },
};

// Payment API
export const paymentApi = {
  async simulatePayment(_orderId: string, paymentDetails: PaymentDetails): Promise<{
    success: boolean;
    transactionRef?: string;
    error?: string;
  }> {
    await delay();
    
    // Simulate payment failure 10% of the time
    if (shouldFail(0.1)) {
      return {
        success: false,
        error: 'Payment failed. Please check your payment details and try again.',
      };
    }

    // COD always succeeds but with different status
    if (paymentDetails.method.type === 'cod') {
      return {
        success: true,
        transactionRef: `COD-${generateTransactionRef()}`,
      };
    }

    return {
      success: true,
      transactionRef: generateTransactionRef(),
    };
  },
};