import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, FontSize, FontWeight, Radius, Spacing } from '../../../constants';

const FAQS = [
  {
    q: 'What are LabCoins?',
    a: 'LabCoins are our loyalty points. You earn them with every purchase and can redeem them for free drinks and discounts.',
  },
  {
    q: 'How do I earn LabCoins?',
    a: 'You earn 1 LabCoin for every 10 TL spent at any Artukbey Kahvecisi location. Bonus coins are awarded during special campaigns.',
  },
  {
    q: 'Can I use the app to pay in-store?',
    a: 'Yes! Use the QR Payment feature in the Wallet tab to scan at checkout. Your balance and LabCoins will be updated instantly.',
  },
  {
    q: 'How do I load money into my wallet?',
    a: 'Open the Wallet tab, tap "Add Balance", and choose an amount. Payment is processed via your saved card or bank transfer.',
  },
  {
    q: 'Can I send my gift card to someone else?',
    a: 'Yes, gift cards can be sent digitally by sharing the code. The recipient adds it in the Wallet > Gift Cards screen.',
  },
  {
    q: 'How do I register for a workshop?',
    a: 'Go to Other > Workshops, pick an event, and tap Register. Payment is taken at checkout and your spot is confirmed via email.',
  },
  {
    q: 'What is Artukbey Kahvecisi E-Club?',
    a: 'E-Club is our premium membership tier. Members get early access to new products, exclusive discounts, and priority workshop registration.',
  },
  {
    q: 'How do I contact customer support?',
    a: 'You can reach us at destek@espressolab.com or call +90 212 444 38 00 on weekdays between 09:00 - 18:00.',
  },
];

export default function FAQScreen() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {FAQS.map((faq, i) => (
          <TouchableOpacity
            key={i}
            style={[styles.item, open === i && styles.itemOpen]}
            onPress={() => setOpen(open === i ? null : i)}
            activeOpacity={0.8}
          >
            <View style={styles.row}>
              <Text style={[styles.question, open === i && styles.questionOpen]} numberOfLines={open === i ? undefined : 2}>
                {faq.q}
              </Text>
              <Text style={[styles.chevron, open === i && styles.chevronOpen]}>›</Text>
            </View>
            {open === i && (
              <Text style={styles.answer}>{faq.a}</Text>
            )}
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  content: { padding: Spacing.lg, paddingBottom: Spacing.xxl, gap: Spacing.sm },
  item: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.xl,
    padding: Spacing.lg,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 1,
  },
  itemOpen: {
    borderLeftWidth: 3,
    borderLeftColor: Colors.primary,
  },
  row: { flexDirection: 'row', alignItems: 'center' },
  question: {
    flex: 1,
    fontSize: FontSize.md,
    fontWeight: FontWeight.semiBold,
    color: Colors.text,
    marginRight: Spacing.sm,
  },
  questionOpen: { color: Colors.primary },
  chevron: {
    fontSize: 22,
    color: Colors.textMuted,
    transform: [{ rotate: '90deg' }],
  },
  chevronOpen: {
    color: Colors.primary,
    transform: [{ rotate: '270deg' }],
  },
  answer: {
    marginTop: Spacing.md,
    fontSize: FontSize.md,
    color: Colors.textSecondary,
    lineHeight: 22,
  },
});
