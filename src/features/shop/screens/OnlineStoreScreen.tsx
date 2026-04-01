import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ListRenderItemInfo,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { Colors, FontSize, FontWeight, Radius, Spacing } from '../../../constants';
import { ShopStackParamList } from '../../../types/navigation';

type ShopNav = NativeStackNavigationProp<ShopStackParamList, 'OnlineStore'>;

const { width } = Dimensions.get('window');
const PRODUCT_WIDTH = (width - Spacing.lg * 2 - Spacing.md) / 2;

const CATEGORIES = ['All', 'Coffee Beans', 'Equipment', 'Accessories', 'Gifts'];

interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  emoji: string;
  category: string;
  tag?: string;
}

const CATEGORY_ICONS: Record<string, React.ComponentProps<typeof Ionicons>['name']> = {
  'Coffee Beans': 'cafe-outline',
  'Equipment': 'construct-outline',
  'Accessories': 'bag-outline',
  'Gifts': 'gift-outline',
};

const CATEGORY_COLORS: Record<string, string> = {
  'Coffee Beans': '#C0392B',
  'Equipment': '#2980B9',
  'Accessories': '#8E44AD',
  'Gifts': '#27AE60',
};

const MOCK_PRODUCTS: Product[] = [
  { id: '1', name: 'Artukbey Kahvecisi Colombia', price: 299, originalPrice: 349, emoji: '', category: 'Coffee Beans', tag: 'Sale' },
  { id: '2', name: 'Ethiopia Yirgacheffe', price: 329, emoji: '', category: 'Coffee Beans' },
  { id: '3', name: 'Espresso Grinder Pro', price: 1899, emoji: '', category: 'Equipment', tag: 'New' },
  { id: '4', name: 'Ceramic Dripper V60', price: 459, emoji: '', category: 'Equipment' },
  { id: '5', name: 'Lab Tote Bag', price: 199, emoji: '', category: 'Accessories' },
  { id: '6', name: 'Gift Set Premium', price: 599, emoji: '', category: 'Gifts', tag: 'Popular' },
  { id: '7', name: 'Brazil Santos', price: 249, emoji: '', category: 'Coffee Beans' },
  { id: '8', name: 'Chemex Brewer', price: 789, emoji: '', category: 'Equipment' },
];

export default function OnlineStoreScreen() {
  const navigation = useNavigation<ShopNav>();
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = activeCategory === 'All'
    ? MOCK_PRODUCTS
    : MOCK_PRODUCTS.filter((p) => p.category === activeCategory);

  const renderProduct = ({ item }: ListRenderItemInfo<Product>) => (
    <TouchableOpacity
      style={styles.productCard}
      onPress={() => navigation.navigate('ProductDetail', { id: item.id })}
      activeOpacity={0.85}
    >
      {item.tag && (
        <View style={styles.productTag}>
          <Text style={styles.productTagText}>{item.tag}</Text>
        </View>
      )}
      <View style={[styles.productImageBox, { backgroundColor: (CATEGORY_COLORS[item.category] ?? Colors.primary) + '15' }]}>
        <Ionicons
          name={CATEGORY_ICONS[item.category] ?? 'cube-outline'}
          size={38}
          color={CATEGORY_COLORS[item.category] ?? Colors.primary}
        />
      </View>
      <Text style={styles.productName} numberOfLines={2}>{item.name}</Text>
      <View style={styles.priceRow}>
        <Text style={styles.productPrice}>{item.price} TL</Text>
        {item.originalPrice && (
          <Text style={styles.originalPrice}>{item.originalPrice} TL</Text>
        )}
      </View>
      <TouchableOpacity
        style={styles.addBtn}
        onPress={() => navigation.navigate('Cart')}
      >
        <Text style={styles.addBtnText}>+ Add</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safe}>
      {/* Category filter */}
      <FlatList
        data={CATEGORIES}
        keyExtractor={(c) => c}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categoriesRow}
        renderItem={({ item: cat }) => (
          <TouchableOpacity
            style={[
              styles.categoryChip,
              activeCategory === cat && styles.categoryChipActive,
            ]}
            onPress={() => setActiveCategory(cat)}
          >
            <Text
              style={[
                styles.categoryText,
                activeCategory === cat && styles.categoryTextActive,
              ]}
            >
              {cat}
            </Text>
          </TouchableOpacity>
        )}
      />

      {/* Header row */}
      <View style={styles.headerRow}>
        <Text style={styles.resultCount}>{filtered.length} products</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Wishlist')} style={styles.wishlistBtn}>
          <Ionicons name="heart-outline" size={16} color={Colors.primary} />
          <Text style={styles.wishlistLink}> Wishlist</Text>
        </TouchableOpacity>
      </View>

      {/* Product grid */}
      <FlatList
        data={filtered}
        renderItem={renderProduct}
        keyExtractor={(p) => p.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.grid}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },

  categoriesRow: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    gap: Spacing.sm,
  },
  categoryChip: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.full,
    borderWidth: 1.5,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
  },
  categoryChipActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  categoryText: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.medium,
    color: Colors.textSecondary,
  },
  categoryTextActive: {
    color: Colors.surface,
    fontWeight: FontWeight.semiBold,
  },

  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.sm,
  },
  resultCount: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
  },
  wishlistLink: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.semiBold,
    color: Colors.primary,
  },

  grid: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.xxl,
  },
  row: {
    justifyContent: 'space-between',
    marginBottom: Spacing.md,
  },

  productCard: {
    width: PRODUCT_WIDTH,
    backgroundColor: Colors.surface,
    borderRadius: Radius.xl,
    padding: Spacing.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  productTag: {
    position: 'absolute',
    top: Spacing.sm,
    left: Spacing.sm,
    backgroundColor: Colors.primary,
    borderRadius: Radius.full,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    zIndex: 1,
  },
  productTagText: {
    fontSize: FontSize.xs,
    fontWeight: FontWeight.bold,
    color: Colors.surface,
  },
  productImageBox: {
    height: 90,
    borderRadius: Radius.lg,
    backgroundColor: Colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.sm,
  },
  wishlistBtn: { flexDirection: 'row', alignItems: 'center' },
  productName: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.semiBold,
    color: Colors.text,
    marginBottom: Spacing.xs,
    lineHeight: 18,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
    marginBottom: Spacing.sm,
  },
  productPrice: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.bold,
    color: Colors.primary,
  },
  originalPrice: {
    fontSize: FontSize.xs,
    color: Colors.textMuted,
    textDecorationLine: 'line-through',
  },
  addBtn: {
    backgroundColor: Colors.primary,
    borderRadius: Radius.full,
    paddingVertical: 6,
    alignItems: 'center',
  },
  addBtnText: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.semiBold,
    color: Colors.surface,
  },
});
