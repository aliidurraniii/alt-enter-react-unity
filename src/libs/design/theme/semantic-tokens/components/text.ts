/**
 * Text semantic tokens
 *
 * Usage: `color="text.primary"`, `fontSize="text.fontSizes.sm"`, etc.
 *
 * Hierarchy:
 * - heading: Page/section titles (slate.800)
 * - subheading: Labels, captions (slate.700)
 * - body: Default content (slate.600)
 * - muted: Placeholders, hints (slate.500)
 *
 * Semantic colors:
 * - primary: Brand accent
 * - success, error, warning: Status
 */
export const textSemanticTokens = {
  text: {
    // Hierarchy (use these for consistent typography)
    heading: { value: '{colors.slate.800}' },
    subheading: { value: '{colors.slate.700}' },
    body: { value: '{colors.slate.600}' },
    muted: { value: '{colors.slate.500}' },
    disabled: { value: '{colors.slate.400}' },

    // Primary brand
    primary: {
      blue: { value: '{colors.primary.600}' },
      black: { value: '{colors.black}' },
      white: { value: '{colors.white}' },
    },

    // Secondary accent
    secondary: {
      green: { value: '{colors.status.success}' },
      blue: { value: '{colors.secondary.600}' },
      red: { value: '{colors.red.600}' },
      yellow: { value: '{colors.status.warning}' },
    },

    // Tertiary (soft fills)
    tertiary: {
      lightGreen: { value: '{colors.teal.200}' },
      lightBlue: { value: '{colors.blue.400}' },
      lightRed: { value: '{colors.red.200}' },
      lightYellow: { value: '{colors.violet.200}' },
    },

    // Gray scale (for custom use)
    gray: {
      '900': { value: '{colors.slate.900}' },
      '800': { value: '{colors.slate.800}' },
      '600': { value: '{colors.slate.600}' },
      '500': { value: '{colors.slate.500}' },
      '400': { value: '{colors.slate.400}' },
      '200': { value: '{colors.slate.200}' },
      '100': { value: '{colors.slate.100}' },
    },

    // Status
    status: {
      success: { value: '{colors.status.success}' },
      error: { value: '{colors.status.error}' },
      warning: { value: '{colors.status.warning}' },
      info: { value: '{colors.status.info}' },
    },
  },

  fontSizes: {
    xxs: { value: '{fontSizes.xxs}' },
    xs: { value: '{fontSizes.xs}' },
    sm: { value: '{fontSizes.sm}' },
    md: { value: '{fontSizes.md}' },
    lg: { value: '{fontSizes.lg}' },
    xl: { value: '{fontSizes.xl}' },
    '2xl': { value: '{fontSizes.2xl}' },
  },

  fontWeights: {
    normal: { value: '{fontWeights.normal}' },
    medium: { value: '{fontWeights.medium}' },
    bold: { value: '{fontWeights.bold}' },
  },
};
