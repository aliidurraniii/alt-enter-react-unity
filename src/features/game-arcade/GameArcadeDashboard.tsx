import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Container, SimpleGrid, VStack, Text, Heading, Flex, HStack, Button } from '@chakra-ui/react';
import { GameArcadeHeader, GameCard, CategoryFilter, PackageCard } from './components';
import { GAMES, PACKAGES } from './data';
import type { GameCategory } from './types';

export const GameArcadeDashboard = () => {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState<GameCategory>('all');

  const filteredGames =
    activeCategory === 'all' ? GAMES : GAMES.filter((g) => g.category === activeCategory);

  // Smooth scroll for anchor links on load
  useEffect(() => {
    const hash = window.location.hash?.slice(1);
    if (hash) {
      setTimeout(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }
  }, []);

  return (
    <Box minH="100vh">
      <GameArcadeHeader />

      {/* Hero - Light, distinct, contrasts with dark header */}
      <Box
        position="relative"
        py={16}
        px={4}
        overflow="hidden"
        bg="white"
        borderBottomWidth="1px"
        borderColor="gray.100"
      >
        <Box
          position="absolute"
          top="-30%"
          right="-15%"
          w="500px"
          h="500px"
          borderRadius="full"
          bg="linear-gradient(135deg, rgba(15, 23, 42, 0.03) 0%, rgba(99, 102, 241, 0.05) 100%)"
          filter="blur(60px)"
        />
        <Box
          position="absolute"
          bottom="-20%"
          left="-10%"
          w="350px"
          h="350px"
          borderRadius="full"
          bg="linear-gradient(135deg, rgba(56, 189, 248, 0.04) 0%, rgba(139, 92, 246, 0.03) 100%)"
          filter="blur(50px)"
        />
        <Container maxW="4xl" position="relative" zIndex={1}>
          <VStack gap={6} textAlign="center">
            <HStack gap={2} flexWrap="wrap" justify="center">
              <Box
                px={2}
                py={1}
                borderRadius="md"
                bg="slate.900"
                borderWidth="1px"
                borderColor="slate.900"
              >
                <Text fontSize="11px" fontWeight="500" color="white">
                  No downloads
                </Text>
              </Box>
              <Box
                px={2}
                py={1}
                borderRadius="md"
                bg="slate.900"
                borderWidth="1px"
                borderColor="slate.900"
              >
                <Text fontSize="11px" fontWeight="500" color="white">
                  Play instantly
                </Text>
              </Box>
            </HStack>
            <Heading
              fontSize={{ base: '1.75rem', md: '2.25rem' }}
              fontWeight="700"
              color="slate.900"
              letterSpacing="-0.03em"
              lineHeight="1.25"
              maxW="2xl"
              mx="auto"
            >
              Discover games you&apos;ll love
            </Heading>
            <Text
              color="gray.600"
              maxW="xl"
              mx="auto"
              lineHeight="1.6"
              style={{ fontSize: '14px' }}
            >
              Play instantly in your browser. No downloads. Choose a plan that fits your playstyle.
            </Text>
            <Button
              size="sm"
              h={8}
              px={4}
              borderRadius="md"
              bg="slate.900"
              color="white"
              fontWeight="500"
              fontSize="13px"
              _hover={{ bg: 'slate.800' }}
              onClick={() => document.getElementById('categories')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Browse games
            </Button>
          </VStack>
        </Container>
      </Box>

      {/* Categories Section */}
      <Box id="categories" py={10} px={4} scrollMarginTop={60} bg="slate.50" borderTopWidth="1px" borderColor="gray.100">
        <Container maxW="7xl">
          <VStack align="stretch" gap={5}>
            <VStack align="flex-start" gap={1}>
              <Text
                fontWeight="600"
                color="slate.500"
                textTransform="uppercase"
                letterSpacing="wider"
                style={{ fontSize: '11px' }}
              >
                Browse
              </Text>
              <Heading fontSize="xl" fontWeight="700" color="slate.900" style={{ fontSize: '1.125rem' }}>
                Game Categories
              </Heading>
            </VStack>
            <CategoryFilter activeCategory={activeCategory} onSelect={setActiveCategory} />
            <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} gap={5}>
              {filteredGames.map((game) => (
                <GameCard
                  key={game.id}
                  game={game}
                  onSelect={() => navigate(`/game/${game.id}`)}
                />
              ))}
            </SimpleGrid>
          </VStack>
        </Container>
      </Box>

      {/* Packages Section */}
      <Box id="packages" py={12} px={4} bg="white" borderTopWidth="1px" borderColor="gray.100">
        <Container maxW="7xl">
          <VStack align="stretch" gap={8}>
            <VStack align="center" gap={1} textAlign="center">
              <Text
                fontWeight="600"
                color="slate.500"
                textTransform="uppercase"
                letterSpacing="wider"
                style={{ fontSize: '11px' }}
              >
                Pricing
              </Text>
              <Heading fontSize="xl" fontWeight="700" color="slate.900" style={{ fontSize: '1.25rem' }}>
                Choose your plan
              </Heading>
              <Text fontSize="sm" color="gray.600" maxW="lg" style={{ fontSize: '13px' }}>
                Unlock more games and features. Cancel anytime.
              </Text>
            </VStack>
            <SimpleGrid columns={{ base: 1, md: 3 }} gap={8}>
              {PACKAGES.map((pkg) => (
                <PackageCard key={pkg.id} pkg={pkg} />
              ))}
            </SimpleGrid>
          </VStack>
        </Container>
      </Box>

      {/* Footer - Dark to bookend with header */}
      <Box py={5} px={4} bg="slate.900" borderTopWidth="1px" borderColor="whiteAlpha.10">
        <Container maxW="7xl">
          <Flex
            flexDirection={{ base: 'column', md: 'row' }}
            justifyContent="space-between"
            alignItems="center"
            gap={3}
          >
            <Text fontSize="xs" color="whiteAlpha.60" style={{ fontSize: '12px' }}>
              © {new Date().getFullYear()} Alt Enter. All rights reserved.
            </Text>
            <HStack gap={4}>
              <a href="#" style={{ fontSize: '12px', color: 'rgba(255,255,255,0.7)' }}>
                Terms
              </a>
              <a href="#" style={{ fontSize: '12px', color: 'rgba(255,255,255,0.7)' }}>
                Privacy
              </a>
              <a href="#" style={{ fontSize: '12px', color: 'rgba(255,255,255,0.7)' }}>
                Support
              </a>
            </HStack>
          </Flex>
        </Container>
      </Box>
    </Box>
  );
};
