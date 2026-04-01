import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ShopStackParamList } from '../../../types/navigation';
import { Ionicons } from '@expo/vector-icons';
import { Colors, FontSize, FontWeight, Radius, Spacing } from '../../../constants';

type Props = NativeStackScreenProps<ShopStackParamList, 'ProductDetail'>;

const PRODUCTS: Record<string, {
  name: string; price: number; originalPrice?: number;
  emoji: string; description: string; category: string;
  specs: { label: string; value: string }[];
}> = {
  '1': {
    name: 'Artukbey Kahvecisi Colombia',
    price: 299,
    originalPrice: 349,
    emoji: '☕',
    category: 'Coffee Beans',
    description: 'Single-origin Colombian coffee with notes of caramel, red fruit, and milk chocolate. Medium roast, perfect for espresso and filter methods.',
    specs: [
      { label: 'Origin', value: 'Huila, Colombia' },
      { label: 'Process', value: 'Washed' },
      { label: 'Roast', value: 'Medium' },
      { label: 'Weight', value: '250g' },
      { label: 'Grind', value: 'Whole Bean' },
    ],
  },
};

export default function ProductDetailScreen({ route, navigation }: Props) {
  const product = PRODUCTS[route.params.id] ?? PRODUCTS['1'];
  const [qty, setQty] = useState(1);

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Back button */}
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>

        {/* Product hero */}
        <View style={styles.hero}>
          <Ionicons name="cafe-outline" size={56} color={Colors.primary} />
          {product.originalPrice && (
            <View style={styles.saleBadge}>
              <Text style={styles.saleBadgeText}>Sale</Text>
            </View>
          )}
        </View>

        <Text style={styles.category}>{product.category}</Text>
        <Text style={styles.name}>{product.name}</Text>

        <View style={styles.priceRow}>
          <Text style={styles.price}>{product.price} TL</Text>
          {product.originalPrice && (
            <Text style={styles.originalPrice}>{product.originalPrice} TL</Text>
          )}
        </View>

        <Text style={styles.description}>{product.description}</Text>

        {/* Specs */}
        <Text style={styles.sectionTitle}>Specifications</Text>
        <View style={styles.specsCard}>
          {product.specs.map((spec, i) => (
            <View key={spec.label} style={[styles.specRow, i < product.specs.length - 1 && styles.specBorder]}>
              <Text style={styles.specLabel}>{spec.label}</Text>
              <Text style={styles.specValue}>{spec.value}</Text>
            </View>
          ))}
        </View>
      </ScrollView>

      {/* Sticky bottom bar */}
      <View style={styles.bottomBar}>
        <View style={styles.qtyRow}>
          <TouchableOpacity style={styles.qtyBtn} onPress={() => setQty(Math.max(1, qty - 1))}>
            <Text style={styles.qtyBtnText}>-</Text>
          </TouchableOpacity>
          <Text style={styles.qtyText}>{qty}</Text>
          <TouchableOpacity style={styles.qtyBtn} onPress={() => setQty(qty + 1)}>
            <Text style={styles.qtyBtnText}>+</Text>
          </TouchableOpacity>
        </View>
        <TouchableOpacity
          style={styles.addBtn}
          onPress={() => {
            Alert.alert('Added to Cart', `${qty}x ${product.name} added to your cart`);
            navigation.navigate('Cart');
          }}
        >
          <Text style={styles.addBtnText}>Add to Cart — {(product.price * qty).toLocaleString()} TL</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  content: { padding: Spacing.lg, paddingBottom: 100 },

  backBtn: { marginBottom: Spacing.md },
  backText: { fontSize: FontSize.md, color: Colors.primary, fontWeight: FontWeight.semiBold },

  hero: {
    height: 180,
    backgroundColor: Colors.surface,
    borderRadius: Radius.xl,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.lg,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  heroEmoji: { fontSize: 80 },
  saleBadge: {
    position: 'absolute',
    top: Spacing.md,
    right: Spacing.md,
    backgroundColor: Colors.primary,
    borderRadius: Radius.full,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
  },
  saleBadgeText: { fontSize: FontSize.xs, fontWeight: FontWeight.bold, color: Colors.surface },

  category: { fontSize: FontSize.sm, color: Colors.textSecondary, fontWeight: FontWeight.medium, marginBottom: Spacing.xs },
  name: { fontSize: FontSize.xxl, fontWeight: FontWeight.bold, color: Colors.text, marginBottom: Spacing.sm },
  priceRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm, marginBottom: Spacing.md },
  price: { fontSize: FontSize.xl, fontWeight: FontWeight.bold, color: Colors.primary },
  originalPrice: { fontSize: FontSize.md, color: Colors.textMuted, textDecorationLine: 'line-through' },
  description: { fontSize: FontSize.md, color: Colors.textSecondary, lineHeight: 24, marginBottom: Spacing.lg },

  sectionTitle: { fontSize: FontSize.lg, fontWeight: FontWeight.bold, color: Colors.text, marginBottom: Spacing.md },
  specsCard: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.xl,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  specRow: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: Spacing.lg, paddingVertical: Spacing.md },
  specBorder: { borderBottomWidth: 1, borderBottomColor: Colors.border },
  specLabel: { fontSize: FontSize.md, color: Colors.textSecondary },
  specValue: { fontSize: FontSize.md, fontWeight: FontWeight.semiBold, color: Colors.text },

  bottomBar: {
    position: 'absolute',
    bottom: 0, left: 0, right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.lg,
    backgroundColor: Colors.surface,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    gap: Spacing.md,
  },
  qtyRow: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  qtyBtn: {
    width: 32, height: 32, borderRadius: Radius.full,
    borderWidth: 1.5, borderColor: Colors.primary,
    alignItems: 'center', justifyContent: 'center',
  },
  qtyBtnText: { fontSize: FontSize.lg, color: Colors.primary, fontWeight: FontWeight.bold, lineHeight: 22 },
  qtyText: { fontSize: FontSize.md, fontWeight: FontWeight.semiBold, color: Colors.text, minWidth: 20, textAlign: 'center' },
  addBtn: { flex: 1, backgroundColor: Colors.primary, borderRadius: Radius.full, paddingVertical: Spacing.md, alignItems: 'center' },
  addBtnText: { fontSize: FontSize.md, fontWeight: FontWeight.bold, color: Colors.surface },
});
