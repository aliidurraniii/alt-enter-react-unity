/**
 * Steps semantic tokens
 *
 * Usage: bg.steps.* for inactive, indicator.steps.* for active
 */
export const stepsSemanticTokens = {
  bg: {
    inactiveBg: { value: '{colors.slate.200}' },
    inactiveText: { value: '{colors.slate.600}' },
    activeBg: { value: '{colors.primary.600}' },
    activeText: { value: '{colors.white}' },
  },
  indicator: {
    activeBg: { value: '{colors.primary.600}' },
    activeText: { value: '{colors.white}' },
  },
  color: {
    default: { value: '{colors.slate.300}' },
  },
};
