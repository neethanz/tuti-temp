export { colors, gradients } from './colors';
export { spacing, borderRadius, fontSize, fontWeight, shadows } from './spacing';

import { colors } from './colors';
import { spacing, borderRadius, fontSize, fontWeight, shadows } from './spacing';

export const theme = {
  colors,
  spacing,
  borderRadius,
  fontSize,
  fontWeight,
  shadows,
};

export type Theme = typeof theme;
