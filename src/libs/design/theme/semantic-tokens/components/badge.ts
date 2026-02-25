/**
 * Badge semantic tokens
 *
 * Usage: `bg="badge.bg.outline"`, `color="badge.text.outline"`, etc.
 *
 * Variants:
 * - outline: Bordered badge (roles, tags, status)
 * - solid: Filled badge
 * - subtle: Soft background
 *
 * Use for: role labels, status pills, tags, categories
 */
export const badgeSemanticTokens = {
  bg: {
    outline: { value: '{colors.primary.100}' },
    solid: { value: '{colors.primary.600}' },
    subtle: { value: '{colors.slate.100}' },
    success: { value: '{colors.teal.100}' },
    warning: { value: '{colors.violet.100}' },
    error: { value: '{colors.red.100}' },
  },

  text: {
    outline: { value: '{colors.primary.700}' },
    solid: { value: '{colors.white}' },
    subtle: { value: '{colors.slate.600}' },
    success: { value: '{colors.teal.700}' },
    warning: { value: '{colors.violet.700}' },
    error: { value: '{colors.red.700}' },
  },

  border: {
    outline: { value: '{colors.primary.300}' },
    subtle: { value: '{colors.slate.200}' },
    success: { value: '{colors.teal.300}' },
    warning: { value: '{colors.violet.300}' },
    error: { value: '{colors.red.300}' },
  },

  radii: {
    sm: { value: '{radii.sm}' },
    md: { value: '{radii.md}' },
    full: { value: '{radii.full}' },
    outline: { value: '{radii.full}' },
  },

  fontSizes: {
    xs: { value: '{fontSizes.xs}' },
    sm: { value: '{fontSizes.sm}' },
  },

  fontWeights: {
    normal: { value: '{fontWeights.normal}' },
    medium: { value: '{fontWeights.medium}' },
  },
};
