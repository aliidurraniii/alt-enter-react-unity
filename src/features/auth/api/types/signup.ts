import type { User, UserRole } from '../../types';

export interface SignupData {
  user: User;
  token?: string;
}

export interface SignupPayload {
  email: string;
  password: string;
  name: string;
  role: UserRole;
  tier?: string;
  customerId?: string;
}
