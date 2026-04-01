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
import { Ionicons } from '@expo/vector-icons';
import { Colors, FontSize, FontWeight, Radius, Spacing } from '../../../constants';

interface Notification {
  id: string;
  title: string;
  body: string;
  time: string;
  type: 'promo' | 'order' | 'reward' | 'system';
  read: boolean;
}

const TYPE_CONFIG: Record<string, { icon: React.ComponentProps<typeof Ionicons>['name']; color: string }> = {
  promo:  { icon: 'pricetag-outline', color: '#8E44AD' },
  order:  { icon: 'cafe-outline',     color: '#C0392B' },
  reward: { icon: 'star-outline',     color: '#F39C12' },
  system: { icon: 'notifications-outline', color: '#2980B9' },
};

const INITIAL: Notification[] = [
  { id: '1', title: 'Double LabCoins this weekend!', body: 'Earn 2x LabCoins on every purchase Sat–Sun. Don\'t miss out!', time: '2m ago', type: 'promo', read: false },
  { id: '2', title: 'Your order is ready', body: 'Your Flat White at Şişli branch is ready for pickup.', time: '14m ago', type: 'order', read: false },
  { id: '3', title: 'You earned 45 LabCoins', body: 'Great news! 45 LabCoins have been added to your account.', time: '1h ago', type: 'reward', read: true },
  { id: '4', title: 'New campaign: Free Cold Brew', body: 'Add any food item to your order and get a free cold brew.', time: '3h ago', type: 'promo', read: true },
  { id: '5', title: 'Workshop reminder', body: 'Latte Art Basics starts tomorrow at 14:00 at Şişli Branch.', time: '1d ago', type: 'system', read: true },
  { id: '6', title: 'Profile updated', body: 'Your profile information has been successfully updated.', time: '2d ago', type: 'system', read: true },
];

export default function NotificationsScreen() {
  const [items, setItems] = useState<Notification[]>(INITIAL);

  const unreadCount = items.filter((n) => !n.read).length;

  const markAllRead = () =>
    setItems((prev) => prev.map((n) => ({ ...n, read: true })));

  const markRead = (id: string) =>
    setItems((prev) => prev.map((n) => n.id === id ? { ...n, read: true } : n));

  const renderItem = ({ item }: ListRenderItemInfo<Notification>) => {
    const cfg = TYPE_CONFIG[item.type];
    return (
      <TouchableOpacity
        style={[styles.row, !item.read && styles.rowUnread]}
        onPress={() => markRead(item.id)}
        activeOpacity={0.75}
      >
        <View style={[styles.iconBox, { backgroundColor: cfg.color + '18' }]}>
          <Ionicons name={cfg.icon} size={22} color={cfg.color} />
          {!item.read && <View style={styles.unreadDot} />}
        </View>
        <View style={styles.body}>
          <View style={styles.topRow}>
            <Text style={[styles.title, !item.read && styles.titleUnread]} numberOfLines={1}>
              {item.title}
            </Text>
            <Text style={styles.time}>{item.time}</Text>
          </View>
          <Text style={styles.bodyText} numberOfLines={2}>{item.body}</Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.safe}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Notifications</Text>
        {unreadCount > 0 && (
          <TouchableOpacity onPress={markAllRead}>
            <Text style={styles.markAll}>Mark all read</Text>
          </TouchableOpacity>
        )}
      </View>

      {unreadCount > 0 && (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{unreadCount} unread</Text>
        </View>
      )}

      <FlatList
        data={items}
        renderItem={renderItem}
        keyExtractor={(n) => n.id}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        contentContainerStyle={styles.list}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  headerTitle: { fontSize: FontSize.xl, fontWeight: FontWeight.bold, color: Colors.text },
  markAll: { fontSize: FontSize.sm, color: Colors.primary, fontWeight: FontWeight.semiBold },

  badge: {
    backgroundColor: Colors.primary + '12',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.xs,
  },
  badgeText: { fontSize: FontSize.sm, color: Colors.primary, fontWeight: FontWeight.semiBold },

  list: { paddingBottom: Spacing.xxl },
  separator: { height: 1, backgroundColor: Colors.border },

  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: Spacing.md,
    paddingHorizontal: Spacing.lg,
    backgroundColor: Colors.surface,
  },
  rowUnread: { backgroundColor: Colors.primary + '06' },

  iconBox: {
    width: 44,
    height: 44,
    borderRadius: Radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
    position: 'relative',
  },
  unreadDot: {
    position: 'absolute',
    top: 2,
    right: 2,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.primary,
    borderWidth: 1.5,
    borderColor: Colors.surface,
  },

  body: { flex: 1 },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 2,
  },
  title: {
    flex: 1,
    fontSize: FontSize.md,
    fontWeight: FontWeight.medium,
    color: Colors.textSecondary,
    marginRight: Spacing.sm,
  },
  titleUnread: { fontWeight: FontWeight.bold, color: Colors.text },
  time: { fontSize: FontSize.xs, color: Colors.textMuted },
  bodyText: { fontSize: FontSize.sm, color: Colors.textSecondary, lineHeight: 20 },
});
