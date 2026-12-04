export const colors = {
  background: '#070B14',
  backgroundAlt: '#0D1527',
  surface: '#162238',
  surfaceAlt: '#1E293B',
  border: '#2A3B58',
  borderFocus: '#38BDF8',
  primary: '#38BDF8',
  primaryDark: '#0284C7',
  accent: '#F59E0B',
  danger: '#F43F5E',
  success: '#10B981',
  text: '#F8FAFC',
  textMuted: '#94A3B8',
  dangerSoft: 'rgba(244, 63, 94, 0.2)',
  primarySoft: 'rgba(56, 189, 248, 0.2)',
  overlay: 'rgba(7, 11, 20, 0.85)',
  black: '#000000',
  white: '#FFFFFF',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
} as const;

export const radius = {
  sm: 8,
  md: 12,
  lg: 18,
  xl: 24,
  pill: 999,
} as const;

export const fontSize = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 20,
  xl: 26,
  xxl: 34,
  hero: 42,
} as const;

export const layout = {
  /** Lebar layar yang dianggap TV / layar besar. */
  tvBreakpoint: 1000,
} as const;

export type ColorName = keyof typeof colors;
