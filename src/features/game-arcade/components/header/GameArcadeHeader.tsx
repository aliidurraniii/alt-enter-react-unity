import { NavLink } from 'react-router-dom';
import { Gamepad2, Search } from 'lucide-react';
import { Box, Flex, HStack, Input, Container, Text } from '@chakra-ui/react';

const navItems = [
  { to: '/', label: 'Home', isAnchor: false },
  { to: '#categories', label: 'Categories', isAnchor: true },
  { to: '#packages', label: 'Packages', isAnchor: true },
];

export const GameArcadeHeader = () => {
  return (
    <Box
      position="sticky"
      top={0}
      zIndex={50}
      bg="slate.900"
      borderBottomWidth="1px"
      borderColor="whiteAlpha.10"
    >
      <Container maxW="7xl" px={4} py={0}>
        <Flex justify="space-between" align="center" h={11}>
          {/* Logo */}
          <NavLink to="/">
            <HStack gap={2} _hover={{ opacity: 0.9 }}>
              <Box
                w={6}
                h={6}
                borderRadius="md"
                display="flex"
                alignItems="center"
                justifyContent="center"
                bg="white"
              >
                <Gamepad2 size={12} stroke="var(--chakra-colors-slate-900)" strokeWidth={2.5} />
              </Box>
              <Text fontWeight="600" color="white" style={{ fontSize: '14px', letterSpacing: '-0.01em' }}>
                Alt Enter
              </Text>
            </HStack>
          </NavLink>

          {/* Nav */}
          <HStack gap={6} display={{ base: 'none', md: 'flex' }}>
            {navItems.map(({ to, label, isAnchor }) =>
              isAnchor ? (
                <button
                  key={to}
                  type="button"
                  onClick={() => document.getElementById(to.slice(1))?.scrollIntoView({ behavior: 'smooth' })}
                  style={{
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    padding: 0,
                    fontSize: '13px',
                    color: 'rgba(255,255,255,0.7)',
                    fontWeight: 500,
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.color = 'white';
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.color = 'rgba(255,255,255,0.7)';
                  }}
                >
                  {label}
                </button>
              ) : (
                <NavLink key={to} to={to}>
                  {({ isActive }) => (
                    <Text
                      fontSize="13px"
                      fontWeight={500}
                      color={isActive ? 'white' : 'whiteAlpha.700'}
                      _hover={{ color: 'white' }}
                      transition="color 0.15s"
                    >
                      {label}
                    </Text>
                  )}
                </NavLink>
              ),
            )}
          </HStack>

          {/* Right */}
          <HStack gap={4}>
            <Box
              display={{ base: 'none', sm: 'flex' }}
              alignItems="center"
              gap={1.5}
              bg="whiteAlpha.10"
              borderRadius="md"
              borderWidth="1px"
              borderColor="whiteAlpha.15"
              px={2}
              py={1}
              w="140px"
              maxW="140px"
            >
              <Search size={12} stroke="rgba(255,255,255,0.5)" strokeWidth={2} />
              <Input
                placeholder="Search"
                fontSize="12px"
                color="white"
                w="full"
                h={5}
                minH="unset"
                p={0}
                m={0}
                border="none"
                bg="transparent"
                outline="none"
                _placeholder={{ color: 'rgba(255,255,255,0.4)' }}
                _focus={{ boxShadow: 'none' }}
                style={{ fontSize: '12px' }}
              />
            </Box>
            <Text
              as="span"
              fontSize="12px"
              fontWeight="500"
              color="cyan.400"
              cursor="pointer"
              _hover={{ color: 'cyan.300', textDecoration: 'underline' }}
            >
              Get Pro
            </Text>
          </HStack>
        </Flex>
      </Container>
    </Box>
  );
};
