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
import { Ionicons } from '@expo/vector-icons';
import { Colors, FontSize, FontWeight, Radius, Spacing } from '../../../constants';

const BENEFITS: { icon: React.ComponentProps<typeof Ionicons>['name']; title: string; desc: string }[] = [
  { icon: 'star-outline', title: 'Priority Access', desc: 'Early registration for workshops and events before anyone else' },
  { icon: 'pricetag-outline', title: 'Exclusive Discounts', desc: '15% off all online store purchases + free shipping on every order' },
  { icon: 'gift-outline', title: 'Double LabCoins', desc: 'Earn 2x LabCoins on every in-store purchase throughout the year' },
  { icon: 'cafe-outline', title: 'Monthly Gift', desc: 'Receive a curated coffee gift package every month at your door' },
  { icon: 'chatbubble-outline', title: 'Dedicated Support', desc: 'Direct access to your personal barista consultant via in-app chat' },
];

const PLANS = [
  { id: 'monthly', label: 'Monthly', price: '99 TL', period: '/month', popular: false },
  { id: 'annual', label: 'Annual', price: '79 TL', period: '/month (billed annually)', popular: true },
];

export default function EClubScreen() {
  const [selected, setSelected] = React.useState('annual');

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Hero */}
        <View style={styles.hero}>
          <Text style={styles.heroTitle}>Artukbey Kahvecisi E-Club</Text>
          <Text style={styles.heroSub}>Premium membership for true coffee lovers</Text>
        </View>

        {/* Benefits */}
        <Text style={styles.sectionTitle}>Member Benefits</Text>
        {BENEFITS.map((b) => (
          <View key={b.title} style={styles.benefitRow}>
            <Ionicons name={b.icon} size={26} color={Colors.primary} style={styles.benefitIcon} />
            <View style={styles.benefitInfo}>
              <Text style={styles.benefitTitle}>{b.title}</Text>
              <Text style={styles.benefitDesc}>{b.desc}</Text>
            </View>
          </View>
        ))}

        {/* Pricing */}
        <Text style={styles.sectionTitle}>Choose Your Plan</Text>
        <View style={styles.planRow}>
          {PLANS.map((plan) => (
            <TouchableOpacity
              key={plan.id}
              style={[styles.planCard, selected === plan.id && styles.planCardActive]}
              onPress={() => setSelected(plan.id)}
            >
              {plan.popular && (
                <View style={styles.popularBadge}>
                  <Text style={styles.popularText}>Best Value</Text>
                </View>
              )}
              <Text style={[styles.planLabel, selected === plan.id && styles.planLabelActive]}>{plan.label}</Text>
              <Text style={[styles.planPrice, selected === plan.id && styles.planPriceActive]}>{plan.price}</Text>
              <Text style={[styles.planPeriod, selected === plan.id && styles.planPeriodActive]}>{plan.period}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity
          style={styles.joinBtn}
          onPress={() =>
            Alert.alert('Join E-Club', 'Proceed to payment?', [
              { text: 'Cancel', style: 'cancel' },
              { text: 'Join Now', onPress: () => Alert.alert('Welcome!', 'You are now an E-Club member!') },
            ])
          }
        >
          <Text style={styles.joinBtnText}>Join E-Club</Text>
        </TouchableOpacity>

        <Text style={styles.terms}>Cancel anytime. No hidden fees. Full benefits from day one.</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  content: { padding: Spacing.lg, paddingBottom: Spacing.xxl },
  hero: {
    backgroundColor: Colors.primary,
    borderRadius: Radius.xl,
    padding: Spacing.xl,
    alignItems: 'center',
    marginBottom: Spacing.xl,
  },
  heroTitle: { fontSize: FontSize.xxl, fontWeight: FontWeight.bold, color: Colors.surface, marginBottom: 4 },
  heroSub: { fontSize: FontSize.md, color: 'rgba(255,255,255,0.85)', textAlign: 'center' },
  sectionTitle: { fontSize: FontSize.lg, fontWeight: FontWeight.bold, color: Colors.text, marginBottom: Spacing.md },
  benefitRow: {
    flexDirection: 'row', alignItems: 'flex-start',
    backgroundColor: Colors.surface, borderRadius: Radius.xl,
    padding: Spacing.md, marginBottom: Spacing.sm,
    shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 1,
  },
  benefitIcon: { marginRight: Spacing.md, width: 34 },
  benefitInfo: { flex: 1 },
  benefitTitle: { fontSize: FontSize.md, fontWeight: FontWeight.semiBold, color: Colors.text },
  benefitDesc: { fontSize: FontSize.sm, color: Colors.textSecondary, marginTop: 2, lineHeight: 20 },
  planRow: { flexDirection: 'row', gap: Spacing.md, marginBottom: Spacing.lg },
  planCard: {
    flex: 1, borderRadius: Radius.xl, padding: Spacing.lg, alignItems: 'center',
    backgroundColor: Colors.surface, borderWidth: 2, borderColor: Colors.border,
  },
  planCardActive: { borderColor: Colors.primary, backgroundColor: Colors.primary + '08' },
  popularBadge: {
    backgroundColor: Colors.primary, borderRadius: Radius.full,
    paddingHorizontal: Spacing.sm, paddingVertical: 2, marginBottom: Spacing.sm,
  },
  popularText: { fontSize: FontSize.xs, fontWeight: FontWeight.bold, color: Colors.surface },
  planLabel: { fontSize: FontSize.md, fontWeight: FontWeight.semiBold, color: Colors.textSecondary, marginBottom: 4 },
  planLabelActive: { color: Colors.primary },
  planPrice: { fontSize: FontSize.xxl, fontWeight: FontWeight.bold, color: Colors.text },
  planPriceActive: { color: Colors.primary },
  planPeriod: { fontSize: FontSize.xs, color: Colors.textMuted, textAlign: 'center', marginTop: 2 },
  planPeriodActive: { color: Colors.primary },
  joinBtn: {
    backgroundColor: Colors.primary, borderRadius: Radius.full,
    paddingVertical: Spacing.md, alignItems: 'center', marginBottom: Spacing.md,
  },
  joinBtnText: { fontSize: FontSize.md, fontWeight: FontWeight.bold, color: Colors.surface },
  terms: { fontSize: FontSize.xs, color: Colors.textMuted, textAlign: 'center' },
});
