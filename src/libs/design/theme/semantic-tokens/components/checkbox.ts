/**
 * Checkbox semantic tokens
 *
 * Usage: `borderColor="checkbox.border.outline"`, `bg="checkbox.bg.checked"`, etc.
 *
 * States: unchecked → checked → indeterminate → focus → disabled
 */
export const checkboxSemanticTokens = {
  bg: {
    unchecked: { value: 'transparent' },
    checked: { value: '{colors.primary.600}' },
    disabled: { value: '{colors.slate.200}' },
  },

  border: {
    outline: { value: '{colors.slate.300}' },
    outlineFocus: { value: '{colors.primary.600}' },
    checked: { value: '{colors.primary.600}' },
    disabled: { value: '{colors.slate.300}' },
  },

  text: {
    label: { value: '{colors.slate.700}' },
    labelDisabled: { value: '{colors.slate.400}' },
  },

  radii: {
    outline: { value: '{radii.xs}' },
  },
};
