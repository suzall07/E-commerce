import { create } from 'zustand'
import type { User } from '../types'

interface AuthState {
  token: string | null
  user: User | null
  isAuthenticated: boolean
  
  login: (token: string, userData: User) => void // Add userData parameter
  logout: () => void
  initializeAuth: () => void
}

export const useAuthStore = create<AuthState>((set) => ({
  token: null,
  user: null,
  isAuthenticated: false,

  login: (token: string, userData: User) => {
    localStorage.setItem('token', token)
    // You'll need to store user data too
    localStorage.setItem('user', JSON.stringify(userData))
    set({ token, user: userData, isAuthenticated: true })
  },

  logout: () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    set({ token: null, user: null, isAuthenticated: false })
  },

  initializeAuth: () => {
    const token = localStorage.getItem('token')
    const userData = localStorage.getItem('user')
    if (token && userData) {
      set({ token, user: JSON.parse(userData), isAuthenticated: true })
    }
  },
}))