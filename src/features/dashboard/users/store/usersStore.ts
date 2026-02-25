import type { UserRole } from '../../../auth/types';

export interface StoredUser {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  customerId?: string;
  tier: string;
  gamesCount: number;
  lastActive: string;
  password: string; // stored for mock auth only
}

const STORAGE_KEY = 'altenter-users';

function loadUsers(): StoredUser[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as StoredUser[];
      return Array.isArray(parsed) ? parsed : getInitialUsers();
    }
  } catch {
    // ignore
  }
  return getInitialUsers();
}

function getInitialUsers(): StoredUser[] {
  return [
    { id: '1', email: 'admin@altenter.com', name: 'Super Admin', role: 'super_admin', tier: '—', gamesCount: 0, lastActive: '2 min ago', password: 'admin123' },
    { id: 'sub1', email: 'subadmin@altenter.com', name: 'Sub Admin', role: 'sub_admin', tier: '—', gamesCount: 0, lastActive: '1 hour ago', password: 'sub123' },
    { id: '2', email: 'customer@altenter.com', name: 'Customer Admin', role: 'customer_admin', customerId: 'cust-1', tier: 'Pro', gamesCount: 12, lastActive: '5 min ago', password: 'customer123' },
    { id: '3', email: 'acme@example.com', name: 'Acme Corp', role: 'customer_admin', customerId: 'cust-2', tier: 'Ultimate', gamesCount: 24, lastActive: '1 hour ago', password: 'demo123' },
    { id: '4', email: 'beta@example.com', name: 'Beta Inc', role: 'customer_admin', customerId: 'cust-3', tier: 'Starter', gamesCount: 3, lastActive: '2 days ago', password: 'demo123' },
  ];
}

let users = loadUsers();

function persist() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
}

const listeners = new Set<() => void>();

export function subscribeUsers(cb: () => void): () => void {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
}

function notify() {
  listeners.forEach((cb) => cb());
}

export function getUsers(): Omit<StoredUser, 'password'>[] {
  return users.map(({ password: _, ...u }) => u);
}

export function getUserById(id: string): StoredUser | undefined {
  return users.find((u) => u.id === id);
}

export function getUserByEmail(email: string): StoredUser | undefined {
  return users.find((u) => u.email.toLowerCase() === email.toLowerCase());
}

export function getAuthUser(email: string, password: string): Omit<StoredUser, 'password'> | null {
  const u = getUserByEmail(email);
  if (!u || u.password !== password) return null;
  const { password: _, ...rest } = u;
  return rest;
}

export function addUser(data: {
  name: string;
  email: string;
  password: string;
  role: UserRole;
  tier?: string;
  customerId?: string;
}): { success: true; user: Omit<StoredUser, 'password'> } | { success: false; error: string } {
  if (getUserByEmail(data.email)) {
    return { success: false, error: 'Email already registered' };
  }
  const id = `user-${Date.now()}`;
  const user: StoredUser = {
    id,
    email: data.email,
    name: data.name,
    role: data.role,
    customerId: data.role === 'customer_admin' ? data.customerId ?? `cust-${Date.now()}` : undefined,
    tier: data.tier ?? (data.role === 'customer_admin' ? 'Starter' : '—'),
    gamesCount: 0,
    lastActive: 'Just now',
    password: data.password,
  };
  users.push(user);
  persist();
  notify();
  const { password: _, ...rest } = user;
  return { success: true, user: rest };
}

export function updateUser(
  id: string,
  data: Partial<Pick<StoredUser, 'name' | 'email' | 'role' | 'tier' | 'password'>>
): { success: true; user: Omit<StoredUser, 'password'> } | { success: false; error: string } {
  const idx = users.findIndex((u) => u.id === id);
  if (idx === -1) return { success: false, error: 'User not found' };
  if (data.email && data.email !== users[idx].email && getUserByEmail(data.email)) {
    return { success: false, error: 'Email already in use' };
  }
  users[idx] = { ...users[idx], ...data } as StoredUser;
  persist();
  notify();
  const { password: _, ...rest } = users[idx];
  return { success: true, user: rest };
}

export function deleteUser(id: string): { success: boolean; error?: string } {
  const idx = users.findIndex((u) => u.id === id);
  if (idx === -1) return { success: false, error: 'User not found' };
  if (users[idx].role === 'super_admin') {
    return { success: false, error: 'Cannot delete the super admin' };
  }
  users.splice(idx, 1);
  persist();
  notify();
  return { success: true };
}
