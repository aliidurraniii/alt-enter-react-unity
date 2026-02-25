/**
 * Section semantic tokens
 *
 * Usage: `bg="section.bg.subtle"`, `borderColor="section.border.plain"`, etc.
 *
 * Variants:
 * - plain: White background
 * - subtle: Light gray
 * - surface: Slightly darker
 *
 * Use for: page sections, containers, panels
 */
export const sectionSemanticTokens = {
  bg: {
    plain: { value: '{colors.white}' },
    subtle: { value: '{colors.slate.50}' },
    surface: { value: '{colors.slate.100}' },
  },

  border: {
    plain: { value: '{colors.slate.200}' },
    subtle: { value: '{colors.slate.200}' },
    surface: { value: '{colors.slate.300}' },
  },

  radii: {
    sm: { value: '{radii.sm}' },
    md: { value: '{radii.md}' },
    lg: { value: '{radii.lg}' },
    xl: { value: '{radii.xl}' },
    '2xl': { value: '{radii.2xl}' },
  },
};
