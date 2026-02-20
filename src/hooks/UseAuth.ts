import { useCallback } from 'react';
import { useAuthStore } from '../store/AuthStore';
import { authService } from '../services/AuthService';
import type { LoginCredentials } from '../types';

interface LoginResult {
  Success: boolean;
  Error?: string;
}

export const UseAuth = () => {
  const {
    token,
    user,
    isAuthenticated,
    login: storeLogin,
    logout: storeLogout
  } = useAuthStore();

  const Login = useCallback(async (credentials: LoginCredentials): Promise<LoginResult> => {
    try {
      const response = await authService.login(credentials);
      storeLogin(response.token);
      return { Success: true };
    } catch (error) {
      return { 
        Success: false, 
        Error: 'Invalid username or password' 
      };
    }
  }, [storeLogin]);

  const Logout = useCallback(() => {
    storeLogout();
  }, [storeLogout]);

  return {
    Token: token,
    User: user,
    IsAuthenticated: isAuthenticated,
    Login,
    Logout
  };
};