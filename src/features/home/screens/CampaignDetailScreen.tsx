import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { HomeStackParamList } from '../../../types/navigation';
import { Colors, FontSize, FontWeight, Radius, Spacing } from '../../../constants';
import { MOCK_CAMPAIGNS } from '../data/mockData';

type Props = NativeStackScreenProps<HomeStackParamList, 'CampaignDetail'>;

export default function CampaignDetailScreen({ route, navigation }: Props) {
  const campaign = MOCK_CAMPAIGNS.find((c) => c.id === route.params.id) ?? MOCK_CAMPAIGNS[0];

  return (
    <SafeAreaView style={styles.safe}>
      {/* Hero */}
      <View style={[styles.hero, { backgroundColor: campaign.imageColor }]}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Text style={styles.backText}>←</Text>
        </TouchableOpacity>
        {campaign.tag && (
          <View style={styles.tag}>
            <Text style={styles.tagText}>{campaign.tag}</Text>
          </View>
        )}
        <Text style={styles.heroTitle}>{campaign.title}</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.subtitle}>{campaign.subtitle}</Text>

        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>How it works</Text>
          {[
            '1. Purchase any eligible item at participating Artukbey Kahvecisi locations.',
            '2. Your LabCoins will be automatically credited to your account.',
            '3. Redeem your coins for a free 12 oz beverage of your choice.',
          ].map((step) => (
            <Text key={step} style={[styles.infoText, { marginBottom: 4 }]}>{step}</Text>
          ))}
        </View>

        <View style={styles.termsCard}>
          <Text style={styles.termsTitle}>Terms & Conditions</Text>
          {[
            '• Valid at all Artukbey Kahvecisi locations',
            '• Cannot be combined with other offers',
            '• Offer valid while supplies last',
            '• Artukbey Kahvecisi reserves the right to modify or cancel this offer',
          ].map((term) => (
            <Text key={term} style={[styles.termsText, { marginBottom: 2 }]}>{term}</Text>
          ))}
        </View>

        <TouchableOpacity style={styles.ctaBtn}>
          <Text style={styles.ctaBtnText}>Claim Offer</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },

  hero: {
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
  backText: {
    fontSize: FontSize.xl,
    color: Colors.surface,
    fontWeight: FontWeight.bold,
  },
  tag: {
    backgroundColor: 'rgba(255,255,255,0.25)',
    borderRadius: Radius.full,
    paddingHorizontal: Spacing.md,
    paddingVertical: 2,
    marginBottom: Spacing.md,
  },
  tagText: {
    fontSize: FontSize.sm,
    color: Colors.surface,
    fontWeight: FontWeight.semiBold,
  },
  heroEmoji: { fontSize: 56, marginBottom: Spacing.md },
  heroTitle: {
    fontSize: FontSize.xxl,
    fontWeight: FontWeight.bold,
    color: Colors.surface,
    textAlign: 'center',
  },

  content: { padding: Spacing.lg, paddingBottom: Spacing.xxl },
  subtitle: {
    fontSize: FontSize.md,
    color: Colors.textSecondary,
    lineHeight: 24,
    marginBottom: Spacing.lg,
  },

  infoCard: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.xl,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  infoTitle: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.bold,
    color: Colors.text,
    marginBottom: Spacing.sm,
  },
  infoText: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
    lineHeight: 22,
  },

  termsCard: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.xl,
    padding: Spacing.lg,
    marginBottom: Spacing.lg,
    borderLeftWidth: 3,
    borderLeftColor: Colors.warning,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  termsTitle: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.bold,
    color: Colors.text,
    marginBottom: Spacing.sm,
  },
  termsText: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
    lineHeight: 22,
  },

  ctaBtn: {
    backgroundColor: Colors.primary,
    borderRadius: Radius.full,
    paddingVertical: Spacing.md,
    alignItems: 'center',
  },
  ctaBtnText: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.bold,
    color: Colors.surface,
  },
});
