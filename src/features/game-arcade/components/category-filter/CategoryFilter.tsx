import { Box, HStack } from '@chakra-ui/react';
import type { GameCategory } from '../../types';
import { CATEGORIES } from '../../data';

type CategoryFilterProps = {
  activeCategory: GameCategory;
  onSelect: (category: GameCategory) => void;
};

export const CategoryFilter = ({ activeCategory, onSelect }: CategoryFilterProps) => {
  return (
    <HStack
      gap={0}
      borderBottomWidth="1px"
      borderColor="slate.200"
      overflowX="auto"
    >
      {CATEGORIES.map((cat) => (
        <Box
          key={cat.id}
          as="button"
          onClick={() => onSelect(cat.id)}
          px={3}
          py={2}
          position="relative"
          whiteSpace="nowrap"
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            fontSize: '13px',
            fontWeight: 500,
            color: activeCategory === cat.id ? 'var(--chakra-colors-slate-900)' : 'var(--chakra-colors-slate-500)',
          }}
          _hover={{ color: 'slate.900' }}
        >
          {cat.label}
          {activeCategory === cat.id && (
            <Box
              position="absolute"
              bottom={0}
              left={0}
              right={0}
              h="2px"
              bg="slate.900"
              borderRadius="1px"
            />
          )}
        </Box>
      ))}
    </HStack>
  );
};
