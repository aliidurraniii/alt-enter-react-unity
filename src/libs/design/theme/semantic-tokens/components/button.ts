/**
 * Button semantic tokens
 *
 * Usage: `bg="button.solid"`, `color="button.text.solid"`, etc.
 *
 * Variants:
 * - solid: Primary CTA (e.g. Submit, Save)
 * - outline: Secondary actions (e.g. Cancel)
 * - ghost: Tertiary/low emphasis
 * - subtle: Soft background variant
 *
 * States: default → hover → active → disabled
 */
export const buttonSemanticTokens = {
  bg: {
    // Solid (primary) variant
    solid: { value: '{colors.primary.600}' },
    solidHover: { value: '{colors.primary.700}' },
    solidActive: { value: '{colors.primary.700}' },
    solidDisabled: { value: '{colors.slate.200}' },

    // Outline variant
    outline: { value: 'transparent' },
    outlineHover: { value: '{colors.slate.100}' },
    outlineActive: { value: '{colors.slate.200}' },
    outlineDisabled: { value: 'transparent' },

    // Ghost variant
    ghost: { value: 'transparent' },
    ghostHover: { value: '{colors.slate.100}' },
    ghostActive: { value: '{colors.primary.100}' },

    // Subtle (soft filled) variant
    subtle: { value: '{colors.primary.100}' },
    subtleHover: { value: '{colors.primary.200}' },
    subtleActive: { value: '{colors.primary.300}' },

    // Danger variant
    danger: { value: '{colors.red.600}' },
    dangerHover: { value: '{colors.red.700}' },
    dangerActive: { value: '{colors.red.700}' },
  },

  text: {
    solid: { value: '{colors.white}' },
    solidHover: { value: '{colors.white}' },
    solidActive: { value: '{colors.white}' },
    solidDisabled: { value: '{colors.slate.400}' },

    outline: { value: '{colors.slate.700}' },
    outlineHover: { value: '{colors.slate.800}' },
    outlineActive: { value: '{colors.primary.600}' },
    outlineDisabled: { value: '{colors.slate.400}' },

    ghost: { value: '{colors.slate.700}' },
    ghostHover: { value: '{colors.slate.800}' },
    ghostActive: { value: '{colors.primary.600}' },

    subtle: { value: '{colors.primary.700}' },
    subtleHover: { value: '{colors.primary.800}' },

    danger: { value: '{colors.white}' },
  },

  border: {
    outline: { value: '{colors.slate.200}' },
    outlineHover: { value: '{colors.primary.600}' },
    outlineDisabled: { value: '{colors.slate.200}' },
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
    lg: { value: '{radii.lg}' },
    solid: { value: '{radii.xl}' },
  },

  fontWeights: {
    normal: { value: '{fontWeights.medium}' },
    bold: { value: '{fontWeights.bold}' },
  },
};
