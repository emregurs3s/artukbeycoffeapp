import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
  ListRenderItemInfo,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { Colors, FontSize, FontWeight, Radius, Spacing } from '../../../constants';
import { StoresStackParamList } from '../../../types/navigation';

type StoresNav = NativeStackNavigationProp<StoresStackParamList, 'Stores'>;

type ViewMode = 'list' | 'map';

interface Store {
  id: string;
  name: string;
  address: string;
  district: string;
  hours: string;
  distance: string;
  isOpen: boolean;
  services: string[];
}

const MOCK_STORES: Store[] = [
  {
    id: '1', name: 'Artukbey Kahvecisi Şişli',
    address: 'Halaskargazi Cad. No:38, Şişli',
    district: 'Şişli', hours: '07:00 - 22:00',
    distance: '0.3 km', isOpen: true,
    services: ['Dine-in', 'Take Away', 'Wi-Fi'],
  },
  {
    id: '2', name: 'Artukbey Kahvecisi Nişantaşı',
    address: 'Abdi İpekçi Cad. No:15, Nişantaşı',
    district: 'Nişantaşı', hours: '07:30 - 23:00',
    distance: '0.9 km', isOpen: true,
    services: ['Dine-in', 'Take Away'],
  },
  {
    id: '3', name: 'Artukbey Kahvecisi Beşiktaş',
    address: 'Barbaros Bulvarı No:72, Beşiktaş',
    district: 'Beşiktaş', hours: '08:00 - 21:00',
    distance: '2.1 km', isOpen: false,
    services: ['Dine-in', 'Take Away', 'Wi-Fi', 'Drive-through'],
  },
  {
    id: '4', name: 'Artukbey Kahvecisi Kadıköy',
    address: 'Moda Cad. No:44, Kadıköy',
    district: 'Kadıköy', hours: '07:00 - 23:00',
    distance: '5.4 km', isOpen: true,
    services: ['Dine-in', 'Take Away', 'Wi-Fi'],
  },
  {
    id: '5', name: 'Artukbey Kahvecisi Bakırköy',
    address: 'Zuhuratbaba Mah. No:8, Bakırköy',
    district: 'Bakırköy', hours: '08:00 - 22:00',
    distance: '8.2 km', isOpen: true,
    services: ['Take Away'],
  },
];

export default function StoresScreen() {
  const navigation = useNavigation<StoresNav>();
  const [viewMode, setViewMode] = useState<ViewMode>('list');
  const [search, setSearch] = useState('');

  const filtered = MOCK_STORES.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.district.toLowerCase().includes(search.toLowerCase()),
  );

  const renderStore = ({ item }: ListRenderItemInfo<Store>) => (
    <TouchableOpacity
      style={styles.storeCard}
      onPress={() => navigation.navigate('StoreDetail', { id: item.id })}
      activeOpacity={0.85}
    >
      <View style={styles.storeHeader}>
        <View style={styles.storeIconBox}>
          <Ionicons name="cafe-outline" size={20} color={Colors.primary} />
        </View>
        <View style={styles.storeMain}>
          <Text style={styles.storeName}>{item.name}</Text>
          <Text style={styles.storeAddress} numberOfLines={1}>{item.address}</Text>
        </View>
        <View style={styles.storeBadge}>
          <View style={[styles.statusDot, { backgroundColor: item.isOpen ? Colors.success : Colors.error }]} />
          <Text style={[styles.statusText, { color: item.isOpen ? Colors.success : Colors.error }]}>
            {item.isOpen ? 'Open' : 'Closed'}
          </Text>
        </View>
      </View>

      <View style={styles.storeMeta}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
          <Ionicons name="location-outline" size={13} color={Colors.textSecondary} />
          <Text style={styles.storeMetaText}>{item.distance}</Text>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
          <Ionicons name="time-outline" size={13} color={Colors.textSecondary} />
          <Text style={styles.storeMetaText}>{item.hours}</Text>
        </View>
      </View>

      <View style={styles.serviceRow}>
        {item.services.map((s) => (
          <View key={s} style={styles.serviceChip}>
            <Text style={styles.serviceText}>{s}</Text>
          </View>
        ))}
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safe}>
      {/* Search + Toggle */}
      <View style={styles.topBar}>
        <View style={styles.searchBox}>
          <Ionicons name="search-outline" size={16} color={Colors.textMuted} style={{ marginRight: Spacing.xs }} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search stores or districts..."
            placeholderTextColor={Colors.textMuted}
            value={search}
            onChangeText={setSearch}
          />
        </View>
        <View style={styles.viewToggle}>
          <TouchableOpacity
            style={[styles.viewBtn, viewMode === 'list' && styles.viewBtnActive]}
            onPress={() => setViewMode('list')}
          >
            <Ionicons name="list-outline" size={18} color={viewMode === 'list' ? Colors.surface : Colors.textSecondary} />
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.viewBtn, viewMode === 'map' && styles.viewBtnActive]}
            onPress={() => setViewMode('map')}
          >
            <Ionicons name="map-outline" size={18} color={viewMode === 'map' ? Colors.surface : Colors.textSecondary} />
          </TouchableOpacity>
        </View>
      </View>

      {viewMode === 'map' ? (
        <View style={styles.mapPlaceholder}>
          <Ionicons name="map-outline" size={64} color={Colors.textSecondary} style={{ marginBottom: Spacing.md }} />
          <Text style={styles.mapPlaceholderText}>Map view coming soon</Text>
          <Text style={styles.mapPlaceholderSub}>Integrate with react-native-maps</Text>
        </View>
      ) : (
        <FlatList
          data={filtered}
          renderItem={renderStore}
          keyExtractor={(s) => s.id}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
          ItemSeparatorComponent={() => <View style={{ height: Spacing.md }} />}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },

  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    gap: Spacing.sm,
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  searchBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.background,
    borderRadius: Radius.full,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  searchInput: {
    flex: 1,
    fontSize: FontSize.sm,
    color: Colors.text,
  },
  viewToggle: {
    flexDirection: 'row',
    backgroundColor: Colors.background,
    borderRadius: Radius.md,
    overflow: 'hidden',
  },
  viewBtn: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.sm,
  },
  viewBtnActive: { backgroundColor: Colors.primary },

  list: {
    padding: Spacing.lg,
    paddingBottom: Spacing.xxl,
  },

  storeCard: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.xl,
    padding: Spacing.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  storeHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: Spacing.sm,
  },
  storeIconBox: {
    width: 44,
    height: 44,
    borderRadius: Radius.md,
    backgroundColor: Colors.primary + '18',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  storeMain: { flex: 1 },
  storeName: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.bold,
    color: Colors.text,
  },
  storeAddress: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  storeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  statusText: {
    fontSize: FontSize.xs,
    fontWeight: FontWeight.semiBold,
  },

  storeMeta: {
    flexDirection: 'row',
    gap: Spacing.lg,
    marginBottom: Spacing.sm,
  },
  storeMetaText: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
  },

  serviceRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.xs,
  },
  serviceChip: {
    backgroundColor: Colors.background,
    borderRadius: Radius.full,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
  },
  serviceText: {
    fontSize: FontSize.xs,
    color: Colors.textSecondary,
    fontWeight: FontWeight.medium,
  },

  mapPlaceholder: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mapPlaceholderText: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.bold,
    color: Colors.text,
  },
  mapPlaceholderSub: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
    marginTop: Spacing.xs,
  },
});
