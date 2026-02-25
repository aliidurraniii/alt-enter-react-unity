import type { User } from '../../types';

export interface LoginData {
  user: User;
  token?: string;
}

export interface LoginPayload {
  email: string;
  password: string;
}
