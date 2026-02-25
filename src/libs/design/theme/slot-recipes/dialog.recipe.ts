import { defineSlotRecipe } from '@chakra-ui/react';
import { dialogAnatomy } from '@chakra-ui/react/anatomy';

export const dialogSlotRecipe = defineSlotRecipe({
  slots: dialogAnatomy.keys(),

  base: {
    content: {
      bg: 'bg.dialog.content',
      borderRadius: 'dialog.md',
      p: 4,
      maxW: 'xl',
      mx: 10,
      position: 'relative',
    },
    body: {
      p: 4,
    },
    backdrop: {
      bg: 'blackAlpha.600',
    },
    closeTrigger: {
      position: 'absolute',
      bg: 'transparent',
      color: 'slate.600',
      _hover: {
        bg: 'transparent',
        color: 'slate.800',
      },
      _active: {
        bg: 'transparent',
        color: 'slate.800',
      },
      top: 4,
      right: 2,
    },
  },
});
