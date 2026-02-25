/**
 * Card semantic tokens
 *
 * Usage: `bg="card.solid"`, `borderColor="card.border.outline"`, etc.
 *
 * Variants:
 * - solid: Filled card (e.g. stat cards)
 * - subtle: White card with soft shadow
 * - outline: Bordered card, no fill
 *
 * Use for: stat cards, content cards, list items, panels
 */
export const cardSemanticTokens = {
  bg: {
    solid: { value: '{colors.slate.100}' },
    solidActive: { value: '{colors.primary.600}' },
    subtle: { value: '{colors.white}' },
    outline: { value: '{colors.white}' },
    elevated: { value: '{colors.white}' },
  },

  text: {
    label: { value: '{colors.slate.500}' },
    value: { value: '{colors.slate.800}' },
    body: { value: '{colors.slate.600}' },
    solidActive: { value: '{colors.white}' },
  },

  border: {
    default: { value: '{colors.slate.200}' },
    light: { value: '{colors.slate.100}' },
    solid: { value: '{colors.slate.100}' },
    solidActive: { value: '{colors.primary.600}' },
    subtle: { value: '{colors.slate.200}' },
    subtleHover: { value: '{colors.primary.600}' },
    outline: { value: '{colors.slate.200}' },
  },

  radii: {
    sm: { value: '{radii.md}' },
    md: { value: '{radii.lg}' },
    lg: { value: '{radii.xl}' },
    subtle: { value: '{radii.xl}' },
    outline: { value: '{radii.lg}' },
  },
};
