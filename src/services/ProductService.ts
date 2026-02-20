import Api from './Api'
import type { Product } from '../types'

export const productService = {

  getAll: async (): Promise<Product[]> => {
    const response = await Api.get<Product[]>('/products')
    return response.data
  },


  getById: async (id: number): Promise<Product> => {
    const response = await Api.get<Product>(`/products/${id}`)
    return response.data
  },

 
  getCategories: async (): Promise<string[]> => {
    const response = await Api.get<string[]>('/products/categories')
    return response.data
  },


  getByCategory: async (category: string): Promise<Product[]> => {
    const response = await Api.get<Product[]>(`/products/category/${category}`)
    return response.data
  },
}