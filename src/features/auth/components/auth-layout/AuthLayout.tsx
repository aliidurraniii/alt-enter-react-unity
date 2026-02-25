import { Box, Center, Flex, Text, VStack } from '@libs/design';

type AuthLayoutProps = {
  subtitle: string;
  children: React.ReactNode;
};

export function AuthLayout({ subtitle, children }: AuthLayoutProps) {
  return (
    <Flex
      minH="100vh"
      align="center"
      justify="center"
      bg="gradients.sidebar"
      position="relative"
      overflow="hidden"
      p={4}
    >
      <Box
        position="absolute"
        top="-20%"
        right="-10%"
        w="550px"
        h="550px"
        borderRadius="full"
        bg="primary.500"
        opacity={0.1}
        filter="blur(90px)"
      />
      <Box
        position="absolute"
        bottom="-15%"
        left="-5%"
        w="450px"
        h="450px"
        borderRadius="full"
        bg="secondary.500"
        opacity={0.08}
        filter="blur(70px)"
      />
      <Box
        position="absolute"
        top="40%"
        left="50%"
        transform="translate(-50%, -50%)"
        w="300px"
        h="300px"
        borderRadius="full"
        bg="indigo.500"
        opacity={0.04}
        filter="blur(60px)"
      />

      <VStack
        w="full"
        maxW="440px"
        position="relative"
        zIndex={1}
        bg="white"
        borderRadius="2xl"
        boxShadow="elevated"
        p={10}
        gap={7}
        align="stretch"
        borderWidth="1px"
        borderColor="slate.200"
        borderTopWidth="3px"
        borderTopColor="primary.500"
        animation="fadeInUp 0.5s ease-out"
      >
        <VStack gap={4} align="center" textAlign="center">
          <Center
            w={14}
            h={14}
            borderRadius="xl"
            bg="gradients.brand"
            fontSize="sm"
            fontWeight="700"
            color="white"
            boxShadow="lg"
            transition="transform 0.2s"
            _hover={{ transform: 'scale(1.02)' }}
          >
            AE
          </Center>
          <Text fontSize="2xl" fontWeight="600" color="slate.800" letterSpacing="-0.03em" lineHeight="tight">
            Alt Enter
          </Text>
          <Text fontSize="sm" color="slate.500">
            {subtitle}
          </Text>
        </VStack>
        {children}
      </VStack>
    </Flex>
  );
}
