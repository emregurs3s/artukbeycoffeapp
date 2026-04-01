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
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useAuthStore } from '../../../store/authStore';
import { authApi } from '../../../api/auth';
import { Ionicons } from '@expo/vector-icons';
import { Colors, FontSize, FontWeight, Radius, Spacing } from '../../../constants';
import { OtherStackParamList } from '../../../types/navigation';

type OtherNav = NativeStackNavigationProp<OtherStackParamList, 'Other'>;

type IoniconName = React.ComponentProps<typeof Ionicons>['name'];
interface MenuItem {
  id: string;
  label: string;
  icon: IoniconName;
  route?: keyof OtherStackParamList;
  action?: () => void;
  danger?: boolean;
}

export default function OtherScreen() {
  const navigation = useNavigation<OtherNav>();
  const { user, isAuthenticated, logout } = useAuthStore();

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout',
        style: 'destructive',
        onPress: async () => {
          await authApi.logout();
          await logout();
        },
      },
    ]);
  };

  const menuItems: MenuItem[] = [
    { id: '1', label: 'My Campaigns', icon: 'pricetag-outline', route: 'CampaignsList' },
    { id: '2', label: 'Workshops', icon: 'school-outline', route: 'Workshops' },
    { id: '3', label: 'FAQ', icon: 'help-circle-outline', route: 'FAQ' },
    ...(isAuthenticated
      ? [
          { id: '4', label: 'My Profile', icon: 'person-outline' as IoniconName, route: 'Profile' as keyof OtherStackParamList },
          { id: '5', label: 'Logout', icon: 'log-out-outline' as IoniconName, action: handleLogout, danger: true },
        ]
      : [{ id: '4', label: 'Login / Register', icon: 'log-in-outline' as IoniconName, action: () => {} }]),
  ];

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {user ? user.name.charAt(0).toUpperCase() : 'G'}
            </Text>
          </View>
          <View style={styles.headerInfo}>
            <Text style={styles.greeting}>
              {user ? `Hello, ${user.name.split(' ')[0]}` : 'Hello, Guest'}
            </Text>
            {user && (
              <Text style={styles.email} numberOfLines={1}>
                {user.email}
              </Text>
            )}
          </View>
        </View>

        {/* Stats row */}
        {user && (
          <View style={styles.statsRow}>
            <View style={styles.statCard}>
              <Text style={styles.statValue}>{user.walletBalance.toFixed(2)}</Text>
              <Text style={styles.statLabel}>TL Balance</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statCard}>
              <Text style={styles.statValue}>{user.labCoins}</Text>
              <Text style={styles.statLabel}>LabCoins</Text>
            </View>
          </View>
        )}

        {/* Feature tiles */}
        <View style={styles.tilesRow}>
          <TouchableOpacity
            style={[styles.tile, { backgroundColor: '#2C3E50' }]}
            onPress={() => navigation.navigate('EClub')}
            activeOpacity={0.85}
          >
            <Ionicons name="star-outline" size={26} color={Colors.surface} />
            <Text style={styles.tileLabel}>E-Club</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tile, { backgroundColor: Colors.primary }]}
            onPress={() => navigation.navigate('EslabFinder')}
            activeOpacity={0.85}
          >
            <Ionicons name="location-outline" size={26} color={Colors.surface} />
            <Text style={styles.tileLabel}>E-Slab Finder</Text>
          </TouchableOpacity>
        </View>

        {/* Menu list */}
        <View style={styles.menuCard}>
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={item.id}
              style={[
                styles.menuItem,
                index < menuItems.length - 1 && styles.menuItemBorder,
              ]}
              onPress={() => {
                if (item.action) item.action();
                else if (item.route) navigation.navigate(item.route as never);
              }}
              activeOpacity={0.7}
            >
              <Ionicons name={item.icon} size={20} color={item.danger ? Colors.error : Colors.primary} style={styles.menuIcon} />
              <Text style={[styles.menuLabel, item.danger && styles.menuLabelDanger]}>
                {item.label}
              </Text>
              <Text style={styles.menuChevron}>›</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  content: { padding: Spacing.lg, paddingBottom: Spacing.xxl },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: Radius.full,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  avatarText: {
    fontSize: FontSize.xxl,
    fontWeight: FontWeight.bold,
    color: Colors.surface,
  },
  headerInfo: { flex: 1 },
  greeting: {
    fontSize: FontSize.xl,
    fontWeight: FontWeight.bold,
    color: Colors.text,
  },
  email: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
    marginTop: 2,
  },

  statsRow: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    borderRadius: Radius.xl,
    marginBottom: Spacing.lg,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: Spacing.md,
  },
  statDivider: {
    width: 1,
    backgroundColor: Colors.border,
    marginVertical: Spacing.md,
  },
  statValue: {
    fontSize: FontSize.xl,
    fontWeight: FontWeight.bold,
    color: Colors.primary,
  },
  statLabel: {
    fontSize: FontSize.xs,
    color: Colors.textSecondary,
    marginTop: 2,
  },

  tilesRow: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginBottom: Spacing.lg,
  },
  tile: {
    flex: 1,
    borderRadius: Radius.xl,
    padding: Spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 90,
  },
  tileLabel: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.semiBold,
    color: Colors.surface,
    marginTop: Spacing.xs,
  },

  menuCard: {
    backgroundColor: Colors.surface,
    borderRadius: Radius.xl,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
  },
  menuItemBorder: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  menuIcon: { marginRight: Spacing.md },
  menuLabel: {
    flex: 1,
    fontSize: FontSize.md,
    fontWeight: FontWeight.medium,
    color: Colors.text,
  },
  menuLabelDanger: { color: Colors.error },
  menuChevron: {
    fontSize: FontSize.xl,
    color: Colors.textMuted,
    lineHeight: 24,
  },
});
