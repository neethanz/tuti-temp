import React from 'react';
import { StyleSheet, View, Platform } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { HomeScreen } from '../screens/HomeScreen';
import { TransactionsScreen } from '../screens/TransactionsScreen';
import { PayScreen } from '../screens/PayScreen';
import { ProfileScreen } from '../screens/ProfileScreen';
import { colors, spacing, borderRadius, fontSize, shadows } from '../theme';

const Tab = createBottomTabNavigator();

const TabBarIcon = ({
  emoji,
  focused,
}: {
  emoji: string;
  focused: boolean;
}) => {
  return (
    <View style={[styles.iconContainer, focused && styles.iconContainerActive]}>
      <View style={focused ? styles.iconBadge : undefined}>
        <View style={styles.iconWrapper}>
          {focused && <View style={styles.iconBackground} />}
          <View style={styles.iconContent}>
            <View style={styles.emojiWrapper}>
              {/* Using a simple colored circle for now */}
              <View
                style={[styles.iconCircle, focused && styles.iconCircleActive]}
              >
                <View style={styles.iconDot} />
              </View>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
};

export const MainTabNavigator: React.FC = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarLabelStyle: styles.tabBarLabel,
        tabBarItemStyle: styles.tabBarItem,
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabBarIcon emoji="🏠" focused={focused} />
          ),
        }}
      />
      <Tab.Screen
        name="Transactions"
        component={TransactionsScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabBarIcon emoji="📋" focused={focused} />
          ),
        }}
      />
      <Tab.Screen
        name="Pay"
        component={PayScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabBarIcon emoji="💳" focused={focused} />
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabBarIcon emoji="👤" focused={focused} />
          ),
        }}
      />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    // position: 'absolute',
    // bottom: spacing.lg,
    // left: spacing.lg,
    // right: spacing.lg,
    // height: 64,
    backgroundColor: colors.background,
    // borderRadius: borderRadius.lg,
    // borderTopWidth: 0,
    // paddingBottom: 0,
    // paddingTop: spacing.sm,
    // ...shadows.lg,
    // ...Platform.select({
    //   ios: {
    //     shadowColor: colors.textPrimary,
    //     shadowOffset: { width: 0, height: 8 },
    //     shadowOpacity: 0.1,
    //     shadowRadius: 16,
    //   },
    //   android: {
    //     // elevation: 8,
    //   },
    // }),
  },
  tabBarLabel: {
    fontSize: fontSize.xs,
    fontWeight: '600',
    marginTop: spacing.xs,
  },
  tabBarItem: {
    paddingVertical: spacing.xs,
  },
  iconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconContainerActive: {
    transform: [{ scale: 1.1 }],
  },
  iconBadge: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrapper: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconBackground: {
    position: 'absolute',
    width: 32,
    height: 32,
    borderRadius: borderRadius.full,
    backgroundColor: colors.primaryLight,
  },
  iconContent: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  emojiWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconCircle: {
    width: 24,
    height: 24,
    borderRadius: borderRadius.full,
    backgroundColor: colors.textSecondary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconCircleActive: {
    backgroundColor: colors.primary,
  },
  iconDot: {
    width: 8,
    height: 8,
    borderRadius: borderRadius.full,
    backgroundColor: colors.background,
  },
});
