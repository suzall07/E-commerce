import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { UseCart } from '../hooks/UseCart';
import { useCartStore } from '../store/CartStore';
import { TestProduct } from '../mocks/testData';

describe('Cart Calculations', () => {
  beforeEach(() => {
    localStorage.clear();
    // Reset Zustand store directly to avoid localStorage re-hydration issues
    useCartStore.setState({ items: [] });
  });

  it('should calculate total price correctly', () => {
    const { result } = renderHook(() => UseCart());

    act(() => {
      result.current.AddToCart(TestProduct);
      result.current.AddToCart(TestProduct);
    });

    // Re-read via getTotalPrice directly from store for latest state
    expect(useCartStore.getState().getTotalPrice()).toBe(TestProduct.price * 2);
  });

  it('should calculate total items correctly', () => {
    const { result } = renderHook(() => UseCart());

    act(() => {
      result.current.AddToCart(TestProduct);
      result.current.AddToCart(TestProduct);
    });

    expect(useCartStore.getState().getTotalItems()).toBe(2);
  });

  it('should remove item from cart', () => {
    const { result } = renderHook(() => UseCart());

    act(() => {
      result.current.AddToCart(TestProduct);
    });

    expect(useCartStore.getState().items.length).toBe(1);

    act(() => {
      result.current.RemoveFromCart(TestProduct.id);
    });

    expect(useCartStore.getState().items.length).toBe(0);
  });
});