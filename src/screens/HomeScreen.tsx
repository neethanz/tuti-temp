import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useSelector } from 'react-redux';
import { colors, spacing, borderRadius, fontSize, fontWeight, shadows } from '../theme';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootState } from '../redux/store';

type RootStackParamList = {
  MainTabs: undefined;
  Restaurant: { restaurantId: string; restaurantName: string };
};

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export const HomeScreen: React.FC = () => {
  const { user } = useSelector((state: RootState) => state.auth);
  const navigation = useNavigation<NavigationProp>();

  const recentRestaurants = [
    { id: '1', name: 'The Garden Bistro', cuisine: 'Continental', rating: '4.5', visits: 3 },
    { id: '2', name: 'Spice Paradise', cuisine: 'Indian', rating: '4.7', visits: 5 },
    { id: '3', name: 'Café Delight', cuisine: 'Coffee & Snacks', rating: '4.3', visits: 2 },
  ];

  return (
    <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Good morning! 👋</Text>
          <Text style={styles.userName}>
            {user?.email?.split('@')[0] || 'User'}
          </Text>
        </View>
        <TouchableOpacity style={styles.notificationButton}>
          <View style={styles.notificationBadge} />
          <Text style={styles.notificationIcon}>🔔</Text>
        </TouchableOpacity>
      </View>

      {/* Balance Card with Gradient */}
      <TouchableOpacity style={styles.balanceCard} activeOpacity={0.9}>
        <LinearGradient
          colors={['#3B82F6', '#9333EA']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.balanceGradient}
        >
          <View style={styles.balanceContent}>
            <View>
              <Text style={styles.balanceLabel}>Available Balance</Text>
              <Text style={styles.balanceAmount}>₹1,234.56</Text>
            </View>
            <View style={styles.walletIcon}>
              <Text style={styles.walletIconText}>💳</Text>
            </View>
          </View>
        </LinearGradient>
      </TouchableOpacity>

      {/* Recent Restaurants Section */}
      <View style={styles.sectionContainer}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recent Restaurants</Text>
          <TouchableOpacity>
            <Text style={styles.seeAllText}>See All</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.restaurantsGrid}>
          {recentRestaurants.map((restaurant) => (
            <TouchableOpacity
              key={restaurant.id}
              style={styles.restaurantCard}
              onPress={() =>
                navigation.navigate('Restaurant', {
                  restaurantId: restaurant.id,
                  restaurantName: restaurant.name,
                })
              }
              activeOpacity={0.9}
            >
              <View style={styles.restaurantIconContainer}>
                <Text style={styles.restaurantIcon}>🍽️</Text>
              </View>
              <Text style={styles.restaurantName}>{restaurant.name}</Text>
              <Text style={styles.restaurantCuisine}>{restaurant.cuisine}</Text>
              <View style={styles.restaurantStats}>
                <View style={styles.statItem}>
                  <Text style={styles.statIcon}>⭐</Text>
                  <Text style={styles.statText}>{restaurant.rating}</Text>
                </View>
                <View style={styles.statItem}>
                  <Text style={styles.statIcon}>👥</Text>
                  <Text style={styles.statText}>{restaurant.visits}</Text>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Recent Paid Shops */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recent Accessed Points</Text>
          <TouchableOpacity>
            <Text style={styles.viewAll}>View All</Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.shopsScrollContent}
        >
          <TouchableOpacity style={styles.shopCard} activeOpacity={0.8}>
            <View
              style={[styles.shopIcon, { backgroundColor: colors.orangeLight }]}
            >
              <Text style={styles.shopEmoji}>🏬</Text>
            </View>
            <Text style={styles.shopName}>Cargills</Text>
            <Text style={styles.shopAmount}>₹2,340</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.shopCard} activeOpacity={0.8}>
            <View
              style={[styles.shopIcon, { backgroundColor: colors.purpleLight }]}
            >
              <Text style={styles.shopEmoji}>💪</Text>
            </View>
            <Text style={styles.shopName}>Power Gym</Text>
            <Text style={styles.shopAmount}>₹1,500</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.shopCard} activeOpacity={0.8}>
            <View
              style={[styles.shopIcon, { backgroundColor: colors.greenLight }]}
            >
              <Text style={styles.shopEmoji}>🍽️</Text>
            </View>
            <Text style={styles.shopName}>Food City</Text>
            <Text style={styles.shopAmount}>₹850</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.shopCard} activeOpacity={0.8}>
            <View
              style={[styles.shopIcon, { backgroundColor: colors.indigoLight }]}
            >
              <Text style={styles.shopEmoji}>☕</Text>
            </View>
            <Text style={styles.shopName}>Cafe Mocha</Text>
            <Text style={styles.shopAmount}>₹450</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.shopCard} activeOpacity={0.8}>
            <View
              style={[styles.shopIcon, { backgroundColor: colors.redLight }]}
            >
              <Text style={styles.shopEmoji}>📚</Text>
            </View>
            <Text style={styles.shopName}>Bookstore</Text>
            <Text style={styles.shopAmount}>₹680</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>

      {/* Recent Transactions */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recent Transactions</Text>
          <TouchableOpacity>
            <Text style={styles.viewAll}>View All</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.transactionCard}>
          <View style={styles.transactionIcon}>
            <Text style={styles.transactionEmoji}>🍕</Text>
          </View>
          <View style={styles.transactionInfo}>
            <Text style={styles.transactionName}>Veggie Pizza</Text>
            <Text style={styles.transactionDate}>Today, 2:30 PM</Text>
          </View>
          <View style={styles.transactionRight}>
            <Text style={[styles.transactionAmount, styles.debitAmount]}>
              -₹245.00
            </Text>
            <View style={styles.statusBadge}>
              <Text style={styles.statusText}>Completed</Text>
            </View>
          </View>
        </View>

        <View style={styles.transactionCard}>
          <View style={styles.transactionIcon}>
            <Text style={styles.transactionEmoji}>💰</Text>
          </View>
          <View style={styles.transactionInfo}>
            <Text style={styles.transactionName}>Wallet Recharge</Text>
            <Text style={styles.transactionDate}>Yesterday, 10:15 AM</Text>
          </View>
          <View style={styles.transactionRight}>
            <Text style={[styles.transactionAmount, styles.creditAmount]}>
              +₹1,000.00
            </Text>
            <View style={[styles.statusBadge, styles.successBadge]}>
              <Text style={styles.statusText}>Success</Text>
            </View>
          </View>
        </View>

        <View style={styles.transactionCard}>
          <View style={styles.transactionIcon}>
            <Text style={styles.transactionEmoji}>🍔</Text>
          </View>
          <View style={styles.transactionInfo}>
            <Text style={styles.transactionName}>Burger Combo</Text>
            <Text style={styles.transactionDate}>2 days ago</Text>
          </View>
          <View style={styles.transactionRight}>
            <Text style={[styles.transactionAmount, styles.debitAmount]}>
              -₹180.50
            </Text>
            <View style={styles.statusBadge}>
              <Text style={styles.statusText}>Completed</Text>
            </View>
          </View>
        </View>
      </View>

      <View style={styles.bottomSpacer} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.backgroundSecondary,
  },
  scrollView: {
    flex: 1,
  },
  // Header
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.lg,
    paddingBottom: spacing.md,
  },
  greeting: {
    fontSize: fontSize.lg,
    color: colors.textSecondary,
    marginBottom: spacing.xs,
  },
  userName: {
    fontSize: fontSize.xxl,
    fontWeight: fontWeight.bold,
    color: colors.textPrimary,
    textTransform: 'capitalize',
  },
  notificationButton: {
    width: 44,
    height: 44,
    borderRadius: borderRadius.full,
    backgroundColor: colors.backgroundTertiary,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  notificationIcon: {
    fontSize: fontSize.xl,
  },
  notificationBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 10,
    height: 10,
    borderRadius: borderRadius.full,
    backgroundColor: colors.error,
  },
  // Balance Card
  balanceCard: {
    marginHorizontal: spacing.xl,
    marginTop: spacing.lg,
    marginBottom: spacing.xxl,
    borderRadius: borderRadius.lg,
    overflow: 'hidden',
  },
  balanceGradient: {
    padding: spacing.xxl,
  },
  balanceContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  balanceLabel: {
    fontSize: fontSize.base,
    color: 'rgba(255, 255, 255, 0.9)',
    marginBottom: spacing.sm,
  },
  balanceAmount: {
    fontSize: fontSize.huge,
    fontWeight: fontWeight.bold,
    color: colors.textWhite,
  },
  walletIcon: {
    width: 64,
    height: 64,
    borderRadius: borderRadius.lg,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  walletIconText: {
    fontSize: 32,
  },
  // Section
  section: {
    marginBottom: spacing.xxl,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.semibold,
    color: colors.textPrimary,
    // paddingHorizontal: spacing.xl,
    marginBottom: spacing.lg,
  },
  viewAll: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.medium,
    color: colors.primary,
  },
  // Quick Actions
  quickActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: spacing.lg,
    gap: spacing.md,
  },
  actionCard: {
    width: '22%',
    alignItems: 'center',
  },
  actionIcon: {
    width: 64,
    height: 64,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  actionEmoji: {
    fontSize: 28,
  },
  actionTitle: {
    fontSize: fontSize.xs,
    fontWeight: fontWeight.medium,
    color: colors.textPrimary,
    textAlign: 'center',
  },
  // Recent Paid Shops
  shopsScrollContent: {
    paddingHorizontal: spacing.xl,
    gap: spacing.md,
  },
  shopCard: {
    width: 120,
    backgroundColor: colors.background,
    padding: spacing.lg,
    borderRadius: borderRadius.lg,
    alignItems: 'center',
  },
  shopIcon: {
    width: 56,
    height: 56,
    borderRadius: borderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  shopEmoji: {
    fontSize: 28,
  },
  shopName: {
    fontSize: fontSize.sm,
    fontWeight: fontWeight.semibold,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
    textAlign: 'center',
  },
  shopAmount: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  // Transaction Cards
  transactionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    marginHorizontal: spacing.xl,
    marginBottom: spacing.md,
    padding: spacing.lg,
    borderRadius: borderRadius.md,
  },
  transactionIcon: {
    width: 48,
    height: 48,
    borderRadius: borderRadius.md,
    backgroundColor: colors.backgroundTertiary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  transactionEmoji: {
    fontSize: 24,
  },
  transactionInfo: {
    flex: 1,
  },
  transactionName: {
    fontSize: fontSize.base,
    fontWeight: fontWeight.semibold,
    color: colors.textPrimary,
    marginBottom: 4,
  },
  transactionDate: {
    fontSize: fontSize.xs,
    color: colors.textSecondary,
  },
  transactionRight: {
    alignItems: 'flex-end',
  },
  transactionAmount: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.bold,
    marginBottom: spacing.xs,
  },
  creditAmount: {
    color: colors.success,
  },
  debitAmount: {
    color: colors.error,
  },
  statusBadge: {
    backgroundColor: colors.successLight,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: borderRadius.full,
  },
  successBadge: {
    backgroundColor: colors.successLight,
  },
  statusText: {
    fontSize: fontSize.xs,
    color: colors.success,
    fontWeight: fontWeight.medium,
  },
  bottomSpacer: {
    height: spacing.xxxl,
  },
  // Restaurant Section Styles
  sectionContainer: {
    marginBottom: spacing.xxl,
  },
  seeAllText: {
    fontSize: fontSize.sm,
    color: colors.primary,
    fontWeight: fontWeight.medium,
  },
  restaurantsGrid: {
    paddingHorizontal: spacing.xl,
    gap: spacing.md,
  },
  restaurantCard: {
    backgroundColor: colors.background,
    borderRadius: borderRadius.lg,
    padding: spacing.lg,
    marginBottom: spacing.md,
    ...shadows.md,
  },
  restaurantIconContainer: {
    width: 56,
    height: 56,
    borderRadius: borderRadius.full,
    backgroundColor: colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  restaurantIcon: {
    fontSize: 28,
  },
  restaurantName: {
    fontSize: fontSize.base,
    fontWeight: fontWeight.semibold,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  restaurantCuisine: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginBottom: spacing.md,
  },
  restaurantStats: {
    flexDirection: 'row',
    gap: spacing.lg,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  statIcon: {
    fontSize: fontSize.sm,
  },
  statText: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
  },
});
