/**
 * Icon semantic tokens
 *
 * Usage: `color="icon.primary"`, `color="icon.muted"`, etc.
 *
 * Use for: icons next to text, standalone icons, decorative
 */
export const iconSemanticTokens = {
  color: {
    primary: { value: '{colors.primary.600}' },
    secondary: { value: '{colors.slate.700}' },
    tertiary: { value: '{colors.white}' },
    muted: { value: '{colors.slate.500}' },
    disabled: { value: '{colors.slate.400}' },
    success: { value: '{colors.status.success}' },
    error: { value: '{colors.red.600}' },
    warning: { value: '{colors.status.warning}' },
    // Legacy
    black: { value: '{colors.slate.800}' },
  },
};
