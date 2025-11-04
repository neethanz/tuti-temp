import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
  Alert,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {
  colors,
  spacing,
  borderRadius,
  fontSize,
  fontWeight,
  shadows,
} from '../theme';
import { useCart } from '../contexts/CartContext';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

interface Product {
  id: string;
  name: string;
  price: number;
  description?: string;
  image?: string;
}

interface Service {
  id: string;
  name: string;
  price: number;
  duration?: string;
  description?: string;
}

export const RestaurantScreen: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'products' | 'services'>(
    'products',
  );
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const { addToCart: addToGlobalCart, cartItems, getTotalItems } = useCart();

  // Sample data - replace with actual data from API/props
  const restaurantData = {
    image:
      'https://images.pexels.com/photos/5083915/pexels-photo-5083915.jpeg?_gl=1*i9m8m6*_ga*MTMzNzAzNDgxMS4xNzYyMDI0NDY4*_ga_8JE65Q40S6*czE3NjIwMjQ0NjckbzEkZzEkdDE3NjIwMjQ0ODAkajQ3JGwwJGgwƒ',
    name: 'The Garden Bistro',
    contact: '+91 98765 43210',
    instagram: '@gardenbistro',
    isFollowing: false,
  };

  const products: Product[] = [
    {
      id: 'p1',
      name: 'Masala Dosa',
      price: 60,
      description: 'Crispy dosa with potato filling',
    },
    {
      id: 'p2',
      name: 'Veg Biryani',
      price: 120,
      description: 'Aromatic rice with vegetables',
    },
    {
      id: 'p3',
      name: 'Paneer Tikka',
      price: 150,
      description: 'Grilled cottage cheese',
    },
    {
      id: 'p4',
      name: 'Chole Bhature',
      price: 80,
      description: 'Spicy chickpeas with fried bread',
    },
    {
      id: 'p5',
      name: 'Filter Coffee',
      price: 30,
      description: 'Traditional south Indian coffee',
    },
  ];

  const services: Service[] = [
    {
      id: 's1',
      name: 'Party Catering',
      price: 5000,
      duration: 'Per event',
      description: 'Complete catering for 50 people',
    },
    {
      id: 's2',
      name: 'Birthday Decoration',
      price: 2000,
      duration: 'Per event',
      description: 'Theme-based decoration',
    },
    {
      id: 's3',
      name: 'Custom Cake Order',
      price: 800,
      duration: 'Per kg',
      description: 'Customized cakes for special occasions',
    },
    {
      id: 's4',
      name: 'Bulk Meal Plans',
      price: 3000,
      duration: 'Monthly',
      description: 'Daily meal delivery service',
    },
  ];

  const handleQuantityChange = (itemId: string, change: number) => {
    setQuantities(prev => ({
      ...prev,
      [itemId]: Math.max(0, (prev[itemId] || 0) + change),
    }));
  };

  const handleAddToCart = (
    item: Product | Service,
    type: 'product' | 'service',
  ) => {
    const quantity = quantities[item.id] || 1;
    if (quantity === 0) {
      Alert.alert('Error', 'Please select quantity');
      return;
    }

    const cartItem = {
      id: item.id,
      name: item.name,
      price: item.price,
      quantity,
      totalPrice: item.price * quantity,
      type,
      restaurantId: '1',
      restaurantName: restaurantData.name,
    };

    addToGlobalCart(cartItem);
    Alert.alert('Success', `Added ${item.name} to cart`);
    setQuantities(prev => ({ ...prev, [item.id]: 0 }));
  };

  const renderHeader = () => (
    <View>
      {/* Restaurant Image */}
      <Image
        source={{ uri: restaurantData.image }}
        style={styles.headerImage}
      />

      {/* Restaurant Info */}
      <View style={styles.infoContainer}>
        <Text style={styles.restaurantName}>{restaurantData.name}</Text>

        <View style={styles.contactRow}>
          <Text style={styles.contactIcon}>📞</Text>
          <Text style={styles.contactNumber}>{restaurantData.contact}</Text>
        </View>

        <View style={styles.socialRow}>
          <TouchableOpacity style={styles.followButton} activeOpacity={0.8}>
            <LinearGradient
              colors={['#3B82F6', '#2563EB']}
              style={styles.followGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              <Text style={styles.followButtonText}>Follow</Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity style={styles.instagramButton} activeOpacity={0.8}>
            <Image
              source={{
                uri: 'https://unblast.com/wp-content/uploads/2025/07/instagram-logo-colored.jpg',
              }}
              style={styles.instagramIcon}
            />
          </TouchableOpacity>
        </View>
      </View>

      {/* Tab Buttons */}
      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[
            styles.tabButton,
            activeTab === 'products' && styles.activeTab,
          ]}
          onPress={() => setActiveTab('products')}
          activeOpacity={0.8}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === 'products' && styles.activeTabText,
            ]}
          >
            Products
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.tabButton,
            activeTab === 'services' && styles.activeTab,
          ]}
          onPress={() => setActiveTab('services')}
          activeOpacity={0.8}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === 'services' && styles.activeTabText,
            ]}
          >
            Services
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderProductItem = (product: Product) => (
    <View key={product.id} style={styles.itemCard}>
      <View style={styles.itemInfo}>
        <Text style={styles.itemName}>{product.name}</Text>
        <Text style={styles.itemDescription}>{product.description}</Text>
        <Text style={styles.itemPrice}>₹{product.price}</Text>
      </View>

      <View style={styles.itemActions}>
        <View style={styles.quantityContainer}>
          <TouchableOpacity
            style={styles.quantityButton}
            onPress={() => handleQuantityChange(product.id, -1)}
          >
            <Text style={styles.quantityButtonText}>−</Text>
          </TouchableOpacity>

          <Text style={styles.quantityText}>{quantities[product.id] || 0}</Text>

          <TouchableOpacity
            style={styles.quantityButton}
            onPress={() => handleQuantityChange(product.id, 1)}
          >
            <Text style={styles.quantityButtonText}>+</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.addButton}
          onPress={() => handleAddToCart(product, 'product')}
          activeOpacity={0.8}
        >
          <Text style={styles.addButtonText}>Add</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const renderServiceItem = (service: Service) => (
    <View key={service.id} style={styles.itemCard}>
      <View style={styles.itemInfo}>
        <Text style={styles.itemName}>{service.name}</Text>
        <Text style={styles.itemDescription}>{service.description}</Text>
        <View style={styles.servicePriceRow}>
          <Text style={styles.itemPrice}>₹{service.price}</Text>
          {service.duration && (
            <Text style={styles.serviceDuration}>{service.duration}</Text>
          )}
        </View>
      </View>

      <View style={styles.itemActions}>
        <View style={styles.quantityContainer}>
          <TouchableOpacity
            style={styles.quantityButton}
            onPress={() => handleQuantityChange(service.id, -1)}
          >
            <Text style={styles.quantityButtonText}>−</Text>
          </TouchableOpacity>

          <Text style={styles.quantityText}>{quantities[service.id] || 0}</Text>

          <TouchableOpacity
            style={styles.quantityButton}
            onPress={() => handleQuantityChange(service.id, 1)}
          >
            <Text style={styles.quantityButtonText}>+</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.addButton}
          onPress={() => handleAddToCart(service, 'service')}
          activeOpacity={0.8}
        >
          <Text style={styles.addButtonText}>Add</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {renderHeader()}

        <View style={styles.contentContainer}>
          {activeTab === 'products' ? (
            <View style={styles.itemsContainer}>
              {products.map(renderProductItem)}
            </View>
          ) : (
            <View style={styles.itemsContainer}>
              {services.map(renderServiceItem)}
            </View>
          )}
        </View>
      </ScrollView>

      {/* Floating Cart Button */}
      {getTotalItems() > 0 && (
        <TouchableOpacity style={styles.floatingCart} activeOpacity={0.9}>
          <LinearGradient
            colors={['#10B981', '#059669']}
            style={styles.cartGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            <Text style={styles.cartIcon}>🛒</Text>
            <Text style={styles.cartText}>View Cart ({getTotalItems()})</Text>
          </LinearGradient>
        </TouchableOpacity>
      )}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.backgroundSecondary,
  },
  headerImage: {
    width: width,
    height: 200,
    resizeMode: 'cover',
  },
  infoContainer: {
    backgroundColor: colors.background,
    padding: spacing.xl,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  restaurantName: {
    fontSize: fontSize.xxl,
    fontWeight: fontWeight.bold,
    color: colors.textPrimary,
    marginBottom: spacing.md,
  },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  contactIcon: {
    fontSize: fontSize.lg,
    marginRight: spacing.sm,
  },
  contactNumber: {
    fontSize: fontSize.base,
    color: colors.textSecondary,
  },
  socialRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  followButton: {
    flex: 1,
  },
  followGradient: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    borderRadius: borderRadius.md,
    alignItems: 'center',
  },
  followButtonText: {
    color: colors.textWhite,
    fontSize: fontSize.base,
    fontWeight: fontWeight.semibold,
  },
  instagramButton: {
    flex: 1,
  },
  instagramGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: borderRadius.md,
    backgroundColor: colors.backgroundTertiary,
    borderWidth: 1,
    borderColor: colors.border,
  },
  instagramIcon: {
    fontSize: fontSize.xl,
    marginRight: spacing.xs,
    width: 44,
    height: 44,
    borderRadius: borderRadius.sm,
    
  },
  instagramHandle: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    fontWeight: fontWeight.medium,
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: colors.background,
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.md,
  },
  tabButton: {
    flex: 1,
    paddingVertical: spacing.md,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  activeTab: {
    borderBottomColor: colors.primary,
  },
  tabText: {
    fontSize: fontSize.base,
    fontWeight: fontWeight.medium,
    color: colors.textSecondary,
  },
  activeTabText: {
    color: colors.primary,
    fontWeight: fontWeight.semibold,
  },
  contentContainer: {
    padding: spacing.xl,
  },
  itemsContainer: {
    gap: spacing.md,
  },
  itemCard: {
    backgroundColor: colors.background,
    borderRadius: borderRadius.md,
    padding: spacing.lg,
    ...shadows.sm,
    marginBottom: spacing.md,
  },
  itemInfo: {
    marginBottom: spacing.md,
  },
  itemName: {
    fontSize: fontSize.lg,
    fontWeight: fontWeight.semibold,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  itemDescription: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
  },
  itemPrice: {
    fontSize: fontSize.xl,
    fontWeight: fontWeight.bold,
    color: colors.primary,
  },
  servicePriceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  serviceDuration: {
    fontSize: fontSize.sm,
    color: colors.textTertiary,
    fontStyle: 'italic',
  },
  itemActions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  quantityContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.backgroundSecondary,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  quantityButton: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantityButtonText: {
    fontSize: fontSize.xl,
    color: colors.primary,
    fontWeight: fontWeight.semibold,
  },
  quantityText: {
    paddingHorizontal: spacing.lg,
    fontSize: fontSize.base,
    fontWeight: fontWeight.semibold,
    color: colors.textPrimary,
  },
  addButton: {
    backgroundColor: colors.primary,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.xl,
    borderRadius: borderRadius.md,
  },
  addButtonText: {
    color: colors.textWhite,
    fontSize: fontSize.base,
    fontWeight: fontWeight.semibold,
  },
  floatingCart: {
    position: 'absolute',
    bottom: spacing.xl,
    left: spacing.xl,
    right: spacing.xl,
  },
  cartGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: spacing.lg,
    borderRadius: borderRadius.lg,
    ...shadows.lg,
  },
  cartIcon: {
    fontSize: fontSize.xl,
    marginRight: spacing.sm,
  },
  cartText: {
    color: colors.textWhite,
    fontSize: fontSize.lg,
    fontWeight: fontWeight.semibold,
  },
});
