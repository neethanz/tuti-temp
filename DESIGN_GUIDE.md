# TutiPay Design Guide

## 🎨 Visual Design System

### Color Palette

#### Primary Colors
```
┌─────────────────────────────────────┐
│  Primary Blue    #3B82F6  ██████████│  Main brand color
│  Primary Dark    #2563EB  ██████████│  Hover states
│  Secondary       #9333EA  ██████████│  Accent color
└─────────────────────────────────────┘
```

#### Neutral Colors
```
┌─────────────────────────────────────┐
│  White           #FFFFFF  ██████████│  Cards, inputs
│  Gray 50         #F9FAFB  ██████████│  Screen background
│  Gray 100        #F3F4F6  ██████████│  Subtle backgrounds
│  Gray 500        #6B7280  ██████████│  Secondary text
│  Gray 900        #111827  ██████████│  Primary text
└─────────────────────────────────────┘
```

#### Status Colors
```
┌─────────────────────────────────────┐
│  Success         #10B981  ██████████│  Green
│  Error           #EF4444  ██████████│  Red
│  Warning         #F59E0B  ██████████│  Amber
└─────────────────────────────────────┘
```

#### Category Colors (for Quick Actions)
```
┌─────────────────────────────────────┐
│  Orange          #F97316  ██████████│  Food & Dining
│  Green           #10B981  ██████████│  Add Money
│  Purple          #9333EA  ██████████│  History
│  Indigo          #6366F1  ██████████│  Profile
└─────────────────────────────────────┘
```

---

## 📱 Screen Designs

### Authentication Screen (Login/Sign Up)

```
╔═══════════════════════════════════════╗
║                                       ║
║              🎨 Gradient Icon         ║
║              (Blue→Purple)            ║
║                   ₹                   ║
║                                       ║
║           Welcome Back                ║
║        Sign in to your account        ║
║                                       ║
║    ┌─────────────────────────────┐   ║
║    │ Email Address               │   ║
║    │ [user input]                │   ║
║    └─────────────────────────────┘   ║
║                                       ║
║    ┌─────────────────────────────┐   ║
║    │ Password                    │   ║
║    │ [user input]                │   ║
║    └─────────────────────────────┘   ║
║                                       ║
║    ┌─────────────────────────────┐   ║
║    │      Log In (Gradient)      │   ║
║    └─────────────────────────────┘   ║
║                                       ║
║           ─────── OR ───────          ║
║                                       ║
║    ┌─────────────────────────────┐   ║
║    │ G  Continue with Google     │   ║
║    └─────────────────────────────┘   ║
║                                       ║
║      Don't have an account?           ║
║            Sign Up                    ║
║                                       ║
╚═══════════════════════════════════════╝
```

**Features:**
- ✨ Gradient app icon (Blue to Purple)
- 🏷️ Floating labels on inputs
- 🎨 Gradient primary button
- 🔲 Outlined Google button
- 📝 Clean, minimalist design

---

### Home Screen (Dashboard)

```
╔═══════════════════════════════════════╗
║                                       ║
║  Good morning! 👋         🔔 (Badge) ║
║  [Username]                           ║
║                                       ║
║  ╔═══════════════════════════════╗   ║
║  ║  🎨 Gradient Balance Card     ║   ║
║  ║                               ║   ║
║  ║  Available Balance            ║   ║
║  ║  ₹1,234.56               💳   ║   ║
║  ╚═══════════════════════════════╝   ║
║                                       ║
║  Quick Actions                        ║
║  ┌────┐ ┌────┐ ┌────┐ ┌────┐        ║
║  │🍽️ │ │💰 │ │📜 │ │👤 │        ║
║  │Food│ │Add │ │Hist│ │Prof│        ║
║  └────┘ └────┘ └────┘ └────┘        ║
║                                       ║
║  Recent Orders              View All  ║
║  ┌─────────────────────────────┐     ║
║  │ 🍕  Veggie Pizza      ₹245  │     ║
║  │     2 days ago    [Complete]│     ║
║  └─────────────────────────────┘     ║
║  ┌─────────────────────────────┐     ║
║  │ 🍔  Burger Combo     ₹180   │     ║
║  │     5 days ago    [Complete]│     ║
║  └─────────────────────────────┘     ║
║                                       ║
║  ┌─────────────────────────────┐     ║
║  │        Sign Out             │     ║
║  └─────────────────────────────┘     ║
║                                       ║
╚═══════════════════════════════════════╝
```

