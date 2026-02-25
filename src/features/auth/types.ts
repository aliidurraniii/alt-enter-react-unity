export type UserRole = 'super_admin' | 'sub_admin' | 'customer_admin';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  customerId?: string; // for customer_admin, links to their organization
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}
