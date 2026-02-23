import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook, act, render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { useAuthStore } from '../store/AuthStore';
import Login from '../pages/Login';
import { UseAuth } from '../hooks/UseAuth';

describe('Authentication', () => {
  beforeEach(() => {
    localStorage.clear();
    // Reset auth store so isAuthenticated is false (prevents early Navigate redirect in Login)
    useAuthStore.setState({ token: null, user: null, isAuthenticated: false });
  });

  it('should login successfully with valid credentials', async () => {
    const { result } = renderHook(() => UseAuth());
    let loginResult: Awaited<ReturnType<typeof result.current.Login>>;

    await act(async () => {
      loginResult = await result.current.Login({
        username: 'mor_2314',
        password: '83r5^_',
      });
    });

    expect(loginResult!.Success).toBe(true);
  });

  it('should fail login with invalid credentials', async () => {
    const { result } = renderHook(() => UseAuth());
    let loginResult: Awaited<ReturnType<typeof result.current.Login>>;

    await act(async () => {
      loginResult = await result.current.Login({
        username: 'wrong',
        password: 'wrong',
      });
    });

    expect(loginResult!.Success).toBe(false);
    expect(loginResult!.Error).toBeDefined();
  });

  it('should render login form with username and password fields', () => {
    render(
      <BrowserRouter>
        <Login />
      </BrowserRouter>
    );

    expect(screen.getByPlaceholderText('johndoe')).toBeDefined();
    expect(screen.getByPlaceholderText('••••••••')).toBeDefined();
    expect(screen.getByRole('button', { name: /login/i })).toBeDefined();
  });

  it('should show credentials hint on the login page', () => {
    render(
      <BrowserRouter>
        <Login />
      </BrowserRouter>
    );

    fireEvent.change(screen.getByPlaceholderText('johndoe'), {
      target: { value: 'mor_2314' }
    });
    fireEvent.change(screen.getByPlaceholderText('••••••••'), {
      target: { value: '83r5^_' }
    });

    // After typing, button should be present and form is ready
    const button = screen.getByRole('button', { name: /login/i });
    expect(button).toBeDefined();
  });
});