import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { Box, Button, HStack, Text, VStack } from '@libs/design';
import { ArrowLeft, Play } from 'lucide-react';
import { GAMES } from '../data';

export const GameDetail = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { gameId } = useParams<{ gameId: string }>();
  const game = gameId ? GAMES.find((g) => g.id === gameId) : null;

  const isInDashboard = location.pathname.startsWith('/dashboard');
  const backToGames = isInDashboard ? '/dashboard/games' : '/game';

  if (!game) {
    navigate(isInDashboard ? '/dashboard/games' : '/game', { replace: true });
    return null;
  }

  const startPlaying = () => navigate(`/play/${game.id}`);

  return (
    <Box minH="100vh" bg="slate.50" p={6}>
      <Box maxW="3xl" mx="auto">
        <VStack align="stretch" gap={6}>
          <Button
            variant="ghost"
            size="sm"
            alignSelf="flex-start"
            color="slate.600"
            _hover={{ bg: 'slate.100', color: 'slate.800' }}
            onClick={() => navigate(backToGames)}
          >
            <HStack gap={2}>
              <ArrowLeft size={16} />
              <span>Back to games</span>
            </HStack>
          </Button>

          <Box
            borderRadius="lg"
            bg="white"
            borderWidth="1px"
            borderColor="slate.200"
            boxShadow="card"
            overflow="hidden"
          >
            <Box
              w="full"
              aspectRatio="16/9"
              bg="slate.100"
              display="flex"
              alignItems="center"
              justifyContent="center"
              p={8}
            >
              <img
                src={game.thumbnail}
                alt={game.name}
                style={{ maxWidth: '50%', maxHeight: '50%', objectFit: 'contain' }}
              />
            </Box>
            <VStack align="stretch" p={6} gap={4}>
              <Text fontSize="xl" fontWeight="600" color="slate.800" letterSpacing="-0.02em">
                {game.name}
              </Text>
              <Text fontSize="sm" color="slate.600" lineHeight="tall">
                {game.description}
              </Text>
              <HStack gap={3} pt={2}>
                <Button
                  size="md"
                  bg="primary.600"
                  color="white"
                  fontWeight="600"
                  _hover={{ bg: 'primary.700', transform: 'translateY(-1px)' }}
                  _active={{ transform: 'translateY(0)' }}
                  transition="all 0.2s"
                  boxShadow="md"
                  onClick={startPlaying}
                >
                  <HStack gap={2}>
                    <Play size={20} />
                    <span>Play now</span>
                  </HStack>
                </Button>
                <Button
                  variant="outline"
                  size="md"
                  borderColor="slate.200"
                  color="slate.600"
                  _hover={{ bg: 'slate.50' }}
                  onClick={() => navigate(backToGames)}
                >
                  Back to list
                </Button>
              </HStack>
            </VStack>
          </Box>
        </VStack>
      </Box>
    </Box>
  );
};
