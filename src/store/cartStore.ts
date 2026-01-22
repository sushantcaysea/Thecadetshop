import { create } from 'zustand';
import { CartState, CartItem } from '@/types';
import { calculateCartTotal, calculateCartItemCount } from '@/utils/helpers';
import { useProductStore } from './productStore';
import { useAuthStore } from './authStore';
import { AnalyticsService } from '@/services/analytics';
import toast from 'react-hot-toast';

const CART_STORAGE_KEY = 'cadet_supply_cart';

const loadCartFromStorage = () => {
  try {
    const stored = localStorage.getItem(CART_STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error('Error loading cart from storage:', error);
  }
  return { items: [], updatedAt: new Date().toISOString() };
};

const saveCartToStorage = (cart: any) => {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  } catch (error) {
    console.error('Error saving cart to storage:', error);
  }
};

export const useCartStore = create<CartState>((set, get) => ({
  cart: loadCartFromStorage(),

  addItem: (productId: string, quantity: number, size?: string, color?: string) => {
    const { cart } = get();
    const existingItemIndex = cart.items.findIndex(item => 
      item.productId === productId && 
      item.size === size && 
      item.color === color
    );

    let newItems;
    if (existingItemIndex >= 0) {
      // Update existing item
      newItems = [...cart.items];
      newItems[existingItemIndex] = {
        ...newItems[existingItemIndex],
        quantity: newItems[existingItemIndex].quantity + quantity,
      };
    } else {
      // Add new item
      const newItem: CartItem = {
        productId,
        quantity,
        size,
        color,
        addedAt: new Date().toISOString(),
      };
      newItems = [...cart.items, newItem];
    }

    const updatedCart = {
      items: newItems,
      updatedAt: new Date().toISOString(),
    };

    set({ cart: updatedCart });
    saveCartToStorage(updatedCart);
    toast.success('Item added to cart');

    // Track analytics
    const { user } = useAuthStore.getState();
    if (user) {
      AnalyticsService.trackAction(user.id, 'add_to_cart', window.location.pathname, productId);
    }
  },

  updateItem: (productId: string, quantity: number, size?: string, color?: string) => {
    const { cart } = get();
    const itemIndex = cart.items.findIndex(item => 
      item.productId === productId && 
      item.size === size && 
      item.color === color
    );

    if (itemIndex >= 0) {
      const newItems = [...cart.items];
      if (quantity <= 0) {
        newItems.splice(itemIndex, 1);
        toast.success('Item removed from cart');
      } else {
        newItems[itemIndex] = { ...newItems[itemIndex], quantity };
        toast.success('Cart updated');
      }

      const updatedCart = {
        items: newItems,
        updatedAt: new Date().toISOString(),
      };

      set({ cart: updatedCart });
      saveCartToStorage(updatedCart);
    }
  },

  removeItem: (productId: string, size?: string, color?: string) => {
    const { cart } = get();
    const newItems = cart.items.filter(item => 
      !(item.productId === productId && 
        item.size === size && 
        item.color === color)
    );

    const updatedCart = {
      items: newItems,
      updatedAt: new Date().toISOString(),
    };

    set({ cart: updatedCart });
    saveCartToStorage(updatedCart);
    toast.success('Item removed from cart');
  },

  clearCart: () => {
    const updatedCart = {
      items: [],
      updatedAt: new Date().toISOString(),
    };

    set({ cart: updatedCart });
    saveCartToStorage(updatedCart);
    toast.success('Cart cleared');
  },

  getCartTotal: () => {
    const { cart } = get();
    const { products } = useProductStore.getState();
    return calculateCartTotal(cart.items, products);
  },

  getCartItemCount: () => {
    const { cart } = get();
    return calculateCartItemCount(cart.items);
  },
}));