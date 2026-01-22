import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Database Types
export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string;
          email: string;
          name: string;
          role: 'customer' | 'admin';
          created_at: string;
          last_login: string | null;
          total_orders: number;
          total_spent: number;
          status: 'active' | 'inactive';
        };
        Insert: {
          id?: string;
          email: string;
          name: string;
          role?: 'customer' | 'admin';
          created_at?: string;
          last_login?: string | null;
          total_orders?: number;
          total_spent?: number;
          status?: 'active' | 'inactive';
        };
        Update: {
          id?: string;
          email?: string;
          name?: string;
          role?: 'customer' | 'admin';
          last_login?: string | null;
          total_orders?: number;
          total_spent?: number;
          status?: 'active' | 'inactive';
        };
      };
      user_sessions: {
        Row: {
          id: string;
          user_id: string;
          session_id: string;
          ip_address: string | null;
          country: string | null;
          city: string | null;
          device_type: string | null;
          browser: string | null;
          os: string | null;
          login_time: string;
          logout_time: string | null;
          session_duration: number | null;
        };
        Insert: {
          id?: string;
          user_id: string;
          session_id: string;
          ip_address?: string | null;
          country?: string | null;
          city?: string | null;
          device_type?: string | null;
          browser?: string | null;
          os?: string | null;
          login_time?: string;
          logout_time?: string | null;
          session_duration?: number | null;
        };
        Update: {
          logout_time?: string | null;
          session_duration?: number | null;
        };
      };
      user_activities: {
        Row: {
          id: string;
          user_id: string;
          session_id: string;
          page_visited: string;
          time_spent: number | null;
          action_type: 'view' | 'click' | 'purchase' | 'add_to_cart';
          product_id: string | null;
          timestamp: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          session_id: string;
          page_visited: string;
          time_spent?: number | null;
          action_type: 'view' | 'click' | 'purchase' | 'add_to_cart';
          product_id?: string | null;
          timestamp?: string;
        };
      };
      products: {
        Row: {
          id: string;
          name: string;
          description: string;
          price: number;
          compare_at_price: number | null;
          category: string;
          subcategory: string;
          brand: string;
          sizes: string[];
          colors: string[];
          material: string;
          stock_count: number;
          sku: string;
          tags: string[];
          rating: number;
          review_count: number;
          image_url: string;
          images: string[];
          shipping_notes: string;
          care_instructions: string;
          fit_notes: string | null;
          featured: boolean;
          is_new: boolean;
          is_best_seller: boolean;
          is_limited_stock: boolean;
          is_clearance: boolean;
          view_count: number;
          purchase_count: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          description: string;
          price: number;
          compare_at_price?: number | null;
          category: string;
          subcategory: string;
          brand: string;
          sizes: string[];
          colors: string[];
          material: string;
          stock_count: number;
          sku: string;
          tags: string[];
          rating?: number;
          review_count?: number;
          image_url: string;
          images: string[];
          shipping_notes: string;
          care_instructions: string;
          fit_notes?: string | null;
          featured?: boolean;
          is_new?: boolean;
          is_best_seller?: boolean;
          is_limited_stock?: boolean;
          is_clearance?: boolean;
          view_count?: number;
          purchase_count?: number;
          created_at?: string;
        };
        Update: {
          name?: string;
          description?: string;
          price?: number;
          compare_at_price?: number | null;
          stock_count?: number;
          view_count?: number;
          purchase_count?: number;
        };
      };
      orders: {
        Row: {
          id: string;
          user_id: string;
          session_id: string | null;
          items: any;
          shipping_address: any;
          payment_method: string;
          payment_status: 'paid' | 'failed' | 'cod_pending';
          delivery_status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
          transaction_ref: string | null;
          subtotal: number;
          shipping: number;
          tax: number;
          total: number;
          order_country: string | null;
          order_city: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          session_id?: string | null;
          items: any;
          shipping_address: any;
          payment_method: string;
          payment_status?: 'paid' | 'failed' | 'cod_pending';
          delivery_status?: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
          transaction_ref?: string | null;
          subtotal: number;
          shipping: number;
          tax: number;
          total: number;
          order_country?: string | null;
          order_city?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          payment_status?: 'paid' | 'failed' | 'cod_pending';
          delivery_status?: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
          transaction_ref?: string | null;
          updated_at?: string;
        };
      };
    };
  };
}