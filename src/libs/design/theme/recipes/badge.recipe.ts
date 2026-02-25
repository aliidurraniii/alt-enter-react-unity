import { defineRecipe } from '@chakra-ui/react';

export const badgeRecipe = defineRecipe({
  base: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 'badge.medium',
    fontSize: 'badge.xs',
    px: 2,
    py: 0.5,
    borderRadius: 'badge.outline',
    borderWidth: '1px',
  },
  variants: {
    variant: {
      outline: {
        bg: 'bg.badge.outline',
        color: 'text.badge.outline',
        borderColor: 'border.badge.outline',
      },
      solid: {
        bg: 'bg.badge.solid',
        color: 'text.badge.solid',
        borderColor: 'transparent',
      },
      subtle: {
        bg: 'bg.badge.subtle',
        color: 'text.badge.subtle',
        borderColor: 'border.badge.subtle',
      },
      success: {
        bg: 'bg.badge.success',
        color: 'text.badge.success',
        borderColor: 'border.badge.success',
      },
      warning: {
        bg: 'bg.badge.warning',
        color: 'text.badge.warning',
        borderColor: 'border.badge.warning',
      },
      error: {
        bg: 'bg.badge.error',
        color: 'text.badge.error',
        borderColor: 'border.badge.error',
      },
    },
  },
  defaultVariants: {
    variant: 'outline',
  },
});
