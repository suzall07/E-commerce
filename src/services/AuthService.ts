import api from './Api';
import type { AuthToken, LoginCredentials, User } from '../types';

const LOCAL_USERS_KEY = 'local_users';

const getLocalUsers = (): User[] => {
  const users = localStorage.getItem(LOCAL_USERS_KEY);
  return users ? JSON.parse(users) : [];
};

export const authService = {
  getLocalUserByUsername: (username: string): User | undefined => {
    return getLocalUsers().find(u => u.username === username);
  },

  login: async (credentials: LoginCredentials): Promise<AuthToken> => {
    // Check local users first
    const localUsers = getLocalUsers();
    const user = localUsers.find(u => u.username === credentials.username && u.password === credentials.password);

    if (user) {
      // Local user authenticated
      return { token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VybmFtZSI6ImRlbW8iLCJpYXQiOjE2MjM5MjQyMDF9' };
    }

    // Fallback to API for default accounts
    const response = await api.post<AuthToken>('/auth/login', credentials);
    return response.data;
  },
  signup: async (userData: Partial<User> & { password?: string; name: { firstname: string; lastname: string } }): Promise<User> => {
    const localUsers = getLocalUsers();
    
    // Check if user already exists
    if (localUsers.some(u => u.username === userData.username)) {
      throw new Error('Username already taken');
    }

    // Create a new user with a unique ID
    const newUser: User = {
      id: localUsers.length + 100, // Offset to avoid conflict with API IDs
      email: userData.email || '',
      username: userData.username || '',
      password: userData.password || '',
      name: userData.name
    };

    localUsers.push(newUser);
    localStorage.setItem(LOCAL_USERS_KEY, JSON.stringify(localUsers));

    // Register with external service for compatibility
    await api.post('/users', userData);
    return newUser;
  }
};

export const UserService = {
    GetUser: async (id: number): Promise<User> => {
      // Check local users first
      const localUsers = getLocalUsers();
      const localUser = localUsers.find(u => u.id === id);
      if (localUser) return localUser;
  
      // Fallback to API
      const Response = await api.get<User>(`/users/${id}`);
      return Response.data;
    },
  
    UpdateUser: async (id: number, userData: Partial<User>): Promise<User> => {
      const localUsers = getLocalUsers();
      const userIndex = localUsers.findIndex(u => u.id === id);
  
      if (userIndex !== -1) {
        localUsers[userIndex] = { ...localUsers[userIndex], ...userData };
        localStorage.setItem(LOCAL_USERS_KEY, JSON.stringify(localUsers));
        return localUsers[userIndex];
      }
  
      // Fallback to API
      const Response = await api.put<User>(`/users/${id}`, userData);
      return Response.data;
    }
  };