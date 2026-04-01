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
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { StoresStackParamList } from '../../../types/navigation';
import { Ionicons } from '@expo/vector-icons';
import { Colors, FontSize, FontWeight, Radius, Spacing } from '../../../constants';

type Props = NativeStackScreenProps<StoresStackParamList, 'StoreDetail'>;

const STORE_DATA: Record<string, {
  name: string; address: string; hours: string;
  phone: string; isOpen: boolean; services: string[];
  menuHighlights: { name: string; price: string }[];
}> = {
  '1': {
    name: 'Artukbey Kahvecisi Şişli',
    address: 'Halaskargazi Cad. No:38, Şişli, İstanbul',
    hours: '07:00 - 22:00',
    phone: '+90 212 555 01 01',
    isOpen: true,
    services: ['Dine-in', 'Take Away', 'Wi-Fi', 'Card Payment'],
    menuHighlights: [
      { name: 'Espresso', price: '45 TL' },
      { name: 'Flat White', price: '55 TL' },
      { name: 'Cold Brew', price: '65 TL' },
      { name: 'Croissant', price: '35 TL' },
    ],
  },
};

export default function StoreDetailScreen({ route, navigation }: Props) {
  const store = STORE_DATA[route.params.id] ?? STORE_DATA['1'];

  return (
    <SafeAreaView style={styles.safe}>
      {/* Hero */}
      <View style={styles.hero}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.backText}>←</Text>
        </TouchableOpacity>
        <Ionicons name="cafe-outline" size={52} color={Colors.surface} style={{ marginBottom: Spacing.sm }} />
        <Text style={styles.heroName}>{store.name}</Text>
        <View style={styles.statusRow}>
          <View style={[styles.statusDot, { backgroundColor: store.isOpen ? Colors.success : Colors.error }]} />
          <Text style={[styles.statusText, { color: store.isOpen ? Colors.success : Colors.error }]}>
            {store.isOpen ? 'Open Now' : 'Closed'}
          </Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* Info card */}
        <View style={styles.infoCard}>
          <View style={styles.infoRow}>
            <Ionicons name="location-outline" size={18} color={Colors.primary} style={styles.infoIcon} />
            <Text style={styles.infoText}>{store.address}</Text>
          </View>
          <View style={styles.infoRow}>
            <Ionicons name="time-outline" size={18} color={Colors.primary} style={styles.infoIcon} />
            <Text style={styles.infoText}>{store.hours}</Text>
          </View>
          <View style={styles.infoRow}>
            <Ionicons name="call-outline" size={18} color={Colors.primary} style={styles.infoIcon} />
            <TouchableOpacity onPress={() => Alert.alert('Call', store.phone)}>
              <Text style={[styles.infoText, { color: Colors.primary }]}>{store.phone}</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Services */}
        <Text style={styles.sectionTitle}>Services</Text>
        <View style={styles.serviceRow}>
          {store.services.map((s) => (
            <View key={s} style={styles.serviceChip}>
              <Text style={styles.serviceText}>{s}</Text>
            </View>
          ))}
        </View>

        {/* Menu highlights */}
        <Text style={styles.sectionTitle}>Menu Highlights</Text>
        <View style={styles.menuCard}>
          {store.menuHighlights.map((item, i) => (
            <View
              key={item.name}
              style={[styles.menuRow, i < store.menuHighlights.length - 1 && styles.menuBorder]}
            >
              <Ionicons name="cafe-outline" size={20} color={Colors.textSecondary} style={{ marginRight: Spacing.md }} />
              <Text style={styles.menuName}>{item.name}</Text>
              <Text style={styles.menuPrice}>{item.price}</Text>
            </View>
          ))}
        </View>

        {/* CTA */}
        <TouchableOpacity
          style={styles.orderBtn}
          onPress={() => Alert.alert('Order', 'Order functionality coming soon')}
        >
          <Text style={styles.orderBtnText}>Order from this store</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  hero: {
    backgroundColor: Colors.primary,
    padding: Spacing.lg,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.xl,
    alignItems: 'center',
  },
  backBtn: {
    position: 'absolute',
    top: Spacing.md,
    left: Spacing.md,
    width: 38,
    height: 38,
    borderRadius: Radius.full,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backText: { fontSize: FontSize.xl, color: Colors.surface, fontWeight: FontWeight.bold },
  heroName: { fontSize: FontSize.xl, fontWeight: FontWeight.bold, color: Colors.surface },
  statusRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: Spacing.xs },
  statusDot: { width: 7, height: 7, borderRadius: 4 },
  statusText: { fontSize: FontSize.sm, fontWeight: FontWeight.semiBold },

  content: { padding: Spacing.lg, paddingBottom: Spacing.xxl },
  infoCard: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.xl,
    padding: Spacing.lg,
    marginBottom: Spacing.lg,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  infoRow: { flexDirection: 'row', alignItems: 'center', marginBottom: Spacing.sm },
  infoIcon: { marginRight: Spacing.sm, width: 24 },
  infoText: { fontSize: FontSize.md, color: Colors.text, flex: 1 },

  sectionTitle: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.bold,
    color: Colors.text,
    marginBottom: Spacing.md,
  },
  serviceRow: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm, marginBottom: Spacing.lg },
  serviceChip: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.full,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  serviceText: { fontSize: FontSize.sm, color: Colors.text, fontWeight: FontWeight.medium },

  menuCard: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.xl,
    overflow: 'hidden',
    marginBottom: Spacing.lg,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  menuRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
  },
  menuBorder: { borderBottomWidth: 1, borderBottomColor: Colors.border },
  menuName: { flex: 1, fontSize: FontSize.md, color: Colors.text, fontWeight: FontWeight.medium },
  menuPrice: { fontSize: FontSize.md, fontWeight: FontWeight.bold, color: Colors.primary },

  orderBtn: {
    backgroundColor: Colors.primary,
    borderRadius: Radius.full,
    paddingVertical: Spacing.md,
    alignItems: 'center',
  },
  orderBtnText: { fontSize: FontSize.md, fontWeight: FontWeight.bold, color: Colors.surface },
});
