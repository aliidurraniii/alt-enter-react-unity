/**
 * Radio semantic tokens
 *
 * Usage: `borderColor="radio.border.filled"`, `color="radio.text.filled"`, etc.
 *
 * States: unchecked → checked → focus → disabled
 */
export const radioSemanticTokens = {
  bg: {
    filled: { value: '{colors.white}' },
    filledActive: { value: '{colors.primary.600}' },
    filledDisabled: { value: '{colors.slate.100}' },
  },

  border: {
    filled: { value: '{colors.slate.300}' },
    filledFocus: { value: '{colors.primary.600}' },
    filledActive: { value: '{colors.primary.600}' },
    filledDisabled: { value: '{colors.slate.300}' },
  },

  text: {
    filled: { value: '{colors.slate.800}' },
    filledDisabled: { value: '{colors.slate.400}' },
  },

  fontSizes: {
    sm: { value: '{fontSizes.sm}' },
    md: { value: '{fontSizes.md}' },
    lg: { value: '{fontSizes.lg}' },
  },

  fontWeights: {
    normal: { value: '{fontWeights.normal}' },
  },
};
