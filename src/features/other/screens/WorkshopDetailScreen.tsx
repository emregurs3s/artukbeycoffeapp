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
import { OtherStackParamList } from '../../../types/navigation';
import { Ionicons } from '@expo/vector-icons';
import { Colors, FontSize, FontWeight, Radius, Spacing } from '../../../constants';

type Props = NativeStackScreenProps<OtherStackParamList, 'WorkshopDetail'>;

const WORKSHOPS: Record<string, {
  title: string; date: string; time: string; duration: string;
  location: string; address: string; seats: number; price: string;
  instructor: string; description: string; includes: string[];
}> = {
  '1': {
    title: 'Latte Art Basics',
    date: 'Apr 12, 2026', time: '14:00', duration: '2.5 hours',
    location: 'Şişli Branch', address: 'Halaskargazi Cad. No:38, Şişli',
    seats: 8, price: '250 TL',
    instructor: 'Barista Mehmet Y.',
    description: 'Learn the fundamentals of latte art in this hands-on workshop. You will practice milk steaming, free pouring, and etching techniques under the guidance of our head barista.',
    includes: ['Espresso shots & milk', 'Workshop certificate', 'Artukbey Kahvecisi tote bag', '10% store discount'],
  },
};

export default function WorkshopDetailScreen({ route, navigation }: Props) {
  const w = WORKSHOPS[route.params.id] ?? WORKSHOPS['1'];

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.hero}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.backText}>←</Text>
        </TouchableOpacity>
        <Text style={styles.heroTitle}>{w.title}</Text>
        <Text style={styles.heroInstructor}>with {w.instructor}</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* Meta */}
        <View style={styles.metaCard}>
          {[
            { icon: 'calendar-outline' as const, label: w.date },
            { icon: 'time-outline' as const, label: `${w.time} (${w.duration})` },
            { icon: 'location-outline' as const, label: w.location },
            { icon: 'home-outline' as const, label: w.address },
            { icon: 'people-outline' as const, label: `${w.seats} seats available` },
          ].map((row) => (
            <View key={row.label} style={styles.metaRow}>
              <Ionicons name={row.icon} size={18} color={Colors.primary} style={styles.metaIcon} />
              <Text style={styles.metaText}>{row.label}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.sectionTitle}>About</Text>
        <Text style={styles.description}>{w.description}</Text>

        <Text style={styles.sectionTitle}>What’s Included</Text>
        <View style={styles.includesCard}>
          {w.includes.map((item) => (
            <View key={item} style={styles.includeRow}>
              <Text style={styles.checkmark}>✓</Text>
              <Text style={styles.includeText}>{item}</Text>
            </View>
          ))}
        </View>
      </ScrollView>

      <View style={styles.bottomBar}>
        <View>
          <Text style={styles.priceLabel}>Price per person</Text>
          <Text style={styles.price}>{w.price}</Text>
        </View>
        <TouchableOpacity
          style={styles.registerBtn}
          onPress={() =>
            Alert.alert('Confirm Registration', `Register for ${w.title} on ${w.date}?`, [
              { text: 'Cancel', style: 'cancel' },
              { text: 'Register', onPress: () => Alert.alert('Done!', 'You are registered. Check your email for confirmation.') },
            ])
          }
        >
          <Text style={styles.registerBtnText}>Register Now</Text>
        </TouchableOpacity>
      </View>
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
    position: 'absolute', top: Spacing.md, left: Spacing.md,
    width: 38, height: 38, borderRadius: Radius.full,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center', justifyContent: 'center',
  },
  backText: { fontSize: FontSize.xl, color: Colors.surface, fontWeight: FontWeight.bold },
  heroTitle: { fontSize: FontSize.xl, fontWeight: FontWeight.bold, color: Colors.surface, textAlign: 'center' },
  heroInstructor: { fontSize: FontSize.sm, color: 'rgba(255,255,255,0.8)', marginTop: 4 },
  content: { padding: Spacing.lg, paddingBottom: 100 },
  metaCard: {
    backgroundColor: Colors.surface, borderRadius: Radius.xl,
    padding: Spacing.lg, marginBottom: Spacing.lg,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 8, elevation: 2,
  },
  metaRow: { flexDirection: 'row', alignItems: 'center', marginBottom: Spacing.sm },
  metaIcon: { width: 28 },
  metaText: { fontSize: FontSize.md, color: Colors.text },
  sectionTitle: { fontSize: FontSize.lg, fontWeight: FontWeight.bold, color: Colors.text, marginBottom: Spacing.sm },
  description: { fontSize: FontSize.md, color: Colors.textSecondary, lineHeight: 24, marginBottom: Spacing.lg },
  includesCard: {
    backgroundColor: Colors.surface, borderRadius: Radius.xl,
    padding: Spacing.lg,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 8, elevation: 2,
  },
  includeRow: { flexDirection: 'row', alignItems: 'center', marginBottom: Spacing.sm },
  checkmark: { fontSize: FontSize.lg, color: Colors.success, marginRight: Spacing.md, fontWeight: FontWeight.bold },
  includeText: { fontSize: FontSize.md, color: Colors.text },
  bottomBar: {
    position: 'absolute', bottom: 0, left: 0, right: 0,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    padding: Spacing.lg, backgroundColor: Colors.surface,
    borderTopWidth: 1, borderTopColor: Colors.border,
  },
  priceLabel: { fontSize: FontSize.xs, color: Colors.textSecondary },
  price: { fontSize: FontSize.xl, fontWeight: FontWeight.bold, color: Colors.primary },
  registerBtn: {
    backgroundColor: Colors.primary, borderRadius: Radius.full,
    paddingHorizontal: Spacing.xl, paddingVertical: Spacing.md,
  },
  registerBtnText: { fontSize: FontSize.md, fontWeight: FontWeight.bold, color: Colors.surface },
});
