import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ListRenderItemInfo,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { Colors, FontSize, FontWeight, Radius, Spacing } from '../../../constants';
import { OtherStackParamList } from '../../../types/navigation';

type OtherNav = NativeStackNavigationProp<OtherStackParamList>;

interface Workshop {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  seats: number;
  price: string;
  tag: string;
}

const WORKSHOPS: Workshop[] = [
  { id: '1', title: 'Latte Art Basics', date: 'Apr 12, 2026', time: '14:00', location: 'Şişli Branch', seats: 8, price: '250 TL', tag: 'Beginner' },
  { id: '2', title: 'Filter Coffee Masterclass', date: 'Apr 19, 2026', time: '11:00', location: 'Kadıköy Branch', seats: 12, price: '350 TL', tag: 'Intermediate' },
  { id: '3', title: 'Espresso Pull & Tasting', date: 'Apr 26, 2026', time: '16:00', location: 'Beşiktaş Branch', seats: 6, price: '300 TL', tag: 'All Levels' },
  { id: '4', title: 'Home Barista Series Vol.2', date: 'May 3, 2026', time: '13:00', location: 'Nişantaşı Branch', seats: 10, price: '400 TL', tag: 'Advanced' },
];

const TAG_COLORS: Record<string, string> = {
  Beginner: '#27AE60',
  Intermediate: '#F39C12',
  Advanced: '#C0392B',
  'All Levels': '#2980B9',
};

export default function WorkshopsScreen() {
  const navigation = useNavigation<OtherNav>();
  const [filter, setFilter] = useState<string>('All');

  const tags = ['All', 'Beginner', 'Intermediate', 'Advanced', 'All Levels'];
  const filtered = filter === 'All' ? WORKSHOPS : WORKSHOPS.filter((w) => w.tag === filter);

  const renderItem = ({ item }: ListRenderItemInfo<Workshop>) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate('WorkshopDetail', { id: item.id })}
      activeOpacity={0.85}
    >
      <View style={styles.cardHeader}>
        <View style={styles.emojiBox}>
          <Ionicons name="cafe-outline" size={22} color={Colors.primary} />
        </View>
        <View style={styles.headerInfo}>
          <Text style={styles.title}>{item.title}</Text>
          <View style={[styles.tagBadge, { backgroundColor: (TAG_COLORS[item.tag] ?? Colors.primary) + '20' }]}>
            <Text style={[styles.tagText, { color: TAG_COLORS[item.tag] ?? Colors.primary }]}>{item.tag}</Text>
          </View>
        </View>
        <Text style={styles.price}>{item.price}</Text>
      </View>
      <View style={styles.metaRow}>
        <Ionicons name="calendar-outline" size={12} color={Colors.textSecondary} />
        <Text style={styles.metaText}> {item.date}</Text>
        <Ionicons name="time-outline" size={12} color={Colors.textSecondary} />
        <Text style={styles.metaText}> {item.time}</Text>
        <Ionicons name="location-outline" size={12} color={Colors.textSecondary} />
        <Text style={styles.metaText}> {item.location}</Text>
      </View>
      <View style={styles.footer}>
        <Text style={styles.seats}>{item.seats} seats available</Text>
        <View style={styles.registerBtn}>
          <Text style={styles.registerText}>Register</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safe}>
      {/* Filter chips */}
      <View style={styles.filterRow}>
        {tags.map((t) => (
          <TouchableOpacity
            key={t}
            style={[styles.chip, filter === t && styles.chipActive]}
            onPress={() => setFilter(t)}
          >
            <Text style={[styles.chipText, filter === t && styles.chipTextActive]}>{t}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <FlatList
        data={filtered}
        renderItem={renderItem}
        keyExtractor={(w) => w.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={{ height: Spacing.md }} />}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  filterRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.xs,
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
    backgroundColor: Colors.surface,
    borderRadius: Radius.xl,
    padding: Spacing.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  cardHeader: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: Spacing.sm },
  emojiBox: {
    width: 44, height: 44, borderRadius: Radius.md,
    backgroundColor: Colors.primary + '18',
    alignItems: 'center', justifyContent: 'center',
    marginRight: Spacing.md,
  },
  headerInfo: { flex: 1 },
  title: { fontSize: FontSize.md, fontWeight: FontWeight.bold, color: Colors.text, marginBottom: 4 },
  tagBadge: { alignSelf: 'flex-start', borderRadius: Radius.full, paddingHorizontal: Spacing.sm, paddingVertical: 2 },
  tagText: { fontSize: FontSize.xs, fontWeight: FontWeight.semiBold },
  price: { fontSize: FontSize.md, fontWeight: FontWeight.bold, color: Colors.primary },
  metaRow: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm, marginBottom: Spacing.sm },
  metaText: { fontSize: FontSize.xs, color: Colors.textSecondary },
  footer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  seats: { fontSize: FontSize.sm, color: Colors.textSecondary },
  registerBtn: {
    backgroundColor: Colors.primary,
    borderRadius: Radius.full,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.xs,
  },
  registerText: { fontSize: FontSize.sm, fontWeight: FontWeight.bold, color: Colors.surface },
});
