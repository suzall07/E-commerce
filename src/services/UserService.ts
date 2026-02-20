import Api from './Api';
import type { User } from '../types';

export const UserService = {
  GetUser: async (id: number): Promise<User> => {
    const Response = await Api.get<User>(`/users/${id}`);
    return Response.data;
  },

  UpdateUser: async (id: number, userData: Partial<User>): Promise<User> => {
    const Response = await Api.put<User>(`/users/${id}`, userData);
    return Response.data;
  }
};