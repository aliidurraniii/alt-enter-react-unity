import { Play } from 'lucide-react';
import { Box, Text, VStack } from '@chakra-ui/react';
import type { GameConfig } from '../../types';
import { CATEGORIES } from '../../data';

type GameCardProps = {
  game: GameConfig;
  onSelect: (game: GameConfig) => void;
};

const getCategoryLabel = (id: string) => CATEGORIES.find((c) => c.id === id)?.label ?? id;

export const GameCard = ({ game, onSelect }: GameCardProps) => {
  return (
    <Box
      as="button"
      onClick={() => onSelect(game)}
      role="group"
      bg="white"
      borderRadius="2xl"
      borderWidth="1px"
      borderColor="slate.200"
      overflow="hidden"
      transition="all 0.25s"
      textAlign="left"
      w="full"
      boxShadow="0 2px 8px rgba(15, 23, 42, 0.04)"
      _hover={{
        borderColor: 'slate.900',
        transform: 'translateY(-6px)',
        boxShadow: '0 20px 40px -12px rgba(15, 23, 42, 0.15)',
      }}
    >
      <Box position="relative">
        <Box
          w="full"
          aspectRatio="16/10"
          bg="linear-gradient(135deg, var(--chakra-colors-slate-100) 0%, var(--chakra-colors-slate-200) 100%)"
          display="flex"
          alignItems="center"
          justifyContent="center"
          p={6}
        >
          <img
            src={game.thumbnail}
            alt={game.name}
            style={{ maxWidth: '60%', maxHeight: '60%', objectFit: 'contain' }}
          />
        </Box>
        <Box
          position="absolute"
          top={2}
          left={2}
          px={1.5}
          py={0.5}
          borderRadius="md"
          bg="slate.900"
          boxShadow="0 1px 4px rgba(15, 23, 42, 0.2)"
          fontWeight="500"
          color="white"
          style={{ fontSize: '11px' }}
        >
          {getCategoryLabel(game.category)}
        </Box>
        <Box
          position="absolute"
          bottom={2}
          right={2}
          w={8}
          h={8}
          borderRadius="full"
          bg="slate.900"
          display="flex"
          alignItems="center"
          justifyContent="center"
          opacity={0}
          transition="opacity 0.25s"
          _groupHover={{ opacity: 1 }}
        >
          <Play size={14} stroke="white" strokeWidth={2.5} fill="white" />
        </Box>
      </Box>
      <VStack align="stretch" p={3} gap={0.5}>
        <Text fontSize="sm" fontWeight="600" color="slate.900" style={{ fontSize: '14px' }}>
          {game.name}
        </Text>
        <Text fontSize="xs" color="gray.500" lineHeight="tall" lineClamp={2} style={{ fontSize: '12px' }}>
          {game.description}
        </Text>
      </VStack>
    </Box>
  );
};
