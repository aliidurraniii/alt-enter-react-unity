import { Badge } from '@libs/design';
import type { UserRole } from '../../../../auth/types';

/** Maps roles to theme badge variants */
const ROLE_VARIANTS: Record<UserRole, 'solid' | 'outline' | 'subtle'> = {
  super_admin: 'solid',
  sub_admin: 'outline',
  customer_admin: 'subtle',
};

const ROLE_LABELS: Record<UserRole, string> = {
  super_admin: 'Super Admin',
  sub_admin: 'Sub Admin',
  customer_admin: 'Customer Admin',
};

type RoleBadgeProps = {
  role: UserRole;
};

export function RoleBadge({ role }: RoleBadgeProps) {
  const variant = ROLE_VARIANTS[role] ?? 'subtle';
  const label = ROLE_LABELS[role] ?? role.replace('_', ' ');
  return (
    <Badge
      variant={variant}
      textTransform="uppercase"
      letterSpacing="0.04em"
      fontWeight="600"
      fontSize="xs"
    >
      {label}
    </Badge>
  );
}
