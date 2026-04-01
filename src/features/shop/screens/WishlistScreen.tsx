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
import { ShopStackParamList } from '../../../types/navigation';

type ShopNav = NativeStackNavigationProp<ShopStackParamList>;

interface WishItem { id: string; name: string; price: number; category: string }

const INITIAL: WishItem[] = [
  { id: '2', name: 'Ethiopia Yirgacheffe', price: 329, category: 'Coffee Beans' },
  { id: '4', name: 'Ceramic Dripper V60', price: 459, category: 'Equipment' },
  { id: '6', name: 'Gift Set Premium', price: 599, category: 'Gifts' },
];

const CAT_ICONS: Record<string, React.ComponentProps<typeof Ionicons>['name']> = {
  'Coffee Beans': 'cafe-outline',
  'Equipment': 'construct-outline',
  'Gifts': 'gift-outline',
};
const CAT_COLORS: Record<string, string> = {
  'Coffee Beans': '#C0392B',
  'Equipment': '#2980B9',
  'Gifts': '#27AE60',
};

export default function WishlistScreen() {
  const navigation = useNavigation<ShopNav>();
  const [items, setItems] = useState<WishItem[]>(INITIAL);

  const remove = (id: string) => setItems((p) => p.filter((i) => i.id !== id));

  if (items.length === 0) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.empty}>
          <Ionicons name="heart-outline" size={52} color={Colors.primary} />
          <Text style={styles.emptyTitle}>No saved items</Text>
          <Text style={styles.emptySub}>Browse the store and save items you love</Text>
        </View>
      </SafeAreaView>
    );
  }

  const renderItem = ({ item }: ListRenderItemInfo<WishItem>) => (
    <View style={styles.row}>
      <TouchableOpacity
        style={styles.iconBox}
        onPress={() => navigation.navigate('ProductDetail', { id: item.id })}
      >
        <Ionicons name={CAT_ICONS[item.category] ?? 'cube-outline'} size={26} color={CAT_COLORS[item.category] ?? Colors.primary} />
      </TouchableOpacity>
      <TouchableOpacity
        style={styles.info}
        onPress={() => navigation.navigate('ProductDetail', { id: item.id })}
        activeOpacity={0.7}
      >
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.price}>{item.price} TL</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.addBtn} onPress={() => navigation.navigate('Cart')}>
        <Text style={styles.addBtnText}>Add</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.removeBtn} onPress={() => remove(item.id)}>
        <Text style={styles.removeBtnText}>✕</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.safe}>
      <FlatList
        data={items}
        renderItem={renderItem}
        keyExtractor={(i) => i.id}
        contentContainerStyle={styles.list}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  list: { padding: Spacing.lg, paddingBottom: Spacing.xxl },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: Radius.xl,
    padding: Spacing.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  separator: { height: Spacing.md },
  iconBox: {
    width: 52, height: 52,
    borderRadius: Radius.md,
    backgroundColor: Colors.background,
    alignItems: 'center', justifyContent: 'center',
    marginRight: Spacing.md,
  },
  emoji: { fontSize: 28 },
  info: { flex: 1 },
  name: { fontSize: FontSize.md, fontWeight: FontWeight.semiBold, color: Colors.text },
  price: { fontSize: FontSize.md, fontWeight: FontWeight.bold, color: Colors.primary, marginTop: 2 },
  addBtn: {
    backgroundColor: Colors.primary,
    borderRadius: Radius.full,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    marginRight: Spacing.sm,
  },
  addBtnText: { fontSize: FontSize.sm, fontWeight: FontWeight.semiBold, color: Colors.surface },
  removeBtn: {
    width: 32, height: 32,
    borderRadius: Radius.full,
    backgroundColor: Colors.background,
    alignItems: 'center', justifyContent: 'center',
  },
  removeBtnText: { fontSize: FontSize.md, color: Colors.textMuted },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  emptyIconBox: { marginBottom: Spacing.md },
  emptyTitle: { fontSize: FontSize.xl, fontWeight: FontWeight.bold, color: Colors.text },
  emptySub: { fontSize: FontSize.md, color: Colors.textSecondary, marginTop: Spacing.xs, textAlign: 'center', paddingHorizontal: Spacing.xl },
});
