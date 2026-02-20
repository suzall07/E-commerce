import api from './Api';
import type { AuthToken, LoginCredentials } from '../types';

export const authService = {
  login: async (credentials: LoginCredentials): Promise<AuthToken> => {
    const response = await api.post<AuthToken>('/auth/login', credentials);
    return response.data;
  },
};