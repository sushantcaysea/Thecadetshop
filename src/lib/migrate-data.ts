import { supabase } from './supabase';
import { mockProducts } from '@/services/mockData';

// Migrate products from mock data to Supabase
export const migrateProducts = async () => {
  try {
    console.log('🚀 Starting product migration...');

    // Transform mock products to match database schema
    const productsToInsert = mockProducts.map(product => ({
      id: product.id,
      name: product.name,
      description: product.description,
      price: product.price,
      compare_at_price: product.compareAtPrice,
      category: product.category,
      subcategory: product.subcategory,
      brand: product.brand,
      sizes: product.sizes,
      colors: product.colors,
      material: product.material,
      stock_count: product.stockCount,
      sku: product.sku,
      tags: product.tags,
      rating: product.rating,
      review_count: product.reviewCount,
      image_url: product.imageUrl,
      images: product.images,
      shipping_notes: product.shippingNotes,
      care_instructions: product.careInstructions,
      fit_notes: product.fitNotes,
      featured: product.featured,
      is_new: product.isNew,
      is_best_seller: product.isBestSeller,
      is_limited_stock: product.isLimitedStock,
      is_clearance: product.isClearance,
      view_count: 0,
      purchase_count: 0,
      created_at: product.createdAt,
    }));

    // Insert products in batches
    const batchSize = 10;
    for (let i = 0; i < productsToInsert.length; i += batchSize) {
      const batch = productsToInsert.slice(i, i + batchSize);
      
      const { error } = await supabase
        .from('products')
        .upsert(batch, { onConflict: 'id' });

      if (error) {
        console.error(`Failed to insert batch ${i / batchSize + 1}:`, error);
      } else {
        console.log(`✅ Inserted batch ${i / batchSize + 1} (${batch.length} products)`);
      }
    }

    console.log('🎉 Product migration completed!');
    return true;
  } catch (error) {
    console.error('❌ Product migration failed:', error);
    return false;
  }
};

// Create demo users
export const createDemoUsers = async () => {
  try {
    console.log('👥 Creating demo users...');

    const demoUsers = [
      {
        id: 'customer-demo-id',
        email: 'customer@thecadetshop.com',
        name: 'John Doe',
        role: 'customer' as const,
        status: 'active' as const,
      },
      {
        id: 'admin-demo-id',
        email: 'admin@thecadetshop.com',
        name: 'Admin User',
        role: 'admin' as const,
        status: 'active' as const,
      },
    ];

    const { error } = await supabase
      .from('users')
      .upsert(demoUsers, { onConflict: 'email' });

    if (error) {
      console.error('Failed to create demo users:', error);
      return false;
    }

    console.log('✅ Demo users created!');
    return true;
  } catch (error) {
    console.error('❌ Demo user creation failed:', error);
    return false;
  }
};

// Migrate existing orders from localStorage
export const migrateOrders = async () => {
  try {
    console.log('📦 Migrating orders...');

    const storedOrders = localStorage.getItem('orders');
    if (!storedOrders) {
      console.log('No orders to migrate');
      return true;
    }

    const orders = JSON.parse(storedOrders);
    
    const ordersToInsert = orders.map((order: any) => ({
      id: order.id,
      user_id: 'customer-demo-id', // Default to demo customer
      session_id: null,
      items: order.items,
      shipping_address: order.shippingAddress,
      payment_method: order.paymentMethod,
      payment_status: order.paymentStatus,
      delivery_status: order.deliveryStatus,
      transaction_ref: order.transactionRef,
      subtotal: order.subtotal,
      shipping: order.shipping,
      tax: order.tax,
      total: order.total,
      order_country: order.shippingAddress?.country || null,
      order_city: order.shippingAddress?.city || null,
      created_at: order.createdAt,
      updated_at: order.updatedAt,
    }));

    const { error } = await supabase
      .from('orders')
      .upsert(ordersToInsert, { onConflict: 'id' });

    if (error) {
      console.error('Failed to migrate orders:', error);
      return false;
    }

    console.log(`✅ Migrated ${ordersToInsert.length} orders!`);
    return true;
  } catch (error) {
    console.error('❌ Order migration failed:', error);
    return false;
  }
};

// Run all migrations
export const runMigrations = async () => {
  console.log('🚀 Starting database migration...');
  
  const results = await Promise.all([
    createDemoUsers(),
    migrateProducts(),
    migrateOrders(),
  ]);

  const success = results.every(result => result);
  
  if (success) {
    console.log('🎉 All migrations completed successfully!');
  } else {
    console.log('⚠️ Some migrations failed. Check the logs above.');
  }

  return success;
};