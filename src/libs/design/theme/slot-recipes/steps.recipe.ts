import { defineSlotRecipe } from '@chakra-ui/react';

export const stepsRecipe = defineSlotRecipe({
  slots: ['root', 'list', 'item', 'indicator', 'separator', 'content'],

  base: {
    root: {
      width: 'full',
    },
    list: {
      width: 'full',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    item: {
      flex: 1,
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    },
    indicator: {
      border: 'none',
      boxSize: '40px',
      borderRadius: 'full',
      fontWeight: 'bold',
      fontSize: 'sm',
      zIndex: 1,
      bg: 'bg.steps.inactiveBg',
      color: 'bg.steps.inactiveText',
      '&[data-current]': {
        bg: 'indicator.steps.activeBg',
        color: 'indicator.steps.activeText',
      },
      '&[data-complete]': {
        bg: 'primary.600',
        color: 'primary.100',
      },
    },
    separator: {
      color: 'slate.200',
      position: 'absolute',
      height: '2px',
      bg: 'slate.200',
      width: '50%',
      left: '50%',
      top: '50%',
      transform: 'translateY(-50%)',
      zIndex: 0,
    },
    content: {
      display: 'none',
    },
  },
});
