import { Box, HStack, Input, NativeSelectField, NativeSelectRoot } from '@libs/design';
import { Search } from 'lucide-react';
import type { UserRole } from '../../../../../auth/types';
import { ROLES, TIERS } from '../../constants';

const ROLE_FILTER_OPTIONS: { value: '' | UserRole; label: string }[] = [
  { value: '', label: 'All roles' },
  ...ROLES.map((r) => ({ value: r.value as '' | UserRole, label: r.label })),
];

const TIER_FILTER_OPTIONS = [
  { value: '', label: 'All tiers' },
  ...TIERS.map((t) => ({ value: t, label: t })),
];

type TableFiltersProps = {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  roleFilter: '' | UserRole;
  onRoleFilterChange: (value: '' | UserRole) => void;
  tierFilter: string;
  onTierFilterChange: (value: string) => void;
};

export function TableFilters({
  searchQuery,
  onSearchChange,
  roleFilter,
  onRoleFilterChange,
  tierFilter,
  onTierFilterChange,
}: TableFiltersProps) {
  return (
    <Box px={4} py={3} borderBottomWidth="1px" borderColor="slate.100" bg="white">
      <HStack gap={3} flexWrap="wrap">
        <Box position="relative" flex="1" minW="200px">
          <Box
            position="absolute"
            left={3}
            top="50%"
            transform="translateY(-50%)"
            color="slate.400"
            pointerEvents="none"
          >
            <Search size={16} />
          </Box>
          <Input
            placeholder="Search by name or email"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            size="sm"
            pl={9}
            borderColor="slate.200"
            _focus={{ borderColor: 'primary.600', boxShadow: '0 0 0 1px var(--chakra-colors-primary-600)' }}
          />
        </Box>
        <NativeSelectRoot size="sm" w="auto" minW="140px">
          <NativeSelectField
            value={roleFilter}
            onChange={(e) => onRoleFilterChange(e.target.value as '' | UserRole)}
            borderColor="slate.200"
          >
            {ROLE_FILTER_OPTIONS.map((opt) => (
              <option key={opt.value || 'all'} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </NativeSelectField>
        </NativeSelectRoot>
        <NativeSelectRoot size="sm" w="auto" minW="120px">
          <NativeSelectField
            value={tierFilter}
            onChange={(e) => onTierFilterChange(e.target.value)}
            borderColor="slate.200"
          >
            {TIER_FILTER_OPTIONS.map((opt) => (
              <option key={opt.value || 'all'} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </NativeSelectField>
        </NativeSelectRoot>
      </HStack>
    </Box>
  );
}
