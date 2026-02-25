/**
 * Heading semantic tokens
 *
 * Usage: `color="heading.text.primary"`, `fontSize="heading.fontSizes.xl"`, etc.
 *
 * Use for: page titles, section titles, card headers
 *
 * Sizes: sm → md → lg → xl → 2xl → 3xl → 4xl → 5xl → 6xl
 */
export const headingSemanticTokens = {
  text: {
    primary: { value: '{colors.slate.800}' },
    secondary: { value: '{colors.slate.700}' },
    muted: { value: '{colors.slate.500}' },
    brand: { value: '{colors.primary.600}' },
    white: { value: '{colors.white}' },
    black: { value: '{colors.black}' },
    // Legacy aliases
    blue: { value: '{colors.primary.600}' },
  },

  fontSizes: {
    sm: { value: '{fontSizes.sm}' },
    md: { value: '{fontSizes.md}' },
    lg: { value: '{fontSizes.lg}' },
    xl: { value: '{fontSizes.xl}' },
    '2xl': { value: '{fontSizes.2xl}' },
    '3xl': { value: '{fontSizes.3xl}' },
    '4xl': { value: '{fontSizes.4xl}' },
    '5xl': { value: '{fontSizes.5xl}' },
    '6xl': { value: '{fontSizes.6xl}' },
  },

  fontWeights: {
    normal: { value: '{fontWeights.normal}' },
    medium: { value: '{fontWeights.medium}' },
    bold: { value: '{fontWeights.bold}' },
  },
};
