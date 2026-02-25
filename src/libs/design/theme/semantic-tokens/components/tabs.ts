/**
 * Tabs semantic tokens
 *
 * Usage: `bg="tabs.bg.enclosed"`, `color="tabs.text.enclosed"`, etc.
 *
 * Variants:
 * - enclosed: Tabs in a container (line, pill)
 * - underline: Bottom border indicator
 *
 * States: default → active → hover
 */
export const tabsSemanticTokens = {
  bg: {
    enclosed: { value: 'transparent' },
    enclosedActive: { value: '{colors.primary.600}' },
    enclosedHover: { value: '{colors.slate.100}' },
  },

  text: {
    enclosed: { value: '{colors.slate.600}' },
    enclosedActive: { value: '{colors.white}' },
    enclosedHover: { value: '{colors.slate.800}' },
  },

  border: {
    enclosed: { value: '{colors.slate.200}' },
    enclosedActive: { value: '{colors.primary.600}' },
    underline: { value: '{colors.slate.200}' },
    underlineActive: { value: '{colors.primary.600}' },
  },

  fontSizes: {
    sm: { value: '{fontSizes.sm}' },
    md: { value: '{fontSizes.md}' },
    lg: { value: '{fontSizes.lg}' },
  },

  fontWeights: {
    normal: { value: '{fontWeights.normal}' },
    medium: { value: '{fontWeights.medium}' },
    bold: { value: '{fontWeights.bold}' },
  },

  radii: {
    enclosed: { value: '{radii.md}' },
  },
};
