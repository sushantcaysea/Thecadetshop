import { supabase } from '@/lib/supabase';
import { User, Product, Order, PaymentDetails } from '@/types';
import { AnalyticsService } from './analytics';
import { generateTransactionRef, sleep } from '@/utils/helpers';

// Auth API with Supabase
export const supabaseAuthApi = {
  async login(email: string, password: string): Promise<{ user: User; token: string }> {
    await sleep(500); // Simulate network delay

    // For demo purposes, we'll use simple email/password matching
    // In production, you'd use Supabase Auth
    const isCustomer = email === 'customer@thecadetshop.com' && password === 'Cadet1234';
    const isAdmin = email === 'admin@thecadetshop.com' && password === 'Admin1234';

    if (!isCustomer && !isAdmin) {
      throw new Error('Invalid email or password');
    }

    // Get user from database by email
    const { data: userData, error } = await supabase
      .from('users')
      .select('*')
      .eq('email', email)
      .single();

    if (error) {
      console.error('Database error:', error);
      throw new Error('Failed to connect to database');
    }

    if (!userData) {
      throw new Error('User not found in database');
    }

    const user: User = {
      id: userData.id,
      email: userData.email,
      name: userData.name,
      role: userData.role,
      createdAt: userData.created_at,
    };

    const token = `supabase-token-${user.id}-${Date.now()}`;

    // Initialize analytics session
    await AnalyticsService.initSession(user.id);

    // Store auth data
    localStorage.setItem('auth_token', token);
    localStorage.setItem('auth_user', JSON.stringify(user));
    localStorage.setItem('auth_expires', (Date.now() + 24 * 60 * 60 * 1000).toString());

    return { user, token };
  },

  async logout(): Promise<void> {
    await sleep(200);
    
    // End analytics session
    await AnalyticsService.endSession();
    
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

// Products API with Supabase
export const supabaseProductsApi = {
  async getProducts(): Promise<Product[]> {
    await sleep(300);

    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      throw new Error('Failed to load products from database');
    }

    // Transform database format to app format
    return data.map(product => ({
      id: product.id,
      name: product.name,
      brand: product.brand,
      category: product.category,
      subcategory: product.subcategory,
      price: product.price,
      compareAtPrice: product.compare_at_price,
      description: product.description,
      sizes: product.sizes,
      colors: product.colors,
      material: product.material,
      stockCount: product.stock_count,
      sku: product.sku,
      tags: product.tags,
      rating: product.rating,
      reviewCount: product.review_count,
      imageUrl: product.image_url,
      images: product.images,
      shippingNotes: product.shipping_notes,
      careInstructions: product.care_instructions,
      fitNotes: product.fit_notes,
      featured: product.featured,
      isNew: product.is_new,
      isBestSeller: product.is_best_seller,
      isLimitedStock: product.is_limited_stock,
      isClearance: product.is_clearance,
      createdAt: product.created_at,
    }));
  },

  async getProduct(id: string): Promise<Product | null> {
    await sleep(200);

    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('id', id)
      .single();

    if (error || !data) {
      return null;
    }

    // Track product view
    const authData = supabaseAuthApi.checkAuth();
    if (authData) {
      await AnalyticsService.trackProductView(authData.user.id, id);
    }

    // Transform to app format
    return {
      id: data.id,
      name: data.name,
      brand: data.brand,
      category: data.category,
      subcategory: data.subcategory,
      price: data.price,
      compareAtPrice: data.compare_at_price,
      description: data.description,
      sizes: data.sizes,
      colors: data.colors,
      material: data.material,
      stockCount: data.stock_count,
      sku: data.sku,
      tags: data.tags,
      rating: data.rating,
      reviewCount: data.review_count,
      imageUrl: data.image_url,
      images: data.images,
      shippingNotes: data.shipping_notes,
      careInstructions: data.care_instructions,
      fitNotes: data.fit_notes,
      featured: data.featured,
      isNew: data.is_new,
      isBestSeller: data.is_best_seller,
      isLimitedStock: data.is_limited_stock,
      isClearance: data.is_clearance,
      createdAt: data.created_at,
    };
  },

  async createProduct(productData: Omit<Product, 'id' | 'createdAt'>): Promise<Product> {
    await sleep(500);

    const { data, error } = await supabase
      .from('products')
      .insert({
        name: productData.name,
        description: productData.description,
        price: productData.price,
        compare_at_price: productData.compareAtPrice,
        category: productData.category,
        subcategory: productData.subcategory,
        brand: productData.brand,
        sizes: productData.sizes,
        colors: productData.colors,
        material: productData.material,
        stock_count: productData.stockCount,
        sku: productData.sku,
        tags: productData.tags,
        rating: productData.rating,
        review_count: productData.reviewCount,
        image_url: productData.imageUrl,
        images: productData.images,
        shipping_notes: productData.shippingNotes,
        care_instructions: productData.careInstructions,
        fit_notes: productData.fitNotes,
        featured: productData.featured,
        is_new: productData.isNew,
        is_best_seller: productData.isBestSeller,
        is_limited_stock: productData.isLimitedStock,
        is_clearance: productData.isClearance,
      })
      .select()
      .single();

    if (error || !data) {
      throw new Error('Failed to create product');
    }

    return {
      id: data.id,
      name: data.name,
      brand: data.brand,
      category: data.category,
      subcategory: data.subcategory,
      price: data.price,
      compareAtPrice: data.compare_at_price,
      description: data.description,
      sizes: data.sizes,
      colors: data.colors,
      material: data.material,
      stockCount: data.stock_count,
      sku: data.sku,
      tags: data.tags,
      rating: data.rating,
      reviewCount: data.review_count,
      imageUrl: data.image_url,
      images: data.images,
      shippingNotes: data.shipping_notes,
      careInstructions: data.care_instructions,
      fitNotes: data.fit_notes,
      featured: data.featured,
      isNew: data.is_new,
      isBestSeller: data.is_best_seller,
      isLimitedStock: data.is_limited_stock,
      isClearance: data.is_clearance,
      createdAt: data.created_at,
    };
  },

  async updateProduct(id: string, updates: Partial<Product>): Promise<Product> {
    await sleep(400);

    const { data, error } = await supabase
      .from('products')
      .update({
        name: updates.name,
        description: updates.description,
        price: updates.price,
        compare_at_price: updates.compareAtPrice,
        stock_count: updates.stockCount,
      })
      .eq('id', id)
      .select()
      .single();

    if (error || !data) {
      throw new Error('Failed to update product');
    }

    return {
      id: data.id,
      name: data.name,
      brand: data.brand,
      category: data.category,
      subcategory: data.subcategory,
      price: data.price,
      compareAtPrice: data.compare_at_price,
      description: data.description,
      sizes: data.sizes,
      colors: data.colors,
      material: data.material,
      stockCount: data.stock_count,
      sku: data.sku,
      tags: data.tags,
      rating: data.rating,
      reviewCount: data.review_count,
      imageUrl: data.image_url,
      images: data.images,
      shippingNotes: data.shipping_notes,
      careInstructions: data.care_instructions,
      fitNotes: data.fit_notes,
      featured: data.featured,
      isNew: data.is_new,
      isBestSeller: data.is_best_seller,
      isLimitedStock: data.is_limited_stock,
      isClearance: data.is_clearance,
      createdAt: data.created_at,
    };
  },

  async deleteProduct(id: string): Promise<void> {
    await sleep(300);

    const { error } = await supabase
      .from('products')
      .delete()
      .eq('id', id);

    if (error) {
      throw new Error('Failed to delete product');
    }
  },
};

// Orders API with Supabase
export const supabaseOrdersApi = {
  async getOrders(userId?: string): Promise<Order[]> {
    await sleep(400);

    let query = supabase
      .from('orders')
      .select('*')
      .order('created_at', { ascending: false });

    if (userId) {
      query = query.eq('user_id', userId);
    }

    const { data, error } = await query;

    if (error) {
      throw new Error('Failed to load orders from database');
    }

    return data.map(order => ({
      id: order.id,
      userId: order.user_id,
      items: order.items,
      shippingAddress: order.shipping_address,
      paymentMethod: order.payment_method,
      paymentStatus: order.payment_status,
      deliveryStatus: order.delivery_status,
      transactionRef: order.transaction_ref,
      subtotal: order.subtotal,
      shipping: order.shipping,
      tax: order.tax,
      total: order.total,
      createdAt: order.created_at,
      updatedAt: order.updated_at,
    }));
  },

  async getOrder(id: string): Promise<Order | null> {
    await sleep(200);

    const { data, error } = await supabase
      .from('orders')
      .select('*')
      .eq('id', id)
      .single();

    if (error || !data) {
      return null;
    }

    return {
      id: data.id,
      userId: data.user_id,
      items: data.items,
      shippingAddress: data.shipping_address,
      paymentMethod: data.payment_method,
      paymentStatus: data.payment_status,
      deliveryStatus: data.delivery_status,
      transactionRef: data.transaction_ref,
      subtotal: data.subtotal,
      shipping: data.shipping,
      tax: data.tax,
      total: data.total,
      createdAt: data.created_at,
      updatedAt: data.updated_at,
    };
  },

  async createOrder(orderData: Omit<Order, 'id' | 'createdAt' | 'updatedAt'>): Promise<Order> {
    await sleep(600);

    const sessionId = AnalyticsService.getSessionId();

    const { data, error } = await supabase
      .from('orders')
      .insert({
        user_id: orderData.userId,
        session_id: sessionId,
        items: orderData.items,
        shipping_address: orderData.shippingAddress,
        payment_method: orderData.paymentMethod,
        payment_status: orderData.paymentStatus,
        delivery_status: orderData.deliveryStatus,
        transaction_ref: orderData.transactionRef,
        subtotal: orderData.subtotal,
        shipping: orderData.shipping,
        tax: orderData.tax,
        total: orderData.total,
        order_country: orderData.shippingAddress.country,
        order_city: orderData.shippingAddress.city,
      })
      .select()
      .single();

    if (error || !data) {
      throw new Error('Failed to create order');
    }

    // Track purchase analytics
    await AnalyticsService.trackAction(orderData.userId, 'purchase', '/checkout', undefined);

    return {
      id: data.id,
      userId: data.user_id,
      items: data.items,
      shippingAddress: data.shipping_address,
      paymentMethod: data.payment_method,
      paymentStatus: data.payment_status,
      deliveryStatus: data.delivery_status,
      transactionRef: data.transaction_ref,
      subtotal: data.subtotal,
      shipping: data.shipping,
      tax: data.tax,
      total: data.total,
      createdAt: data.created_at,
      updatedAt: data.updated_at,
    };
  },

  async updateOrderStatus(orderId: string, deliveryStatus: Order['deliveryStatus']): Promise<Order> {
    await sleep(300);

    const { data, error } = await supabase
      .from('orders')
      .update({
        delivery_status: deliveryStatus,
        updated_at: new Date().toISOString(),
      })
      .eq('id', orderId)
      .select()
      .single();

    if (error || !data) {
      throw new Error('Failed to update order status');
    }

    return {
      id: data.id,
      userId: data.user_id,
      items: data.items,
      shippingAddress: data.shipping_address,
      paymentMethod: data.payment_method,
      paymentStatus: data.payment_status,
      deliveryStatus: data.delivery_status,
      transactionRef: data.transaction_ref,
      subtotal: data.subtotal,
      shipping: data.shipping,
      tax: data.tax,
      total: data.total,
      createdAt: data.created_at,
      updatedAt: data.updated_at,
    };
  },
};

// Payment API (same as before, but with analytics)
export const supabasePaymentApi = {
  async simulatePayment(_orderId: string, paymentDetails: PaymentDetails): Promise<{
    success: boolean;
    transactionRef?: string;
    error?: string;
  }> {
    await sleep(1000);
    
    // Simulate payment failure 10% of the time
    if (Math.random() < 0.1) {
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