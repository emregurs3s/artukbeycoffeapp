import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuthStore } from '../../../store/authStore';
import { Ionicons } from '@expo/vector-icons';
import { Colors, FontSize, FontWeight, Radius, Spacing } from '../../../constants';

const QR_MOCK = '█▀▀▀▀▀█ ▄ ▄▀█ █▀▀▀▀▀█\n█ ███ █ ▀▀▀▀  █ ███ █\n█ ▀▀▀ █ ██▀ ▀ █ ▀▀▀ █\n▀▀▀▀▀▀▀ █▄▀▄█ ▀▀▀▀▀▀▀\n▄▀▄▀▄▄▀ ▀█▀▄▄▀▄▀▄▀▄▀\n▀▀█▄▀▄▀ ▄█▀▄▄ ▀▄█▄▀▄\n█▀▀▀▀▀█ ▄▄█▀▄ ▀▄█▀▀▄\n█ ███ █ ██▀▄▀ ▄▄▄▀▄▄\n█ ▀▀▀ █ ▀▄▀█▄ ▀▄▀▄▀▄\n▀▀▀▀▀▀▀ ▀▀  ▀ ▀▀▀▀▀▀';

export default function QRPaymentScreen() {
  const user = useAuthStore((s) => s.user);
  const [mode, setMode] = useState<'qr' | 'barcode'>('qr');

  const balance = user?.walletBalance ?? 0;
  const labCoins = user?.labCoins ?? 0;

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        {/* Header info */}
        <View style={styles.infoCard}>
          <View style={styles.infoItem}>
            <Text style={styles.infoValue}>{balance.toFixed(2)} TL</Text>
            <Text style={styles.infoLabel}>Balance</Text>
          </View>
          <View style={styles.infoDivider} />
          <View style={styles.infoItem}>
            <Text style={styles.infoValue}>{labCoins}</Text>
            <Text style={styles.infoLabel}>LabCoins</Text>
          </View>
        </View>

        {/* Mode toggle */}
        <View style={styles.toggle}>
          <TouchableOpacity
            style={[styles.toggleBtn, mode === 'qr' && styles.toggleBtnActive]}
            onPress={() => setMode('qr')}
          >
            <Text style={[styles.toggleText, mode === 'qr' && styles.toggleTextActive]}>
              QR Code
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.toggleBtn, mode === 'barcode' && styles.toggleBtnActive]}
            onPress={() => setMode('barcode')}
          >
            <Text style={[styles.toggleText, mode === 'barcode' && styles.toggleTextActive]}>
              Barcode
            </Text>
          </TouchableOpacity>
        </View>

        {/* QR / Barcode display */}
        <View style={styles.qrCard}>
          {mode === 'qr' ? (
            <View style={styles.qrBox}>
              <Text style={styles.qrText}>{QR_MOCK}</Text>
            </View>
          ) : (
            <View style={styles.barcodeBox}>
              {Array.from({ length: 40 }).map((_, i) => (
                <View
                  key={i}
                  style={[
                    styles.barcodeLine,
                    { width: i % 3 === 0 ? 3 : i % 5 === 0 ? 5 : 2 },
                  ]}
                />
              ))}
            </View>
          )}
          <Text style={styles.qrHint}>Show this code to the cashier</Text>
        </View>

        {/* Gift drink section */}
        <View style={styles.giftRow}>
          <Ionicons name="cafe-outline" size={36} color={Colors.primary} style={{ marginRight: Spacing.md }} />
          <View style={styles.giftInfo}>
            <Text style={styles.giftTitle}>Gift Drink</Text>
            <Text style={styles.giftSub}>
              {labCoins >= 100
                ? 'You have enough LabCoins for a free drink!'
                : `Earn ${100 - labCoins} more LabCoins for a free drink`}
            </Text>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  container: {
    flex: 1,
    padding: Spacing.lg,
    alignItems: 'center',
  },

  infoCard: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    borderRadius: Radius.xl,
    width: '100%',
    marginBottom: Spacing.lg,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  infoItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: Spacing.md,
  },
  infoDivider: {
    width: 1,
    backgroundColor: Colors.border,
    marginVertical: Spacing.md,
  },
  infoValue: {
    fontSize: FontSize.xl,
    fontWeight: FontWeight.bold,
    color: Colors.primary,
  },
  infoLabel: {
    fontSize: FontSize.xs,
    color: Colors.textSecondary,
    marginTop: 2,
  },

  toggle: {
    flexDirection: 'row',
    backgroundColor: Colors.border,
    borderRadius: Radius.full,
    padding: 3,
    marginBottom: Spacing.lg,
  },
  toggleBtn: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.full,
  },
  toggleBtnActive: { backgroundColor: Colors.surface },
  toggleText: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.medium,
    color: Colors.textSecondary,
  },
  toggleTextActive: {
    color: Colors.text,
    fontWeight: FontWeight.semiBold,
  },

  qrCard: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.xl,
    padding: Spacing.xl,
    alignItems: 'center',
    width: '100%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
    marginBottom: Spacing.lg,
  },
  qrBox: {
    backgroundColor: Colors.surface,
    padding: Spacing.md,
    borderRadius: Radius.md,
    marginBottom: Spacing.md,
  },
  qrText: {
    fontFamily: 'monospace',
    fontSize: 11,
    lineHeight: 14,
    color: Colors.text,
    letterSpacing: 1,
  },
  barcodeBox: {
    flexDirection: 'row',
    alignItems: 'stretch',
    height: 120,
    gap: 2,
    marginBottom: Spacing.md,
    paddingHorizontal: Spacing.md,
  },
  barcodeLine: {
    backgroundColor: Colors.text,
    flex: 0,
  },
  qrHint: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
    marginTop: Spacing.sm,
  },

  giftRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: Radius.xl,
    padding: Spacing.lg,
    width: '100%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  giftInfo: { flex: 1 },
  giftTitle: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.bold,
    color: Colors.text,
  },
  giftSub: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
    marginTop: 2,
    lineHeight: 18,
  },
});
