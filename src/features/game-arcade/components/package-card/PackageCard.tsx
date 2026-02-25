import { Check } from 'lucide-react';
import { Box, VStack, HStack, Text, Button } from '@chakra-ui/react';
import type { Package } from '../../data/packages';

type PackageCardProps = {
  pkg: Package;
};

export const PackageCard = ({ pkg }: PackageCardProps) => {
  return (
    <Box
      position="relative"
      bg="white"
      borderWidth="1px"
      borderColor={pkg.popular ? 'slate.900' : 'slate.200'}
      borderRadius="xl"
      p={4}
      transition="all 0.25s"
      boxShadow="0 2px 12px rgba(15, 23, 42, 0.04)"
      _hover={{
        borderColor: pkg.popular ? 'slate.900' : 'slate.400',
        transform: 'translateY(-6px)',
        boxShadow: pkg.popular ? '0 24px 48px -12px rgba(15, 23, 42, 0.2)' : '0 16px 32px -8px rgba(15, 23, 42, 0.08)',
      }}
    >
      {pkg.popular && (
        <Box
          position="absolute"
          top={-2}
          left="50%"
          transform="translateX(-50%)"
          px={2}
          py={0.5}
          borderRadius="full"
          bg="slate.900"
          fontWeight="600"
          style={{ fontSize: '10px' }}
          color="white"
          boxShadow="0 4px 12px rgba(15, 23, 42, 0.25)"
        >
          Most Popular
        </Box>
      )}
      <VStack align="stretch" gap={3}>
        <Text fontSize="sm" fontWeight="700" color="slate.900" style={{ fontSize: '15px' }}>
          {pkg.name}
        </Text>
        <VStack align="flex-start" gap={0}>
          <Text as="span" fontSize="2xl" fontWeight="800" color="slate.900" style={{ fontSize: '1.5rem' }}>
            ${pkg.price}
          </Text>
          <Text fontSize="xs" color="gray.500" style={{ fontSize: '12px' }}>
            {pkg.period}
          </Text>
        </VStack>
        <Text fontSize="xs" color="gray.600" lineHeight="tall" style={{ fontSize: '12px' }}>
          {pkg.description}
        </Text>
        <VStack align="stretch" gap={1.5} py={1}>
          {pkg.features.map((feature) => (
            <HStack key={feature} gap={1.5} align="flex-start">
              <Box
                flexShrink={0}
                w={3}
                h={3}
                borderRadius="full"
                bg="green.100"
                display="flex"
                alignItems="center"
                justifyContent="center"
              >
                <Check size={10} stroke="#22c55e" strokeWidth={3} />
              </Box>
              <Text fontSize="xs" color="gray.600" style={{ fontSize: '12px' }}>
                {feature}
              </Text>
            </HStack>
          ))}
        </VStack>
        <Button
          w="full"
          h={8}
          size="sm"
          variant={pkg.popular ? 'solid' : 'outline'}
          bg={pkg.popular ? 'slate.900' : 'transparent'}
          color={pkg.popular ? 'white' : 'slate.900'}
          borderWidth="1px"
          borderColor={pkg.popular ? 'transparent' : 'slate.900'}
          fontWeight="600"
          fontSize="xs"
          borderRadius="lg"
          style={{ fontSize: '13px' }}
          _hover={{
            bg: pkg.popular ? 'slate.800' : 'slate.100',
            borderColor: 'slate.900',
          }}
        >
          {pkg.cta}
        </Button>
      </VStack>
    </Box>
  );
};
