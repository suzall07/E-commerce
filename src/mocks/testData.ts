import type { Product } from '../types';

export const TestProduct: Product = {
  id: 1,
  title: 'Test Product',
  price: 29.99,
  description: 'A test product for unit tests',
  category: "men's clothing",
  image: 'https://via.placeholder.com/300',
  rating: {
    rate: 4.5,
    count: 120,
  },
};
