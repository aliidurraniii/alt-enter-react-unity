import { useNavigate } from 'react-router-dom';
import { Box, Button, Grid, HStack, Text, VStack } from '@libs/design';
import { Play } from 'lucide-react';
import { GAMES } from '../data';

export const GamePage = () => {
  const navigate = useNavigate();
  const openGameDetail = (gameId: string) => navigate(`/game/${gameId}`);

  return (
    <Box minH="100vh" bg="slate.50" p={6}>
      <Box maxW="7xl" mx="auto">
        <VStack align="stretch" gap={4}>
          <Box>
            <Text fontSize="lg" fontWeight="600" color="slate.800" letterSpacing="-0.02em">
              Games
            </Text>
            <Text fontSize="xs" color="slate.500" mt={1}>
              Play in your browser. No downloads required.
            </Text>
          </Box>

          <Grid templateColumns={{ base: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' }} gap={4}>
            {GAMES.map((game) => (
              <Box
                key={game.id}
                role="button"
                tabIndex={0}
                onClick={() => openGameDetail(game.id)}
                onKeyDown={(e) => e.key === 'Enter' && openGameDetail(game.id)}
                textAlign="left"
                w="full"
                borderRadius="lg"
                bg="white"
                borderWidth="1px"
                borderColor="slate.200"
                overflow="hidden"
                boxShadow="card"
                transition="border-color 0.2s, box-shadow 0.2s"
                _hover={{ borderColor: 'slate.300', boxShadow: 'md' }}
                cursor="pointer"
              >
                <Box
                  w="full"
                  aspectRatio="16/10"
                  bg="slate.100"
                  display="flex"
                  alignItems="center"
                  justifyContent="center"
                  p={4}
                >
                  <img
                    src={game.thumbnail}
                    alt={game.name}
                    style={{ maxWidth: '70%', maxHeight: '70%', objectFit: 'contain' }}
                  />
                </Box>
                <VStack align="stretch" p={4} gap={2}>
                  <Text fontSize="md" fontWeight="600" color="slate.800">
                    {game.name}
                  </Text>
                  <Text fontSize="sm" color="slate.500" lineClamp={2}>
                    {game.description}
                  </Text>
                  <Button
                    size="sm"
                    w="full"
                    bg="primary.600"
                    color="white"
                    fontWeight="500"
                    _hover={{ bg: 'primary.700' }}
                    onClick={(e) => {
                      e.stopPropagation();
                      openGameDetail(game.id);
                    }}
                  >
                    <HStack gap={2}>
                      <Play size={16} />
                      <span>Play</span>
                    </HStack>
                  </Button>
                </VStack>
              </Box>
            ))}
          </Grid>

          {GAMES.length === 0 && (
            <Box p={12} textAlign="center" borderRadius="lg" bg="white" borderWidth="1px" borderColor="slate.200">
              <Text fontSize="sm" color="slate.500">
                No games available yet.
              </Text>
            </Box>
          )}
        </VStack>
      </Box>
    </Box>
  );
};
