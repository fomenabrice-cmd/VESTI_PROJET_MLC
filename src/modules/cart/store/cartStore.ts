import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CartItem, Product } from '../../../shared/types';

interface CartState {
  items: CartItem[];
  addItem: (product: Product, quantity?: number, variant?: any) => void;
  removeItem: (productId: string, variantId?: string) => void;
  updateQuantity: (productId: string, quantity: number, variantId?: string) => void;
  clearCart: () => void;
  totalItems: () => number;
  totalPrice: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (product, quantity = 1, variant = null) => {
        const items = get().items;
        const variantId = variant?.id || null;
        const existingItem = items.find(item => item.id === product.id && item.variantId === variantId);

        if (existingItem) {
          set({
            items: items.map(item =>
              item.id === product.id && item.variantId === variantId
                ? { ...item, quantity: item.quantity + quantity }
                : item
            ),
          });
        } else {
          set({
            items: [
              ...items,
              {
                ...product,
                quantity,
                variantId,
                variantLabel: variant ? `${variant.color || ''} ${variant.size || ''}`.trim() : null
              },
            ],
          });
        }
      },
      removeItem: (productId, variantId = null) => {
        set({
          items: get().items.filter(item => !(item.id === productId && item.variantId === variantId)),
        });
      },
      updateQuantity: (productId, quantity, variantId = null) => {
        if (quantity <= 0) {
          get().removeItem(productId, variantId);
          return;
        }
        set({
          items: get().items.map(item =>
            item.id === productId && item.variantId === variantId
              ? { ...item, quantity }
              : item
          ),
        });
      },
      clearCart: () => set({ items: [] }),
      totalItems: () => get().items.reduce((acc, item) => acc + item.quantity, 0),
      totalPrice: () => get().items.reduce((acc, item) => acc + item.price * item.quantity, 0),
    }),
    {
      name: 'cart-storage',
    }
  )
);
