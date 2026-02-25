/**
 * Input semantic tokens
 *
 * Usage: `bg="input.bg.outline"`, `borderColor="input.border.outline"`, etc.
 *
 * Variants:
 * - outline: Standard bordered input (default)
 * - search: Search bar style
 *
 * States: default → focus → disabled → error
 */
export const inputSemanticTokens = {
  bg: {
    outline: { value: '{colors.white}' },
    outlineFocus: { value: '{colors.white}' },
    outlineDisabled: { value: '{colors.slate.100}' },
    search: { value: '{colors.white}' },
  },

  text: {
    outline: { value: '{colors.slate.800}' },
    outlinePlaceholder: { value: '{colors.slate.500}' },
    outlineDisabled: { value: '{colors.slate.400}' },
    search: { value: '{colors.slate.800}' },
    searchPlaceholder: { value: '{colors.slate.500}' },
  },

  border: {
    outline: { value: '{colors.slate.200}' },
    outlineFocus: { value: '{colors.primary.600}' },
    outlineError: { value: '{colors.red.500}' },
    outlineDisabled: { value: '{colors.slate.200}' },
    search: { value: '{colors.slate.200}' },
    searchBottom: { value: '{colors.primary.600}' },
  },

  fontSizes: {
    xs: { value: '{fontSizes.xs}' },
    sm: { value: '{fontSizes.sm}' },
    md: { value: '{fontSizes.md}' },
    lg: { value: '{fontSizes.lg}' },
  },

  radii: {
    sm: { value: '{radii.sm}' },
    md: { value: '{radii.md}' },
    outline: { value: '{radii.md}' },
    search: { value: '{radii.lg}' },
  },

  fontWeights: {
    normal: { value: '{fontWeights.normal}' },
  },
};