**Features:**
- 👋 Personalized greeting
- 🔔 Notification bell with badge
- 💳 Gradient balance card
- 🎯 Quick action grid
- 📋 Recent orders with status badges
- 🎨 Consistent card design

---

## 🔤 Typography Scale

```
Massive    36px  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Huge       32px  ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
XXXL       28px  ━━━━━━━━━━━━━━━━━━━━━━━━━━━
XXL        24px  ━━━━━━━━━━━━━━━━━━━━━━━━
XL         20px  ━━━━━━━━━━━━━━━━━━━━━━
LG         18px  ━━━━━━━━━━━━━━━━━━━━
Base       16px  ━━━━━━━━━━━━━━━━━━
SM         14px  ━━━━━━━━━━━━━━━━
XS         12px  ━━━━━━━━━━━━━━
```

**Font Weights:**
- Normal: 400
- Medium: 500
- Semibold: 600
- Bold: 700
- Extrabold: 800

---

## 📏 Spacing System

```
XS      4px   ▪
SM      8px   ▪▪
MD      12px  ▪▪▪
LG      16px  ▪▪▪▪
XL      20px  ▪▪▪▪▪
XXL     24px  ▪▪▪▪▪▪
XXXL    32px  ▪▪▪▪▪▪▪▪
Huge    40px  ▪▪▪▪▪▪▪▪▪▪
Massive 48px  ▪▪▪▪▪▪▪▪▪▪▪▪
```

---

## 🔲 Border Radius

```
SM   8px   ╭─╮  Small buttons
           │ │
           ╰─╯

MD   12px  ╭──╮  Standard cards
           │  │
           ╰──╯

LG   16px  ╭───╮  Large cards
           │   │
           ╰───╯

XL   20px  ╭────╮  Hero elements
           │    │
           ╰────╯

Full 999px ●  Circular badges
```

---

## 🎭 Shadow Levels

```
SM    Subtle    ▔▔▔▔▔▔▔▔
                ▁▁▁▁▁▁▁▁  Hovering elements

MD    Standard  ▔▔▔▔▔▔▔▔
                ▂▂▂▂▂▂▂▂  Cards

LG    Prominent ▔▔▔▔▔▔▔▔
                ▃▃▃▃▃▃▃▃  Elevated cards

XL    Deep      ▔▔▔▔▔▔▔▔
                ▅▅▅▅▅▅▅▅  Modals
```

---

## 🎨 Component Examples

### Button Variants

```typescript
// Primary Button (with gradient)
<TouchableOpacity style={styles.primaryButton}>
  <LinearGradient colors={['#3B82F6', '#2563EB']}>
    <Text>Log In</Text>
  </LinearGradient>
</TouchableOpacity>

// Outlined Button
<TouchableOpacity style={styles.outlineButton}>
  <Text>Continue with Google</Text>
</TouchableOpacity>

// Danger Button
<TouchableOpacity style={styles.dangerButton}>
  <Text>Sign Out</Text>
</TouchableOpacity>
```

### Card Variants

```typescript
// Standard Card
<View style={styles.card}>
  {/* Content */}
</View>

// Gradient Card (Balance)
<TouchableOpacity style={styles.balanceCard}>
  <LinearGradient colors={['#3B82F6', '#9333EA']}>
    {/* Content */}
  </LinearGradient>
</TouchableOpacity>

// Order Card
<View style={styles.orderCard}>
  <View style={styles.orderIcon}>🍕</View>
  <View style={styles.orderInfo}>
    <Text>Order Name</Text>
    <Text>Date</Text>
  </View>
  <View style={styles.statusBadge}>
    <Text>Completed</Text>
  </View>
</View>
```

