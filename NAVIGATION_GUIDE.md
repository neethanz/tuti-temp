# 🧭 TutiPay Navigation Guide

## Overview

TutiPay now features a modern bottom tab navigation system with 4 main screens that appears after successful login.

## Navigation Flow

```
┌─────────────────────────────────────────┐
│          App Start                      │
└─────────────────┬───────────────────────┘
                  │
                  ▼
         ┌────────────────┐
         │  User Logged?  │
         └────────┬───────┘
                  │
         ┌────────┴────────┐
         │                 │
         ▼                 ▼
    ┌────────┐       ┌──────────────┐
    │  Auth  │       │  Bottom Tab  │
    │ Screen │       │  Navigator   │
    └────────┘       └──────┬───────┘
         │                  │
         │                  ▼
         │         ┌────────────────┐
         │         │ Home           │
         │         │ Transactions   │
         └────────►│ Pay            │
                   │ Profile        │
                   └────────────────┘
```

## 📱 Tab Navigation Structure

### 1. **Home Tab** 🏠
**Purpose**: Dashboard and overview
**Features**:
- Personalized greeting
- Balance card with gradient
- Quick action buttons
- Recent orders
- Notification bell

### 2. **Transactions Tab** 📋
**Purpose**: Transaction history
**Features**:
- List of all transactions
- Credit/Debit indicators
- Transaction status badges
- Date and amount details
- Search and filter (coming soon)

### 3. **Pay Tab** 💳
**Purpose**: Make payments
**Features**:
- Multiple payment methods (QR, UPI, Wallet, Card)
- Amount input
- Quick amount buttons (₹100, ₹200, ₹500, ₹1000)
- Payment confirmation
- Payment gradient button

### 4. **Profile Tab** 👤
**Purpose**: User settings and account
**Features**:
- User avatar and info
- Settings menu
- Security options
- Help & support
- Sign out button

---

## 🎨 Tab Bar Design

The bottom tab bar features:
- **Floating Design**: Elevated with shadow
- **Rounded Corners**: 16px border radius
- **Active State**: Highlighted icon with background
- **Smooth Animations**: Scale transform on active
- **Modern Icons**: Simple dot indicators
- **Safe Area**: Positioned above bottom safe area

```
┌──────────────────────────────────────────┐
│                                          │
│            Screen Content                │
│                                          │
└──────────────────────────────────────────┘
                    ▲
                    │ 16px spacing
                    ▼
┌──────────────────────────────────────────┐
│  🏠      📋      💳      👤              │
│ Home  Trans    Pay   Profile            │
└──────────────────────────────────────────┘
```

---

## 📂 File Structure

```
src/
├── navigation/
│   └── MainTabNavigator.tsx   ⭐ NEW
├── screens/
│   ├── AuthScreen.tsx         (existing)
│   ├── HomeScreen.tsx          (existing)
│   ├── TransactionsScreen.tsx ⭐ NEW
│   ├── PayScreen.tsx          ⭐ NEW
│   └── ProfileScreen.tsx      ⭐ NEW
└── contexts/
    └── AuthContext.tsx         (existing)
```

---

## 🔧 Implementation Details

### Dependencies Installed
```bash
✓ @react-navigation/native
✓ @react-navigation/bottom-tabs
✓ react-native-screens
✓ react-native-safe-area-context
```

### MainTabNavigator Component

```typescript
<Tab.Navigator
  screenOptions={{
    headerShown: false,
    tabBarStyle: styles.tabBar,
    tabBarActiveTintColor: colors.primary,
    tabBarInactiveTintColor: colors.textSecondary,
  }}
>
  <Tab.Screen name="Home" component={HomeScreen} />
  <Tab.Screen name="Transactions" component={TransactionsScreen} />
  <Tab.Screen name="Pay" component={PayScreen} />
  <Tab.Screen name="Profile" component={ProfileScreen} />
</Tab.Navigator>
```

### App.tsx Integration

```typescript
function AppContent() {
  const { user, loading } = useAuth();
  
  if (loading) return <LoadingScreen />;
  
  return (
    <NavigationContainer>
      {user ? <MainTabNavigator /> : <AuthScreen />}
    </NavigationContainer>
  );
}
```

---

## 🎯 Screen Features

### TransactionsScreen
```typescript
Features:
- Transaction list with icons
- Credit/Debit color coding (Green/Red)
- Status badges
- Date formatting
- Amount display with ₹ symbol
```

