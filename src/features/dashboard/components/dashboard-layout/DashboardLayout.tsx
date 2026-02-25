import { useState } from 'react';
import { Outlet } from 'react-router-dom';

import { Box, Flex } from '@libs/design';

import { Sidebar } from '../sidebar';

const SIDEBAR_EXPANDED = 220;
const SIDEBAR_COLLAPSED = 64;

export function DashboardLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const sidebarWidth = collapsed ? SIDEBAR_COLLAPSED : SIDEBAR_EXPANDED;

  return (
    <Flex minH="100vh" bg="slate.50">
      <Sidebar collapsed={collapsed} onToggle={() => setCollapsed((c) => !c)} />

      <Box
        flex={1}
        ml={`${sidebarWidth}px`}
        p={5}
        minH="100vh"
        position="relative"
        bg="linear-gradient(165deg, var(--chakra-colors-slate-100) 0%, var(--chakra-colors-slate-200) 45%, var(--chakra-colors-slate-100) 100%)"
        overflow="hidden"
        transition="margin-left 0.2s ease"
      >
        <Box
          position="absolute"
          top={0}
          right={0}
          w="55%"
          h="70%"
          bg="radial-gradient(ellipse at top right, rgba(13,148,136,0.09) 0%, rgba(8,145,178,0.04) 40%, transparent 70%)"
          pointerEvents="none"
        />
        <Box position="relative" zIndex={1}>
          <Outlet />
        </Box>
      </Box>
    </Flex>
  );
}
