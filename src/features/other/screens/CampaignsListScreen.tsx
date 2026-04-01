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

const FILTERS = ['All', 'Active', 'Upcoming', 'Expired'];

type CampaignIcon = React.ComponentProps<typeof Ionicons>['name'];

const CAMPAIGNS: { id: string; title: string; subtitle: string; tag: string; color: string; icon: CampaignIcon; ends: string }[] = [
  { id: '1', title: 'Double LabCoins Weekend', subtitle: 'Earn 2x LabCoins on all purchases this weekend', tag: 'Active', color: '#C0392B', icon: 'star-outline', ends: 'Apr 6, 2026' },
  { id: '2', title: 'Buy 5 Get 1 Free', subtitle: 'Collect 5 stamps and get your 6th drink free', tag: 'Active', color: '#8E44AD', icon: 'cafe-outline', ends: 'Apr 30, 2026' },
  { id: '3', title: 'Spring Collection Launch', subtitle: 'New seasonal drinks available at all branches', tag: 'Upcoming', color: '#27AE60', icon: 'leaf-outline', ends: 'May 1, 2026' },
  { id: '4', title: 'Refer a Friend', subtitle: 'Get 100 LabCoins for every friend you refer', tag: 'Active', color: '#2980B9', icon: 'people-outline', ends: 'May 15, 2026' },
  { id: '5', title: 'Winter Warmers', subtitle: 'Special hot drink discounts all winter', tag: 'Expired', color: '#7F8C8D', icon: 'snow-outline', ends: 'Mar 1, 2026' },
];

export default function CampaignsListScreen() {
  const [filter, setFilter] = useState('All');

  const filtered = filter === 'All' ? CAMPAIGNS : CAMPAIGNS.filter((c) => c.tag === filter);

  return (
    <SafeAreaView style={styles.safe}>
      {/* Filter */}
      <View style={styles.filterBar}>
        {FILTERS.map((f) => (
          <TouchableOpacity
            key={f}
            style={[styles.chip, filter === f && styles.chipActive]}
            onPress={() => setFilter(f)}
          >
            <Text style={[styles.chipText, filter === f && styles.chipTextActive]}>{f}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(c) => c.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={{ height: Spacing.md }} />}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[styles.card, { backgroundColor: item.color }, item.tag === 'Expired' && styles.cardExpired]}
            activeOpacity={0.88}
            onPress={() =>
              item.tag !== 'Expired'
                ? Alert.alert(item.title, item.subtitle)
                : Alert.alert('Expired', 'This campaign has ended.')
            }
          >
            <View style={styles.cardTop}>
              <Ionicons name={item.icon} size={24} color="rgba(255,255,255,0.9)" />
              <View style={styles.tagBadge}>
                <Text style={styles.tagText}>{item.tag}</Text>
              </View>
            </View>
            <Text style={styles.cardTitle}>{item.title}</Text>
            <Text style={styles.cardSubtitle} numberOfLines={2}>{item.subtitle}</Text>
            <Text style={styles.cardEnds}>
              {item.tag === 'Expired' ? 'Ended' : 'Ends'} {item.ends}
            </Text>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  filterBar: {
    flexDirection: 'row',
    gap: Spacing.sm,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  chip: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    borderRadius: Radius.full,
    backgroundColor: Colors.background,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  chipActive: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  chipText: { fontSize: FontSize.sm, color: Colors.textSecondary, fontWeight: FontWeight.medium },
  chipTextActive: { color: Colors.surface, fontWeight: FontWeight.semiBold },
  list: { padding: Spacing.lg, paddingBottom: Spacing.xxl },
  card: {
    borderRadius: Radius.xl,
    padding: Spacing.lg,
  },
  cardExpired: { opacity: 0.6 },
  cardTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: Spacing.sm },
  cardEmoji: { fontSize: 32 },
  tagBadge: {
    backgroundColor: 'rgba(255,255,255,0.25)',
    borderRadius: Radius.full,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
  },
  tagText: { fontSize: FontSize.xs, fontWeight: FontWeight.semiBold, color: Colors.surface },
  cardTitle: { fontSize: FontSize.lg, fontWeight: FontWeight.bold, color: Colors.surface, marginBottom: 4 },
  cardSubtitle: { fontSize: FontSize.md, color: 'rgba(255,255,255,0.85)', lineHeight: 22, marginBottom: Spacing.sm },
  cardEnds: { fontSize: FontSize.xs, color: 'rgba(255,255,255,0.7)', fontWeight: FontWeight.medium },
});
