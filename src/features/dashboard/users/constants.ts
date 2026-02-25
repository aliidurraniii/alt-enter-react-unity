import type { UserRole } from '../../auth/types';

export const ROLES: { value: UserRole; label: string }[] = [
  { value: 'super_admin', label: 'Super Admin' },
  { value: 'sub_admin', label: 'Sub Admin' },
  { value: 'customer_admin', label: 'Customer Admin' },
];

export const TIERS = ['Starter', 'Pro', 'Ultimate'];
