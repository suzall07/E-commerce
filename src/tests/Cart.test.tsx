import { describe, it, expect, beforeEach } from 'vitest';
import { act } from '@testing-library/react';
import { UseCart } from '../hooks/UseCart';
import { TestProduct } from '../mocks/testData';

describe('Cart Calculations', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('should calculate total price correctly', () => {
    const { AddToCart, TotalPrice } = UseCart();
    
    act(() => {
      AddToCart(TestProduct);
      AddToCart(TestProduct);
    });

    expect(TotalPrice).toBe(TestProduct.price * 2);
  });

  it('should calculate total items correctly', () => {
    const { AddToCart, TotalItems } = UseCart();
    
    act(() => {
      AddToCart(TestProduct);
      AddToCart(TestProduct);
    });

    expect(TotalItems).toBe(2);
  });

  it('should remove item from cart', () => {
    const { AddToCart, RemoveFromCart, Items } = UseCart();
    
    act(() => {
      AddToCart(TestProduct);
    });
    
    expect(Items.length).toBe(1);
    
    act(() => {
      RemoveFromCart(TestProduct.id);
    });
    
    expect(Items.length).toBe(0);
  });
});