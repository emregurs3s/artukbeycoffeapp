import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors, FontSize, FontWeight, Radius, Spacing } from '../../../constants';

const STORES = [
  { id: '1', name: 'Artukbey Kahvecisi Şişli', district: 'Şişli', distance: '0.3 km', isOpen: true, hours: '07:00–22:00' },
  { id: '2', name: 'Artukbey Kahvecisi Nişantaşı', district: 'Nişantaşı', distance: '0.9 km', isOpen: true, hours: '07:30–23:00' },
  { id: '3', name: 'Artukbey Kahvecisi Beşiktaş', district: 'Beşiktaş', distance: '2.1 km', isOpen: false, hours: '08:00–21:00' },
  { id: '4', name: 'Artukbey Kahvecisi Kadıköy', district: 'Kadıköy', distance: '5.4 km', isOpen: true, hours: '07:00–23:00' },
  { id: '5', name: 'Artukbey Kahvecisi Bakırköy', district: 'Bakırköy', distance: '8.2 km', isOpen: true, hours: '08:00–22:00' },
];

export default function EslabFinderScreen() {
  const [search, setSearch] = useState('');

  const filtered = STORES.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.district.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <SafeAreaView style={styles.safe}>
      {/* Map placeholder */}
      <View style={styles.mapPlaceholder}>
        <Ionicons name="map-outline" size={40} color={Colors.textSecondary} style={{ marginBottom: Spacing.xs }} />
        <Text style={styles.mapText}>Map View</Text>
        <Text style={styles.mapSub}>react-native-maps integration</Text>
      </View>

      {/* Search */}
      <View style={styles.searchBar}>
        <Ionicons name="search-outline" size={16} color={Colors.textMuted} style={{ marginRight: Spacing.sm }} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search by name or district..."
          placeholderTextColor={Colors.textMuted}
          value={search}
          onChangeText={setSearch}
        />
      </View>

      {/* Nearest stores */}
      <FlatList
        data={filtered}
        keyExtractor={(s) => s.id}
        contentContainerStyle={styles.list}
        ItemSeparatorComponent={() => <View style={{ height: 1, backgroundColor: Colors.border }} />}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.row}
            onPress={() => Alert.alert(item.name, `Distance: ${item.distance}\nHours: ${item.hours}`)}
            activeOpacity={0.7}
          >
            <View style={styles.iconBox}>
              <Ionicons name="cafe-outline" size={20} color={Colors.primary} />
            </View>
            <View style={styles.info}>
              <Text style={styles.storeName}>{item.name}</Text>
              <Text style={styles.storeHours}>{item.hours}</Text>
            </View>
            <View style={styles.right}>
              <Text style={styles.distance}>{item.distance}</Text>
              <View style={[styles.dot, { backgroundColor: item.isOpen ? Colors.success : Colors.error }]} />
            </View>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  mapPlaceholder: {
    height: 200,
    backgroundColor: Colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mapText: { fontSize: FontSize.lg, fontWeight: FontWeight.bold, color: Colors.textSecondary },
  mapSub: { fontSize: FontSize.xs, color: Colors.textMuted },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  searchInput: { flex: 1, fontSize: FontSize.md, color: Colors.text },
  list: { paddingBottom: Spacing.xxl },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    paddingHorizontal: Spacing.lg,
    backgroundColor: Colors.surface,
  },
  iconBox: {
    width: 40, height: 40, borderRadius: Radius.md,
    backgroundColor: Colors.primary + '18',
    alignItems: 'center', justifyContent: 'center',
    marginRight: Spacing.md,
  },
  info: { flex: 1 },
  storeName: { fontSize: FontSize.md, fontWeight: FontWeight.semiBold, color: Colors.text },
  storeHours: { fontSize: FontSize.sm, color: Colors.textSecondary, marginTop: 2 },
  right: { alignItems: 'flex-end', gap: 4 },
  distance: { fontSize: FontSize.sm, fontWeight: FontWeight.semiBold, color: Colors.primary },
  dot: { width: 8, height: 8, borderRadius: 4 },
});
