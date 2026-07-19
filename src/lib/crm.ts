'use client';

import { useCallback, useState } from 'react';

export const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://127.0.0.1:4000/api';

export type User = {
  id: string;
  name: string;
  email: string;
  role: string;
  phone?: string;
};

function readStoredUser(): User | null {
  if (typeof window === 'undefined') return null;
  const stored = localStorage.getItem('vx_user');
  return stored ? (JSON.parse(stored) as User) : null;
}

export function useAuth() {
  const [token, setTokenState] = useState<string | null>(() =>
    typeof window === 'undefined' ? null : localStorage.getItem('vx_token'),
  );
  const [user, setUser] = useState<User | null>(readStoredUser);
  const [ready] = useState(true);

  const setSession = (t: string, u: User) => {
    localStorage.setItem('vx_token', t);
    localStorage.setItem('vx_user', JSON.stringify(u));
    setTokenState(t);
    setUser(u);
  };

  const login = useCallback(async (email: string, password: string) => {
    const res = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    if (!res.ok) throw new Error('Invalid credentials');
    const data = await res.json();
    setSession(data.accessToken, data.user);
    return data.user as User;
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('vx_token');
    localStorage.removeItem('vx_user');
    setTokenState(null);
    setUser(null);
  }, []);

  return { token, user, ready, login, logout, setSession };
}

export async function apiGet(path: string, token: string) {
  const res = await fetch(`${API_BASE}${path}`, { headers: { Authorization: `Bearer ${token}` } });
  if (!res.ok) throw new Error(`GET ${path} failed (${res.status})`);
  return res.json();
}

export async function apiSend(path: string, token: string, method: string, body?: unknown) {
  const res = await fetch(`${API_BASE}${path}`, {
    method,
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) {
    const e = await res.json().catch(() => ({}));
    throw new Error(e.error || `${method} ${path} failed (${res.status})`);
  }
  return res.json();
}
