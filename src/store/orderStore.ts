import { create } from 'zustand';
import { OrderState, Order } from '@/types';
import { supabaseOrdersApi } from '@/services/supabase-api';
import { useAuthStore } from './authStore';
import toast from 'react-hot-toast';

export const useOrderStore = create<OrderState>((set, get) => ({
  orders: [],
  loading: false,
  error: null,

  fetchOrders: async () => {
    set({ loading: true, error: null });
    try {
      const { user } = useAuthStore.getState();
      const orders = await supabaseOrdersApi.getOrders(user?.role === 'admin' ? undefined : user?.id);
      set({ orders, loading: false });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to load orders';
      set({ error: message, loading: false });
      toast.error(message);
    }
  },

  createOrder: async (orderData) => {
    try {
      const order = await supabaseOrdersApi.createOrder(orderData);
      const { orders } = get();
      set({ orders: [order, ...orders] });
      toast.success('Order created successfully');
      return order;
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to create order';
      toast.error(message);
      throw error;
    }
  },

  updateOrderStatus: async (orderId: string, status: Order['deliveryStatus']) => {
    try {
      const updatedOrder = await supabaseOrdersApi.updateOrderStatus(orderId, status);
      const { orders } = get();
      const updatedOrders = orders.map(order => 
        order.id === orderId ? updatedOrder : order
      );
      set({ orders: updatedOrders });
      toast.success('Order status updated');
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to update order status';
      toast.error(message);
      throw error;
    }
  },

  getOrder: (id: string) => {
    const { orders } = get();
    return orders.find(order => order.id === id);
  },
}));