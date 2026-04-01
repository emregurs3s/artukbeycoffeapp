import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useAuthStore } from '../../../store/authStore';
import { Ionicons } from '@expo/vector-icons';
import { Colors, FontSize, FontWeight, Radius, Spacing } from '../../../constants';
import { HomeStackParamList } from '../../../types/navigation';

type WalletNav = NativeStackNavigationProp<HomeStackParamList>;

const DEPOSIT_AMOUNTS = [25, 50, 100, 150, 200];

const MOCK_TRANSACTIONS = [
  { id: '1', label: 'Espresso Macchiato', amount: -45, date: 'Today, 09:14' },
  { id: '2', label: 'Balance deposit', amount: 100, date: 'Yesterday, 14:30' },
  { id: '3', label: 'Cold Brew + Croissant', amount: -89, date: 'Mar 30, 11:05' },
  { id: '4', label: 'Gift card redeemed', amount: 50, date: 'Mar 28, 16:20' },
  { id: '5', label: 'Flat White', amount: -55, date: 'Mar 27, 08:45' },
];

export default function WalletScreen() {
  const navigation = useNavigation<WalletNav>();
  const user = useAuthStore((s) => s.user);

  const balance = user?.walletBalance ?? 0;
  const labCoins = user?.labCoins ?? 0;

  const handleDeposit = (amount: number) => {
    Alert.alert(
      'Deposit',
      `Add ${amount} TL to your wallet?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Confirm', onPress: () => Alert.alert('Success', `${amount} TL added!`) },
      ],
    );
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Balance card */}
        <View style={styles.balanceCard}>
          <Text style={styles.balanceLabel}>Wallet Balance</Text>
          <Text style={styles.balanceAmount}>{balance.toFixed(2)} TL</Text>
          <View style={styles.coinsRow}>
            <Text style={styles.coinsText}>{labCoins} LabCoins</Text>
          </View>
          <View style={styles.cardActions}>
            <TouchableOpacity
              style={styles.cardAction}
              onPress={() => navigation.navigate('QRPayment')}
            >
              <Ionicons name="qr-code-outline" size={20} color={Colors.surface} style={{ marginBottom: 2 }} />
              <Text style={styles.cardActionLabel}>Pay QR</Text>
            </TouchableOpacity>
            <View style={styles.cardActionDivider} />
            <TouchableOpacity
              style={styles.cardAction}
              onPress={() => navigation.navigate('CouponCodes')}
            >
              <Ionicons name="pricetag-outline" size={20} color={Colors.surface} style={{ marginBottom: 2 }} />
              <Text style={styles.cardActionLabel}>Coupons</Text>
            </TouchableOpacity>
            <View style={styles.cardActionDivider} />
            <TouchableOpacity
              style={styles.cardAction}
              onPress={() => navigation.navigate('GiftCards')}
            >
              <Ionicons name="gift-outline" size={20} color={Colors.surface} style={{ marginBottom: 2 }} />
              <Text style={styles.cardActionLabel}>Gift Cards</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Deposit section */}
        <Text style={styles.sectionTitle}>Deposit TL</Text>
        <View style={styles.depositGrid}>
          {DEPOSIT_AMOUNTS.map((amt) => (
            <TouchableOpacity
              key={amt}
              style={styles.depositChip}
              onPress={() => handleDeposit(amt)}
              activeOpacity={0.8}
            >
              <Text style={styles.depositChipText}>{amt} TL</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Transactions */}
        <Text style={styles.sectionTitle}>Recent Transactions</Text>
        <View style={styles.txCard}>
          {MOCK_TRANSACTIONS.map((tx, i) => (
            <View
              key={tx.id}
              style={[styles.txRow, i < MOCK_TRANSACTIONS.length - 1 && styles.txBorder]}
            >
              <View style={styles.txInfo}>
                <Text style={styles.txLabel}>{tx.label}</Text>
                <Text style={styles.txDate}>{tx.date}</Text>
              </View>
              <Text style={[styles.txAmount, tx.amount > 0 && styles.txAmountPos]}>
                {tx.amount > 0 ? '+' : ''}{tx.amount} TL
              </Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  content: { padding: Spacing.lg, paddingBottom: Spacing.xxl },

  balanceCard: {
    backgroundColor: Colors.primary,
    borderRadius: Radius.xl,
    padding: Spacing.lg,
    marginBottom: Spacing.lg,
  },
  balanceLabel: {
    fontSize: FontSize.sm,
    color: 'rgba(255,255,255,0.75)',
    fontWeight: FontWeight.medium,
  },
  balanceAmount: {
    fontSize: 40,
    fontWeight: FontWeight.bold,
    color: Colors.surface,
    marginTop: Spacing.xs,
  },
  coinsRow: { marginTop: Spacing.xs, marginBottom: Spacing.lg },
  coinsText: {
    fontSize: FontSize.sm,
    color: 'rgba(255,255,255,0.85)',
    fontWeight: FontWeight.medium,
  },
  cardActions: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: Radius.md,
    overflow: 'hidden',
  },
  cardAction: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: Spacing.sm,
  },
  cardActionDivider: {
    width: 1,
    backgroundColor: 'rgba(255,255,255,0.2)',
    marginVertical: Spacing.sm,
  },
  cardActionLabel: {
    fontSize: FontSize.xs,
    color: Colors.surface,
    fontWeight: FontWeight.medium,
  },

  sectionTitle: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.bold,
    color: Colors.text,
    marginBottom: Spacing.md,
    marginTop: Spacing.sm,
  },

  depositGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
    marginBottom: Spacing.lg,
  },
  depositChip: {
    borderWidth: 1.5,
    borderColor: Colors.primary,
    borderRadius: Radius.full,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
  },
  depositChipText: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.semiBold,
    color: Colors.primary,
  },

  txCard: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.xl,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  txRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
  },
  txBorder: { borderBottomWidth: 1, borderBottomColor: Colors.border },
  txInfo: { flex: 1 },
  txLabel: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.medium,
    color: Colors.text,
  },
  txDate: {
    fontSize: FontSize.xs,
    color: Colors.textMuted,
    marginTop: 2,
  },
  txAmount: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.semiBold,
    color: Colors.error,
  },
  txAmountPos: { color: Colors.success },
});
