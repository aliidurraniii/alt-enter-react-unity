/**
 * Textarea semantic tokens
 *
 * Usage: `bg="textarea.bg.default"`, `borderColor="textarea.border.default"`, etc.
 *
 * States: default → focus → disabled → error
 */
export const textareaSemanticTokens = {
  bg: {
    default: { value: '{colors.white}' },
    disabled: { value: '{colors.slate.100}' },
  },

  text: {
    default: { value: '{colors.slate.800}' },
    placeholder: { value: '{colors.slate.500}' },
    disabled: { value: '{colors.slate.400}' },
  },

  border: {
    default: { value: '{colors.slate.200}' },
    focus: { value: '{colors.primary.600}' },
    error: { value: '{colors.red.500}' },
    disabled: { value: '{colors.slate.200}' },
  },

  fontSizes: {
    sm: { value: '{fontSizes.sm}' },
    md: { value: '{fontSizes.md}' },
  },

  fontWeights: {
    default: { value: '{fontWeights.normal}' },
  },
};
