import { useLocation, useNavigate } from 'react-router-dom';
import { BarChart3, ChevronLeft, ChevronRight, Gamepad2, LogOut, PieChart, Users } from 'lucide-react';

import { Box, Button, Center, HStack, Text, VStack } from '@libs/design';

import { useAuth } from '../../../auth';

const NAV_ITEMS = [
  { path: '/dashboard', label: 'Analytics', icon: BarChart3, superAdminOnly: false },
  {
    path: '/dashboard/users',
    label: 'Users',
    icon: Users,
    superAdminOnly: false,
    subAdminAllowed: true,
  },
  { path: '/dashboard/games', label: 'Games', icon: Gamepad2, superAdminOnly: true },
  { path: '/dashboard/customers', label: 'Customers', icon: PieChart, superAdminOnly: true },
] as const;

type SidebarProps = {
  collapsed: boolean;
  onToggle: () => void;
};

export function Sidebar({ collapsed, onToggle }: SidebarProps) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const visibleNav = NAV_ITEMS.filter((n) => {
    if (n.superAdminOnly) return user?.role === 'super_admin';
    if ('subAdminAllowed' in n && n.subAdminAllowed)
      return user?.role === 'super_admin' || user?.role === 'sub_admin';
    return true;
  });

  const width = collapsed ? 64 : 220;

  return (
    <Box
      w={`${width}px`}
      position="fixed"
      top={0}
      left={0}
      h="100vh"
      zIndex={10}
      bg="gradients.sidebar"
      borderRight="1px solid rgba(255,255,255,0.06)"
      transition="width 0.2s ease"
      overflow="hidden"
    >
      <VStack align="stretch" h="full" py={4} gap={0}>
        <Box px={collapsed ? 2 : 3} pb={3} mb={1} borderBottom="1px solid rgba(255,255,255,0.08)">
          <HStack justify="space-between" align="center" gap={1}>
            <HStack gap={2} align="center" flex={1} minW={0}>
              <Center
                w={7}
                h={7}
                borderRadius="md"
                bg="gradients.brand"
                fontSize="10px"
                fontWeight="700"
                color="white"
                flexShrink={0}
              >
                AE
              </Center>
              {!collapsed && (
                <Text
                  fontSize="13px"
                  fontWeight="600"
                  color="whiteAlpha.950"
                  letterSpacing="-0.02em"
                  overflow="hidden"
                  textOverflow="ellipsis"
                  whiteSpace="nowrap"
                >
                  Alt Enter
                </Text>
              )}
            </HStack>
            <Button
              variant="ghost"
              size="xs"
              type="button"
              onClick={onToggle}
              aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              p={1}
              minW={0}
              color="whiteAlpha.700"
              _hover={{ bg: 'whiteAlpha.100', color: 'white' }}
            >
              {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
            </Button>
          </HStack>
        </Box>

        <VStack align="stretch" gap={0.5} flex={1} py={3} overflowY="auto">
          {visibleNav.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            return (
              <Box
                key={item.path}
                role="button"
                tabIndex={0}
                position="relative"
                w="full"
                display="flex"
                alignItems="center"
                gap={2}
                px={collapsed ? 2 : 3}
                py={2}
                mx={2}
                borderRadius="md"
                bg={isActive ? 'whiteAlpha.100' : 'transparent'}
                color={isActive ? 'white' : 'whiteAlpha.700'}
                fontWeight={isActive ? 600 : 500}
                fontSize="12px"
                textAlign="left"
                cursor="pointer"
                transition="all 0.15s ease"
                title={collapsed ? item.label : undefined}
                _hover={{
                  bg: isActive ? 'whiteAlpha.100' : 'whiteAlpha.50',
                  color: 'white',
                }}
                onClick={() => navigate(item.path)}
                onKeyDown={(e) => e.key === 'Enter' && navigate(item.path)}
              >
                {isActive && (
                  <Box
                    position="absolute"
                    left={0}
                    top="50%"
                    transform="translateY(-50%)"
                    w="3px"
                    h="60%"
                    borderRadius="0 2px 2px 0"
                    bg="primary.600"
                  />
                )}
                <Icon size={17} strokeWidth={2} style={{ flexShrink: 0 }} />
                {!collapsed && (
                  <Text as="span" color="inherit" fontWeight="inherit">
                    {item.label}
                  </Text>
                )}
              </Box>
            );
          })}
        </VStack>

        <Box px={collapsed ? 2 : 3} pt={3} pb={3} borderTop="1px solid rgba(255,255,255,0.08)">
          {!collapsed && (
            <Box mb={2}>
              <Text
                fontSize="10px"
                fontWeight="600"
                color="whiteAlpha.600"
                textTransform="uppercase"
                letterSpacing="0.06em"
              >
                {user?.role === 'super_admin' ? 'Super Admin' : 'Customer Admin'}
              </Text>
              <Text fontSize="13px" fontWeight="500" color="whiteAlpha.900">
                {user?.name}
              </Text>
            </Box>
          )}
          <Box
            role="button"
            tabIndex={0}
            w="full"
            display="flex"
            alignItems="center"
            gap={2}
            px={2}
            py={1.5}
            borderRadius="md"
            color="whiteAlpha.600"
            fontSize="12px"
            fontWeight="500"
            cursor="pointer"
            title={collapsed ? 'Sign out' : undefined}
            _hover={{ bg: 'red.100', color: 'red.300' }}
            onClick={logout}
            onKeyDown={(e) => e.key === 'Enter' && logout()}
          >
            <LogOut size={13} style={{ flexShrink: 0 }} />
            {!collapsed && (
              <Text as="span" color="inherit" fontWeight="inherit">
                Sign out
              </Text>
            )}
          </Box>
        </Box>
      </VStack>
    </Box>
  );
}
