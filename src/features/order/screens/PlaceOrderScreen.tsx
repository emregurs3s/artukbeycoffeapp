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
import { Ionicons } from '@expo/vector-icons';
import { Colors, FontSize, FontWeight, Radius, Spacing } from '../../../constants';

type OrderMode = 'takeaway' | 'sendme';

const TAKEAWAY_STORES = [
  { id: '1', name: 'Artukbey Kahvecisi Şişli', address: 'Halaskargazi Cad. No:38', distance: '0.3 km', time: '10 min' },
  { id: '2', name: 'Artukbey Kahvecisi Nişantaşı', address: 'Abdi İpekçi Cad. No:15', distance: '0.9 km', time: '15 min' },
  { id: '3', name: 'Artukbey Kahvecisi Beşiktaş', address: 'Barbaros Bulvarı No:72', distance: '2.1 km', time: '25 min' },
];

const SENDME_OPTIONS: { id: string; icon: React.ComponentProps<typeof Ionicons>['name']; label: string; sub: string }[] = [
  { id: '1', icon: 'location-outline', label: 'Delivery Address', sub: 'Add or select a delivery address' },
  { id: '2', icon: 'person-outline', label: 'Send to Another Person', sub: 'Enter recipient name and address' },
  { id: '3', icon: 'business-outline', label: 'Send to Office', sub: 'Your saved office address' },
];

export default function PlaceOrderScreen() {
  const [mode, setMode] = useState<OrderMode>('takeaway');

  return (
    <SafeAreaView style={styles.safe}>
      {/* Mode toggle */}
      <View style={styles.toggleWrapper}>
        <View style={styles.toggle}>
          <TouchableOpacity
            style={[styles.toggleBtn, mode === 'takeaway' && styles.toggleBtnActive]}
            onPress={() => setMode('takeaway')}
          >
            <Text style={[styles.toggleText, mode === 'takeaway' && styles.toggleTextActive]}>
              Take Away
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.toggleBtn, mode === 'sendme' && styles.toggleBtnActive]}
            onPress={() => setMode('sendme')}
          >
            <Text style={[styles.toggleText, mode === 'sendme' && styles.toggleTextActive]}>
              Send Me
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {mode === 'takeaway' ? (
          <View>
            <Text style={styles.sectionTitle}>Nearby Stores</Text>
            {TAKEAWAY_STORES.map((store, i) => (
              <TouchableOpacity
                key={store.id}
                style={[styles.storeCard, i > 0 && { marginTop: Spacing.md }]}
                onPress={() => Alert.alert('Store Selected', `${store.name} selected`)}
                activeOpacity={0.8}
              >
                <View style={styles.storeIcon}>
                  <Ionicons name="cafe-outline" size={22} color={Colors.primary} />
                </View>
                <View style={styles.storeInfo}>
                  <Text style={styles.storeName}>{store.name}</Text>
                  <Text style={styles.storeAddress}>{store.address}</Text>
                </View>
                <View style={styles.storeMeta}>
                  <Text style={styles.storeDistance}>{store.distance}</Text>
                  <View style={styles.storeTimeBadge}>
                    <Text style={styles.storeTime}>{store.time}</Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        ) : (
          <View>
            <Text style={styles.sectionTitle}>Delivery Options</Text>
            {SENDME_OPTIONS.map((opt, i) => (
              <TouchableOpacity
                key={opt.id}
                style={[styles.optionCard, i > 0 && { marginTop: Spacing.md }]}
                onPress={() => Alert.alert('Option Selected', opt.label)}
                activeOpacity={0.8}
              >
                <Ionicons name={opt.icon} size={22} color={Colors.primary} style={styles.optionIcon} />
                <View style={styles.optionInfo}>
                  <Text style={styles.optionLabel}>{opt.label}</Text>
                  <Text style={styles.optionSub}>{opt.sub}</Text>
                </View>
                <Text style={styles.optionChevron}>›</Text>
              </TouchableOpacity>
            ))}

            <View style={styles.deliveryNote}>
              <Text style={styles.deliveryNoteText}>
  Estimated delivery time: 25–40 min
              </Text>
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  toggleWrapper: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  toggle: {
    flexDirection: 'row',
    backgroundColor: Colors.background,
    borderRadius: Radius.full,
    padding: 3,
  },
  toggleBtn: {
    flex: 1,
    paddingVertical: Spacing.sm,
    alignItems: 'center',
    borderRadius: Radius.full,
  },
  toggleBtnActive: { backgroundColor: Colors.primary },
  toggleText: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.semiBold,
    color: Colors.textSecondary,
  },
  toggleTextActive: { color: Colors.surface },

  content: { padding: Spacing.lg, paddingBottom: Spacing.xxl },
  sectionTitle: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.bold,
    color: Colors.text,
    marginBottom: Spacing.md,
  },

  storeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: Radius.xl,
    padding: Spacing.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  storeIcon: {
    width: 48,
    height: 48,
    borderRadius: Radius.md,
    backgroundColor: Colors.primary + '18',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  storeInfo: { flex: 1 },
  storeName: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.semiBold,
    color: Colors.text,
  },
  storeAddress: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  storeMeta: { alignItems: 'flex-end' },
  storeDistance: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
  },
  storeTimeBadge: {
    marginTop: 4,
    backgroundColor: Colors.primary + '18',
    borderRadius: Radius.full,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
  },
  storeTime: {
    fontSize: FontSize.xs,
    fontWeight: FontWeight.semiBold,
    color: Colors.primary,
  },

  optionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: Radius.xl,
    padding: Spacing.lg,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  optionIcon: { marginRight: Spacing.md },
  optionInfo: { flex: 1 },
  optionLabel: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.semiBold,
    color: Colors.text,
  },
  optionSub: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  optionChevron: {
    fontSize: FontSize.xl,
    color: Colors.textMuted,
  },

  deliveryNote: {
    marginTop: Spacing.lg,
    backgroundColor: Colors.surface,
    borderRadius: Radius.lg,
    padding: Spacing.md,
    borderLeftWidth: 3,
    borderLeftColor: Colors.primary,
  },
  deliveryNoteText: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
    lineHeight: 20,
  },
});
