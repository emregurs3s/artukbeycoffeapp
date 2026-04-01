import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors, FontSize, FontWeight, Radius, Spacing } from '../../../constants';

const AMOUNTS = [50, 100, 150, 200, 300, 500];

interface GiftCard {
  id: string;
  code: string;
  balance: number;
  total: number;
  expiryDate: string;
}

const MY_CARDS: GiftCard[] = [
  { id: '1', code: 'GC-XKPQ-2024', balance: 75, total: 100, expiryDate: 'Dec 31, 2026' },
  { id: '2', code: 'GC-MNBV-2025', balance: 200, total: 200, expiryDate: 'Jun 15, 2027' },
];

export default function GiftCardsScreen() {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <SafeAreaView style={styles.safe}>
      {/* Buy section */}
      <View style={styles.buySection}>
        <Text style={styles.buyTitle}>Buy a Gift Card</Text>
        <Text style={styles.buySubtitle}>Select an amount</Text>
        <View style={styles.amountGrid}>
          {AMOUNTS.map((amt) => (
            <TouchableOpacity
              key={amt}
              style={[styles.amountChip, selected === amt && styles.amountChipActive]}
              onPress={() => setSelected(amt)}
            >
              <Text style={[styles.amountText, selected === amt && styles.amountTextActive]}>
                {amt} TL
              </Text>
            </TouchableOpacity>
          ))}
        </View>
        <TouchableOpacity
          style={[styles.purchaseBtn, !selected && styles.purchaseBtnDisabled]}
          disabled={!selected}
          onPress={() =>
            Alert.alert('Gift Card', `Purchase ${selected} TL gift card?`, [
              { text: 'Cancel', style: 'cancel' },
              { text: 'Confirm', onPress: () => Alert.alert('Success', 'Gift card purchased!') },
            ])
          }
        >
          <Text style={styles.purchaseBtnText}>
            {selected ? `Purchase ${selected} TL Gift Card` : 'Select an amount'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* My cards */}
      <Text style={styles.sectionTitle}>My Gift Cards</Text>
      <FlatList
        data={MY_CARDS}
        keyExtractor={(c) => c.id}
        contentContainerStyle={styles.list}
        ItemSeparatorComponent={() => <View style={{ height: Spacing.md }} />}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.cardTop}>
              <Ionicons name="gift-outline" size={32} color={Colors.primary} />
              <View>
                <Text style={styles.cardCode}>{item.code}</Text>
                <Text style={styles.cardExpiry}>Expires {item.expiryDate}</Text>
              </View>
            </View>
            <View style={styles.balanceRow}>
              <Text style={styles.balanceLabel}>Remaining Balance</Text>
              <Text style={styles.balanceValue}>{item.balance} TL</Text>
            </View>
            <View style={styles.progressBar}>
              <View
                style={[styles.progressFill, { width: `${(item.balance / item.total) * 100}%` as any }]}
              />
            </View>
            <Text style={styles.progressLabel}>{item.balance} / {item.total} TL used</Text>
            <TouchableOpacity
              style={styles.redeemBtn}
              onPress={() => Alert.alert('Redeem', `Redeem ${item.code}?`)}
            >
              <Text style={styles.redeemBtnText}>Redeem</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  buySection: {
    backgroundColor: Colors.surface,
    padding: Spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  buyTitle: { fontSize: FontSize.lg, fontWeight: FontWeight.bold, color: Colors.text, marginBottom: 4 },
  buySubtitle: { fontSize: FontSize.sm, color: Colors.textSecondary, marginBottom: Spacing.md },
  amountGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm, marginBottom: Spacing.md },
  amountChip: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.full,
    borderWidth: 1.5,
    borderColor: Colors.border,
    backgroundColor: Colors.background,
  },
  amountChipActive: { borderColor: Colors.primary, backgroundColor: Colors.primary + '12' },
  amountText: { fontSize: FontSize.md, fontWeight: FontWeight.semiBold, color: Colors.textSecondary },
  amountTextActive: { color: Colors.primary },
  purchaseBtn: {
    backgroundColor: Colors.primary,
    borderRadius: Radius.full,
    paddingVertical: Spacing.md,
    alignItems: 'center',
  },
  purchaseBtnDisabled: { backgroundColor: Colors.border },
  purchaseBtnText: { fontSize: FontSize.md, fontWeight: FontWeight.bold, color: Colors.surface },

  sectionTitle: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.bold,
    color: Colors.text,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.sm,
  },
  list: { paddingHorizontal: Spacing.lg, paddingBottom: Spacing.xxl },
  card: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.xl,
    padding: Spacing.lg,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  cardTop: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md, marginBottom: Spacing.md },
  cardCode: { fontSize: FontSize.md, fontWeight: FontWeight.bold, color: Colors.text, letterSpacing: 1 },
  cardExpiry: { fontSize: FontSize.xs, color: Colors.textMuted, marginTop: 2 },
  balanceRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: Spacing.sm },
  balanceLabel: { fontSize: FontSize.sm, color: Colors.textSecondary },
  balanceValue: { fontSize: FontSize.xl, fontWeight: FontWeight.bold, color: Colors.primary },
  progressBar: { height: 6, backgroundColor: Colors.border, borderRadius: Radius.full, marginBottom: 4 },
  progressFill: { height: 6, backgroundColor: Colors.primary, borderRadius: Radius.full },
  progressLabel: { fontSize: FontSize.xs, color: Colors.textMuted, marginBottom: Spacing.md },
  redeemBtn: {
    backgroundColor: Colors.primary + '12',
    borderRadius: Radius.full,
    paddingVertical: Spacing.sm,
    alignItems: 'center',
  },
  redeemBtnText: { fontSize: FontSize.sm, fontWeight: FontWeight.bold, color: Colors.primary },
});
