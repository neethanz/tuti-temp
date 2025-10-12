# TutiPay Theme System

This directory contains the theme configuration for the TutiPay app, inspired by modern payment apps with a clean, professional design.

## Color Palette

### Primary Colors
- **Primary**: `#3B82F6` (Blue 500) - Main brand color
- **Primary Dark**: `#2563EB` (Blue 600) - For hover states and emphasis
- **Secondary**: `#9333EA` (Purple 600) - Accent color used in gradients

### Background Colors
- **Background**: `#FFFFFF` (White) - Main background
- **Background Secondary**: `#F9FAFB` (Gray 50) - Subtle background for screens
- **Background Tertiary**: `#F3F4F6` (Gray 100) - For cards and elevated surfaces

### Text Colors
- **Text Primary**: `#111827` (Gray 900) - Main text
- **Text Secondary**: `#6B7280` (Gray 500) - Secondary text
- **Text Tertiary**: `#9CA3AF` (Gray 400) - Placeholder text

### Status Colors
- **Success**: `#10B981` (Green 500)
- **Error**: `#EF4444` (Red 500)
- **Warning**: `#F59E0B` (Amber 500)
- **Info**: `#3B82F6` (Blue 500)

### Category Colors
Each category has a main color and a light variant for backgrounds:
- Orange, Green, Purple, Red, Yellow, Pink, Indigo

## Gradients

- **Primary Gradient**: Blue to Purple (`['#3B82F6', '#9333EA']`)
- Used for: Logo, balance cards, primary buttons

## Spacing System

- **xs**: 4px
- **sm**: 8px
- **md**: 12px
- **lg**: 16px
- **xl**: 20px
- **xxl**: 24px
- **xxxl**: 32px
- **huge**: 40px
- **massive**: 48px

## Border Radius

- **sm**: 8px - Small elements
- **md**: 12px - Standard cards and buttons
- **lg**: 16px - Large cards
- **xl**: 20px - Hero elements
- **xxl**: 24px - Extra large elements
- **full**: 9999px - Circular elements

## Typography

### Font Sizes
- **xs**: 12px
- **sm**: 14px
- **base**: 16px
- **lg**: 18px
- **xl**: 20px
- **xxl**: 24px
- **xxxl**: 28px
- **huge**: 32px
- **massive**: 36px

### Font Weights
- **normal**: 400
- **medium**: 500
- **semibold**: 600
- **bold**: 700
- **extrabold**: 800

## Shadows

Four levels of elevation:
- **sm**: Subtle shadow for hovering elements
- **md**: Standard shadow for cards
- **lg**: Prominent shadow for elevated cards
- **xl**: Deep shadow for modals and overlays

## Usage

Import the theme in your components:

```typescript
import { colors, spacing, borderRadius, fontSize, fontWeight, shadows } from '../theme';

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.background,
    padding: spacing.lg,
    borderRadius: borderRadius.md,
    ...shadows.md,
  },
  title: {
    fontSize: fontSize.xl,
    fontWeight: fontWeight.bold,
    color: colors.textPrimary,
  },
});
```

## Design Principles

1. **Consistent Spacing**: Use the spacing system for all margins and paddings
2. **Hierarchy**: Use font sizes and weights to create visual hierarchy
3. **Rounded Corners**: All elements have rounded corners for a friendly feel
4. **Shadows**: Use shadows to create depth and elevation
5. **Gradients**: Use gradients sparingly for emphasis and brand elements
6. **Color Semantics**: Use semantic colors (success, error, warning) consistently