### PayScreen
```typescript
Features:
- 4 payment methods (QR, UPI, Wallet, Card)
- Amount input with ₹ symbol
- Quick amount buttons
- Payment button with gradient
- Active state highlighting
```

### ProfileScreen
```typescript
Features:
- User avatar with initial
- Email display
- 6 menu items
- Sign out button
- App version
```

---

## 🎨 Tab Bar Styling

```typescript
const styles = StyleSheet.create({
  tabBar: {
    position: 'absolute',
    bottom: 16px,
    left: 16px,
    right: 16px,
    height: 64,
    backgroundColor: colors.background,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.1,
    shadowRadius: 16,
  },
});
```

---

## 🚀 Usage

### Navigate Between Tabs
Users can tap on any tab icon to switch between screens.

### Access from Any Screen
```typescript
import { useNavigation } from '@react-navigation/native';

const navigation = useNavigation();
navigation.navigate('Pay'); // Navigate to Pay screen
```

---

## 📋 Tab Navigation Props

Each tab screen can access navigation props:

```typescript
type Props = {
  navigation: any;
  route: any;
};

export const MyScreen: React.FC<Props> = ({ navigation, route }) => {
  // Access navigation methods
  navigation.navigate('Home');
  navigation.goBack();
  
  // Access route params
  const params = route.params;
};
```

---

## 🎯 Future Enhancements

### 1. **Stack Navigation** (Coming Soon)
Add stack navigation within each tab:
```
Home Tab
  └─ Home Screen
      └─ Order Details Screen
          └─ Order Tracking Screen
```

### 2. **Nested Navigators**
```typescript
function HomeStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="HomeMain" component={HomeScreen} />
      <Stack.Screen name="OrderDetails" component={OrderDetailsScreen} />
    </Stack.Navigator>
  );
}
```

### 3. **Modal Navigation**
Add modal screens for:
- QR Code scanner
- Payment confirmation
- Transaction details

### 4. **Deep Linking**
```typescript
const linking = {
  prefixes: ['tutipay://'],
  config: {
    screens: {
      Home: 'home',
      Transactions: 'transactions',
      Pay: 'pay',
      Profile: 'profile',
    },
  },
};
```

---

## 🐛 Troubleshooting

### Tab Bar Not Showing
- Check if `position: 'absolute'` is set
- Verify screen has enough content to scroll
- Ensure SafeAreaView is properly configured

### Navigation Not Working
```bash
# Clear cache
npx react-native start --reset-cache

# Rebuild
cd ios && pod install
npx react-native run-ios
```

### TypeScript Errors
```bash
# Type check
npx tsc --noEmit

# Generate navigation types
npm install --save-dev @types/react-navigation
```

---

## 📱 iOS Setup Required

After installing navigation dependencies, run:

```bash
cd ios
pod install
cd ..
npx react-native run-ios
```

---

## 🎨 Customization

### Change Tab Bar Position
```typescript
tabBarStyle: {
  position: 'absolute',
  bottom: 0, // Stick to bottom
  // or
  bottom: 16, // Floating
}
```

### Change Active Color
```typescript
tabBarActiveTintColor: colors.success, // Green
tabBarInactiveTintColor: colors.textTertiary,
```

### Hide Tab Bar on Specific Screens
```typescript
<Tab.Screen
  name="Home"
  component={HomeScreen}
  options={({ route }) => ({
    tabBarStyle: { display: 'none' }, // Hide tab bar
  })}
/>
```

---

## ✅ Checklist

- [✓] React Navigation installed
- [✓] Bottom Tab Navigator created
- [✓] 4 screens implemented (Home, Transactions, Pay, Profile)
- [✓] Navigation integrated in App.tsx
- [✓] Auth flow working (show tabs after login)
- [✓] Modern tab bar design
- [✓] TypeScript types configured
- [✓] All screens styled with theme

---

## 🎉 Summary

Your TutiPay app now features a complete bottom tab navigation system with:

✨ **4 Main Screens**:
- Home (Dashboard)
- Transactions (History)
- Pay (Payments)
- Profile (Settings)

🎨 **Modern Design**:
- Floating tab bar
- Smooth animations
- Active state indicators
- Consistent theming

🔐 **Secure Flow**:
- Login required
- Auth state management
- Proper navigation guards

Ready to enhance with more features! 🚀