### Input Fields

```typescript
// Floating Label Input
<View style={styles.inputWrapper}>
  <TextInput style={styles.input} value={email} />
  <Text style={styles.floatingLabel}>Email Address</Text>
</View>
```

---

## 🎯 Design Principles

### 1. Consistency
- Use theme tokens for all spacing, colors, and typography
- Maintain consistent border radius across similar elements
- Apply shadows uniformly based on elevation level

### 2. Hierarchy
```
Primary Text (Gray 900, Bold)
  └─ Secondary Text (Gray 500, Medium)
      └─ Tertiary Text (Gray 400, Normal)
```

### 3. Touch Targets
- Minimum 44x44px for all interactive elements
- Use `activeOpacity={0.8}` for visual feedback
- Provide adequate spacing between touch targets

### 4. Color Usage
```
✓ Primary: Actions, links, focus states
✓ Secondary: Accents, gradients
✓ Success: Confirmations, completed states
✓ Error: Warnings, destructive actions
✓ Neutral: Text, backgrounds, borders
```

### 5. Gradients
Use gradients sparingly for emphasis:
- App logo/icon
- Balance/wallet cards
- Primary action buttons
- Special promotional banners

---

## 📐 Layout Guidelines

### Screen Padding
```
Horizontal: 20px (spacing.xl)
Vertical:   48px (spacing.massive)
```

### Section Spacing
```
Between sections: 24px (spacing.xxl)
Between elements: 16px (spacing.lg)
```

### Card Spacing
```
Padding:      16-24px (spacing.lg - spacing.xxl)
Margin:       12-16px (spacing.md - spacing.lg)
Border Radius: 12-16px (borderRadius.md - borderRadius.lg)
```

---

## 🚀 Implementation Checklist

### AuthScreen
- [✓] Gradient app icon
- [✓] Floating label inputs
- [✓] Gradient primary button
- [✓] OR divider
- [✓] Google sign-in button
- [✓] Sign in/up toggle

### HomeScreen
- [✓] Personalized header
- [✓] Notification bell with badge
- [✓] Gradient balance card
- [✓] Quick actions grid
- [✓] Recent orders section
- [✓] Status badges
- [✓] Sign out button

### Theme System
- [✓] Color palette
- [✓] Spacing scale
- [✓] Typography scale
- [✓] Shadow definitions
- [✓] Border radius scale

---

## 🎨 Gradient Definitions

```typescript
// Primary gradient (Blue to Purple)
colors={['#3B82F6', '#9333EA']}
start={{ x: 0, y: 0 }}
end={{ x: 1, y: 1 }}

// Success gradient
colors={['#10B981', '#059669']}

// Error gradient
colors={['#EF4444', '#DC2626']}
```

---

## 📱 Responsive Considerations

- All spacing uses theme tokens (no hardcoded values)
- Font sizes scale appropriately
- Touch targets are minimum 44x44px
- Cards have maximum widths for larger screens
- Grid layouts adapt to screen size

---

## 🎓 Best Practices

1. **Always import from theme**
   ```typescript
   import { colors, spacing, borderRadius, fontSize, fontWeight, shadows } from '../theme';
   ```

2. **Use consistent patterns**
   ```typescript
   // Good
   marginBottom: spacing.lg
   
   // Avoid
   marginBottom: 16
   ```

3. **Maintain accessibility**
   - Minimum contrast ratio 4.5:1 for text
   - Touch targets ≥ 44x44px
   - Readable font sizes (minimum 12px)

4. **Follow naming conventions**
   - Use semantic names (e.g., `textPrimary`, not `gray900`)
   - Group related styles together
   - Comment complex layouts

---

## 🔄 Migration Guide

### Old Style → New Style

```typescript
// Before
backgroundColor: '#007AFF'
padding: 16
borderRadius: 8
fontSize: 18

// After
backgroundColor: colors.primary
padding: spacing.lg
borderRadius: borderRadius.md
fontSize: fontSize.lg
```

---

This design guide ensures consistency across the entire TutiPay application while maintaining flexibility for future updates and feature additions.
