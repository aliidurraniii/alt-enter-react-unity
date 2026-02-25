// Base color scales — change shades to customize
const teal = {
  50: { value: '#f0fdfa' },
  100: { value: '#ccfbf1' },
  200: { value: '#99f6e4' },
  300: { value: '#5eead4' },
  400: { value: '#2dd4bf' },
  500: { value: '#14b8a6' },
  600: { value: '#0d9488' },
  700: { value: '#0f766e' },
  800: { value: '#115e59' },
  900: { value: '#134e4a' },
};

const cyan = {
  50: { value: '#ecfeff' },
  100: { value: '#cffafe' },
  200: { value: '#a5f3fc' },
  300: { value: '#67e8f9' },
  400: { value: '#22d3ee' },
  500: { value: '#06b6d4' },
  600: { value: '#0891b2' },
  700: { value: '#0e7490' },
  800: { value: '#155e75' },
  900: { value: '#164e63' },
};

const slate = {
  50: { value: '#f8fafc' },
  100: { value: '#f1f5f9' },
  200: { value: '#e2e8f0' },
  300: { value: '#cbd5e1' },
  400: { value: '#94a3b8' },
  500: { value: '#64748b' },
  600: { value: '#475569' },
  700: { value: '#334155' },
  800: { value: '#1e293b' },
  900: { value: '#0f172a' },
};

const violet = {
  50: { value: '#f5f3ff' },
  100: { value: '#ede9fe' },
  200: { value: '#ddd6fe' },
  300: { value: '#c4b5fd' },
  400: { value: '#a78bfa' },
  500: { value: '#8b5cf6' },
  600: { value: '#7c3aed' },
  700: { value: '#6d28d9' },
  800: { value: '#5b21b6' },
  900: { value: '#4c1d95' },
};

const indigo = {
  500: { value: '#6366f1' },
  600: { value: '#4338ca' },
};

const red = {
  50: { value: '#fef2f2' },
  100: { value: '#fee2e2' },
  200: { value: '#fecaca' },
  500: { value: '#ef4444' },
  600: { value: '#dc2626' },
  700: { value: '#b91c1c' },
};

const blue = {
  50: { value: '#F5FAFF' },
  100: { value: '#EBF5FF' },
  200: { value: '#D7EDFF' },
  300: { value: '#A3C7FF' },
  400: { value: '#7BA9FF' },
  500: { value: '#496CF6' },
  600: { value: '#0066E6' },
  700: { value: '#0056CC' },
  800: { value: '#0047B3' },
  900: { value: '#022157' },
};

const gray = {
  100: { value: '#F5F5F5' },
  200: { value: '#EBEBEB' },
  400: { value: '#CCCCCC' },
  500: { value: '#BFBFBF' },
  600: { value: '#9E9E9E' },
  700: { value: '#717D94' },
  800: { value: '#6D6D6D' },
  900: { value: '#3C3C3C' },
};

// Semantic scales — set these to rebrand (e.g. primary = teal, or primary = blue)
export const colors = {
  primary: teal,
  secondary: cyan,
  tertiary: indigo,

  teal,
  cyan,
  slate,
  violet,
  indigo,
  red,
  blue,
  gray,

  black: { value: '#1D1D1F' },
  white: { value: '#FFFFFF' },

  success: {
    dark: { value: '#198A1F' },
    light: { value: '#D9F9DA' },
  },

  status: {
    success: { value: '#00B373' },
    error: { value: '#E64545' },
    warning: { value: '#D8CA00' },
    info: { value: '#003899' },
  },

  gradients: {
    brand: { value: 'linear-gradient(135deg, #0d9488 0%, #0891b2 100%)' },
    sidebar: { value: 'linear-gradient(180deg, #1b2d2b 0%, #0f172a 100%)' },
    dialog: { value: 'linear-gradient(90deg, #252C7C4D 16.56%, #1418354D 99.78%)' },
  },
};
