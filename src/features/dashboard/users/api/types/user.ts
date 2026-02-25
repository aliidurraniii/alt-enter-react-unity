import type { UserRole } from '../../../../auth/types';

export interface ApiUser {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  customerId?: string;
  tier: string;
  gamesCount: number;
  lastActive: string;
}

export interface AddUserPayload {
  name: string;
  email: string;
  password: string;
  role: UserRole;
  tier?: string;
  customerId?: string;
}

export interface UpdateUserPayload {
  name?: string;
  email?: string;
  password?: string;
  role?: UserRole;
  tier?: string;
}
