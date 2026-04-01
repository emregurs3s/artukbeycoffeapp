import React from 'react';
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
import { MOCK_CAMPAIGNS, Campaign } from '../data/mockData';
import { HomeStackParamList } from '../../../types/navigation';

type HomeNav = NativeStackNavigationProp<HomeStackParamList, 'Campaigns'>;

export default function CampaignsScreen() {
  const navigation = useNavigation<HomeNav>();

  const renderItem = ({ item }: ListRenderItemInfo<Campaign>) => (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: item.imageColor }]}
      onPress={() => navigation.navigate('CampaignDetail', { id: item.id })}
      activeOpacity={0.88}
    >
      {item.tag && (
        <View style={styles.tag}>
          <Text style={styles.tagText}>{item.tag}</Text>
        </View>
      )}
      <Ionicons name="gift-outline" size={36} color={Colors.surface} style={{ marginBottom: Spacing.sm }} />
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.subtitle} numberOfLines={3}>{item.subtitle}</Text>
      <View style={styles.cta}>
        <Text style={styles.ctaText}>View Details →</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safe}>
      <FlatList
        data={MOCK_CAMPAIGNS}
        renderItem={renderItem}
        keyExtractor={(c) => c.id}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={{ height: Spacing.md }} />}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  content: { padding: Spacing.lg, paddingBottom: Spacing.xxl },
  card: {
    borderRadius: Radius.xl,
    padding: Spacing.lg,
    minHeight: 160,
  },
  tag: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.25)',
    borderRadius: Radius.full,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    marginBottom: Spacing.sm,
  },
  tagText: {
    fontSize: FontSize.xs,
    fontWeight: FontWeight.semiBold,
    color: Colors.surface,
  },
  title: {
    fontSize: FontSize.xl,
    fontWeight: FontWeight.bold,
    color: Colors.surface,
    marginBottom: Spacing.xs,
  },
  subtitle: {
    fontSize: FontSize.md,
    color: 'rgba(255,255,255,0.85)',
    lineHeight: 22,
    marginBottom: Spacing.md,
  },
  cta: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: Radius.full,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  ctaText: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.semiBold,
    color: Colors.surface,
  },
});
