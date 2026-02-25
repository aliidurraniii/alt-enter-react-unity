/**
 * Link semantic tokens
 *
 * Usage: `color="link.text.default"`, `color="link.text.hover"`, etc.
 *
 * States: default → hover → visited → active
 *
 * Use for: inline links, navigation, breadcrumbs
 */
export const linkSemanticTokens = {
  text: {
    default: { value: '{colors.primary.600}' },
    hover: { value: '{colors.primary.700}' },
    visited: { value: '{colors.violet.600}' },
    muted: { value: '{colors.slate.500}' },
    mutedHover: { value: '{colors.slate.700}' },
    // Legacy
    blue: { value: '{colors.primary.600}' },
  },

  fontSizes: {
    xs: { value: '{fontSizes.xs}' },
    sm: { value: '{fontSizes.sm}' },
    md: { value: '{fontSizes.md}' },
    lg: { value: '{fontSizes.lg}' },
  },

  fontWeights: {
    normal: { value: '{fontWeights.normal}' },
    medium: { value: '{fontWeights.medium}' },
    bold: { value: '{fontWeights.bold}' },
  },
};
