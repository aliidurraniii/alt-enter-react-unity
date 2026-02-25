/**
 * Select semantic tokens
 *
 * Usage: `bg="select.bg.outline"`, `borderColor="select.border.outline"`, etc.
 *
 * Variants:
 * - outline: Standard bordered select
 * - subtle: Minimal styling
 *
 * States: default → open → hover (dropdown item)
 */
export const selectSemanticTokens = {
  bg: {
    outline: { value: '{colors.white}' },
    subtle: { value: '{colors.white}' },
    contentHover: { value: '{colors.slate.100}' },
  },

  border: {
    outline: { value: '{colors.slate.200}' },
    outlineOpen: { value: '{colors.primary.600}' },
    outlineFocus: { value: '{colors.primary.600}' },
    outlineSelected: { value: '{colors.primary.600}' },
    invalid: { value: '{colors.red.500}' },
    invalidFocus: { value: '{colors.red.500}' },
    subtle: { value: '{colors.slate.200}' },
    subtleOpen: { value: '{colors.primary.600}' },
    subtleSelected: { value: '{colors.primary.600}' },
    content: { value: '{colors.slate.200}' },
  },

  text: {
    outline: { value: '{colors.slate.800}' },
    subtle: { value: '{colors.slate.800}' },
    placeholder: { value: '{colors.slate.500}' },
  },

  fontSizes: {
    xs: { value: '{fontSizes.xs}' },
    sm: { value: '{fontSizes.sm}' },
    md: { value: '{fontSizes.md}' },
    lg: { value: '{fontSizes.lg}' },
    xl: { value: '{fontSizes.xl}' },
  },

  fontWeights: {
    normal: { value: '{fontWeights.normal}' },
    medium: { value: '{fontWeights.medium}' },
    bold: { value: '{fontWeights.bold}' },
  },

  radii: {
    sm: { value: '{radii.sm}' },
    md: { value: '{radii.md}' },
    outline: { value: '{radii.sm}' },
    subtle: { value: '{radii.sm}' },
    content: { value: '{radii.md}' },
  },
};
