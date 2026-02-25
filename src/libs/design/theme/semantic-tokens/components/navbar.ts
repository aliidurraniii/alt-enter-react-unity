/**
 * Navbar semantic tokens
 *
 * Usage: `bg="navbar.bg.plain"`, `borderColor="navbar.border.subtle"`, etc.
 *
 * Variants:
 * - plain: White navbar
 * - subtle: Light gray
 * - surface: Darker, elevated
 *
 * Use for: app header, sidebar, top nav
 */
export const navbarSemanticTokens = {
  bg: {
    plain: { value: '{colors.white}' },
    subtle: { value: '{colors.slate.100}' },
    surface: { value: '{colors.slate.200}' },
    dark: { value: '{colors.slate.900}' },
  },

  text: {
    default: { value: '{colors.slate.800}' },
    muted: { value: '{colors.slate.500}' },
    onDark: { value: '{colors.white}' },
    onDarkMuted: { value: 'rgba(255,255,255,0.7)' },
  },

  border: {
    plain: { value: '{colors.slate.200}' },
    subtle: { value: '{colors.slate.200}' },
    surface: { value: '{colors.slate.300}' },
  },

  radii: {
    sm: { value: '{radii.sm}' },
    md: { value: '{radii.md}' },
    sidebar: { value: '{radii.xl}' },
  },
};
