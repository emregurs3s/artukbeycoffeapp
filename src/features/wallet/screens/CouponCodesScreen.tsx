import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, FontSize, FontWeight, Radius, Spacing } from '../../../constants';

interface Coupon {
  id: string;
  code: string;
  description: string;
  value: string;
  expiry: string;
  used: boolean;
}

const MOCK_COUPONS: Coupon[] = [
  { id: '1', code: 'WELCOME20', description: '20% off your next order', value: '20%', expiry: 'Apr 30, 2026', used: false },
  { id: '2', code: 'LABDAY50', description: '50 TL discount on orders over 200 TL', value: '50 TL', expiry: 'May 15, 2026', used: false },
  { id: '3', code: 'FREEDRINK', description: 'One free drink up to 65 TL', value: 'Free', expiry: 'Apr 10, 2026', used: true },
];

export default function CouponCodesScreen() {
  const [code, setCode] = useState('');

  const handleApply = () => {
    if (!code.trim()) return;
    Alert.alert('Coupon Applied', `Code "${code}" applied successfully!`);
    setCode('');
  };

  return (
    <SafeAreaView style={styles.safe}>
      {/* Apply coupon */}
      <View style={styles.applyCard}>
        <Text style={styles.applyTitle}>Have a coupon code?</Text>
        <View style={styles.inputRow}>
          <TextInput
            style={styles.input}
            placeholder="Enter code..."
            placeholderTextColor={Colors.textMuted}
            value={code}
            onChangeText={setCode}
            autoCapitalize="characters"
          />
          <TouchableOpacity style={styles.applyBtn} onPress={handleApply}>
            <Text style={styles.applyBtnText}>Apply</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Coupon list */}
      <FlatList
        data={MOCK_COUPONS}
        keyExtractor={(c) => c.id}
        contentContainerStyle={styles.list}
        ItemSeparatorComponent={() => <View style={{ height: Spacing.md }} />}
        renderItem={({ item }) => (
          <View style={[styles.couponCard, item.used && styles.couponUsed]}>
            <View style={styles.couponLeft}>
              <View style={styles.valueBadge}>
                <Text style={styles.valueText}>{item.value}</Text>
              </View>
            </View>
            <View style={styles.couponInfo}>
              <Text style={[styles.couponCode, item.used && styles.usedText]}>{item.code}</Text>
              <Text style={styles.couponDesc} numberOfLines={2}>{item.description}</Text>
              <Text style={styles.couponExpiry}>Expires {item.expiry}</Text>
            </View>
            {item.used ? (
              <View style={styles.usedBadge}>
                <Text style={styles.usedBadgeText}>Used</Text>
              </View>
            ) : (
              <TouchableOpacity
                style={styles.useBtn}
                onPress={() => Alert.alert('Coupon', `Use ${item.code}?`)}
              >
                <Text style={styles.useBtnText}>Use</Text>
              </TouchableOpacity>
            )}
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  applyCard: {
    backgroundColor: Colors.surface,
    padding: Spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  applyTitle: { fontSize: FontSize.md, fontWeight: FontWeight.semiBold, color: Colors.text, marginBottom: Spacing.sm },
  inputRow: { flexDirection: 'row', gap: Spacing.sm },
  input: {
    flex: 1,
    backgroundColor: Colors.background,
    borderRadius: Radius.full,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    fontSize: FontSize.md,
    color: Colors.text,
    fontWeight: FontWeight.semiBold,
    letterSpacing: 1,
  },
  applyBtn: {
    backgroundColor: Colors.primary,
    borderRadius: Radius.full,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    justifyContent: 'center',
  },
  applyBtnText: { fontSize: FontSize.md, fontWeight: FontWeight.bold, color: Colors.surface },

  list: { padding: Spacing.lg, paddingBottom: Spacing.xxl },
  couponCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: Radius.xl,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  couponUsed: { opacity: 0.55 },
  couponLeft: {
    width: 68,
    backgroundColor: Colors.primary,
    alignSelf: 'stretch',
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.sm,
  },
  valueBadge: { alignItems: 'center' },
  valueText: { fontSize: FontSize.lg, fontWeight: FontWeight.bold, color: Colors.surface, textAlign: 'center' },
  couponInfo: { flex: 1, padding: Spacing.md },
  couponCode: { fontSize: FontSize.md, fontWeight: FontWeight.bold, color: Colors.text, letterSpacing: 1 },
  usedText: { color: Colors.textMuted },
  couponDesc: { fontSize: FontSize.sm, color: Colors.textSecondary, marginTop: 2 },
  couponExpiry: { fontSize: FontSize.xs, color: Colors.textMuted, marginTop: 4 },
  usedBadge: {
    backgroundColor: Colors.border,
    borderRadius: Radius.full,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    marginRight: Spacing.md,
  },
  usedBadgeText: { fontSize: FontSize.xs, color: Colors.textMuted, fontWeight: FontWeight.semiBold },
  useBtn: {
    backgroundColor: Colors.primary + '18',
    borderRadius: Radius.full,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    marginRight: Spacing.md,
  },
  useBtnText: { fontSize: FontSize.sm, fontWeight: FontWeight.bold, color: Colors.primary },
});
