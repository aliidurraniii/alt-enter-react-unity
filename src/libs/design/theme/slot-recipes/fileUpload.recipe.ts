import { defineSlotRecipe } from '@chakra-ui/react';

export const fileUploadRecipe = defineSlotRecipe({
  slots: ['root', 'dropzone', 'icon', 'label', 'helper', 'list'],

  base: {
    root: {
      width: 'full',
      alignItems: 'stretch',
      h: '120px',
    },
    dropzone: {
      border: '2px dashed',
      h: '130px',
      borderColor: 'border.fileUpload.outline',
      borderRadius: 'md',
      cursor: 'pointer',
      transition: 'all 0.2s',
      _hover: {
        bg: 'primary.50',
      },
      _dragging: {
        bg: 'primary.100',
      },
      py: '6',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      textAlign: 'center',
    },
    icon: {
      boxSize: 'sizes.fileUpload.icon',
      color: 'icon.fileUpload.default',
    },
    label: {
      fontSize: 'sm',
      fontWeight: 'bold',
      color: 'text.fileUpload.default',
    },
    helper: {
      fontSize: 'xs',
      color: 'slate.500',
    },
    list: {
      mt: '2',
    },
  },

  variants: {
    variant: {
      outline: {},
    },
  },

  defaultVariants: {
    variant: 'outline',
  },
});
