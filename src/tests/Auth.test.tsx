import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import Login from '../pages/Login';
import { UseAuth } from '../hooks/UseAuth';

describe('Authentication', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('should login successfully with valid credentials', async () => {
    const { Login } = UseAuth();
    const Result = await Login({
      username: 'mor_2314',
      password: '83r5^_'
    });
    expect(Result.success).toBe(true);
  });

  it('should fail login with invalid credentials', async () => {
    const { Login } = UseAuth();
    const Result = await Login({
      username: 'wrong',
      password: 'wrong'
    });
    expect(Result.success).toBe(false);
    expect(Result.error).toBeDefined();
  });

  it('should persist token after login', () => {
    render(
      <BrowserRouter>
        <Login />
      </BrowserRouter>
    );

    fireEvent.change(screen.getByPlaceholderText('Enter username'), {
      target: { value: 'mor_2314' }
    });
    fireEvent.change(screen.getByPlaceholderText('Enter password'), {
      target: { value: '83r5^_' }
    });
    fireEvent.click(screen.getByText('Sign In'));

    expect(localStorage.getItem('token')).toBeDefined();
  });
});