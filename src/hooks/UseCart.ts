import { useCallback, useMemo } from 'react';
import { useCartStore } from '../store/CartStore';
import type { Product } from '../types';

export const UseCart = () => {
  const {
    items,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    getTotalPrice,
    getTotalItems
  } = useCartStore();

  const AddToCart = useCallback((product: Product) => {
    addItem(product);
  }, [addItem]);

  const RemoveFromCart = useCallback((productId: number) => {
    removeItem(productId);
  }, [removeItem]);

  const ChangeQuantity = useCallback((productId: number, quantity: number) => {
    updateQuantity(productId, quantity);
  }, [updateQuantity]);

  const TotalPrice = useMemo(() => getTotalPrice(), [getTotalPrice]);
  const TotalItems = useMemo(() => getTotalItems(), [getTotalItems]);

  return {
    Items: items,
    TotalPrice,
    TotalItems,
    AddToCart,
    RemoveFromCart,
    ChangeQuantity,
    ClearCart: clearCart
  };
};