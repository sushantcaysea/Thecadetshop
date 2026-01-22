import { create } from 'zustand';
import { ProductState, FilterOptions } from '@/types';
import { productsApi } from '@/services/api';
import toast from 'react-hot-toast';

export const useProductStore = create<ProductState>((set, get) => ({
  products: [],
  categories: [],
  loading: false,
  error: null,

  fetchProducts: async () => {
    set({ loading: true, error: null });
    try {
      const products = await productsApi.getProducts();
      
      // Also get custom products from localStorage
      const stored = localStorage.getItem('custom_products');
      const customProducts = stored ? JSON.parse(stored) : [];
      
      const allProducts = [...products, ...customProducts];
      set({ products: allProducts, loading: false });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to load products';
      set({ error: message, loading: false });
      toast.error(message);
    }
  },

  fetchCategories: async () => {
    try {
      const categories = await productsApi.getCategories();
      set({ categories });
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to load categories';
      toast.error(message);
    }
  },

  getProduct: (id: string) => {
    const { products } = get();
    return products.find(p => p.id === id);
  },

  getProductsByCategory: (category: string) => {
    const { products } = get();
    return products.filter(p => p.category === category);
  },

  searchProducts: (query: string) => {
    const { products } = get();
    const searchTerm = query.toLowerCase();
    
    return products.filter(product => 
      product.name.toLowerCase().includes(searchTerm) ||
      product.description.toLowerCase().includes(searchTerm) ||
      product.tags.some(tag => tag.toLowerCase().includes(searchTerm)) ||
      product.sku.toLowerCase().includes(searchTerm) ||
      product.brand.toLowerCase().includes(searchTerm)
    );
  },

  filterProducts: (filters: Partial<FilterOptions>) => {
    const { products } = get();
    
    return products.filter(product => {
      // Category filter
      if (filters.categories && filters.categories.length > 0) {
        if (!filters.categories.includes(product.category)) {
          return false;
        }
      }

      // Price range filter
      if (filters.priceRange) {
        const [min, max] = filters.priceRange;
        if (product.price < min || product.price > max) {
          return false;
        }
      }

      // Size filter
      if (filters.sizes && filters.sizes.length > 0) {
        const hasMatchingSize = filters.sizes.some(size => 
          product.sizes.includes(size)
        );
        if (!hasMatchingSize) {
          return false;
        }
      }

      // Availability filter
      if (filters.availability) {
        if (filters.availability === 'in_stock' && product.stockCount === 0) {
          return false;
        }
        if (filters.availability === 'out_of_stock' && product.stockCount > 0) {
          return false;
        }
      }

      // Rating filter
      if (filters.rating && product.rating < filters.rating) {
        return false;
      }

      return true;
    });
  },
}));