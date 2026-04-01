import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  FlatList,
  TouchableOpacity,
  StatusBar,
  ListRenderItemInfo,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useAuthStore } from '../../../store/authStore';
import { Colors, FontSize, FontWeight, Radius, Spacing } from '../../../constants';
import {
  MOCK_CAMPAIGNS,
  MOCK_PARTNERS,
  MOCK_QUICK_ACTIONS,
  Campaign,
  Partner,
  QuickAction,
} from '../data/mockData';
import { HomeStackParamList } from '../../../types/navigation';

const { width } = Dimensions.get('window');
const CARD_WIDTH = width * 0.72;

type HomeNav = NativeStackNavigationProp<HomeStackParamList, 'Home'>;

export default function HomeScreen() {
  const navigation = useNavigation<HomeNav>();
  const user = useAuthStore((s) => s.user);
  const greeting = user ? `Hello, ${user.name.split(' ')[0]}` : 'Hello, Guest';

  const renderCampaign = ({ item }: ListRenderItemInfo<Campaign>) => (
    <TouchableOpacity
      style={[styles.campaignCard, { backgroundColor: item.imageColor }]}
      onPress={() => navigation.navigate('CampaignDetail', { id: item.id })}
      activeOpacity={0.88}
    >
      {item.tag && (
        <View style={styles.campaignTag}>
          <Text style={styles.campaignTagText}>{item.tag}</Text>
        </View>
      )}
      <Text style={styles.campaignTitle}>{item.title}</Text>
      <Text style={styles.campaignSubtitle} numberOfLines={2}>
        {item.subtitle}
      </Text>
    </TouchableOpacity>
  );

  const renderPartner = ({ item }: ListRenderItemInfo<Partner>) => (
    <TouchableOpacity style={styles.partnerItem} activeOpacity={0.8}>
      <View style={[styles.partnerCircle, { backgroundColor: item.color + '22' }]}>
        <Ionicons name={item.icon as React.ComponentProps<typeof Ionicons>['name']} size={26} color={item.color} />
      </View>
      <Text style={styles.partnerName} numberOfLines={1}>
        {item.name}
      </Text>
    </TouchableOpacity>
  );

  const QA_ICONS: Record<string, React.ComponentProps<typeof Ionicons>['name']> = {
    Wallet: 'wallet-outline',
    GiftCards: 'gift-outline',
    QRPayment: 'qr-code-outline',
    CouponCodes: 'pricetag-outline',
  };

  const renderQuickAction = ({ item }: ListRenderItemInfo<QuickAction>) => (
    <TouchableOpacity
      style={styles.quickAction}
      activeOpacity={0.8}
      onPress={() => {
        if (item.route === 'Wallet') navigation.navigate('Wallet');
        else if (item.route === 'GiftCards') navigation.navigate('GiftCards');
        else if (item.route === 'QRPayment') navigation.navigate('QRPayment');
        else if (item.route === 'CouponCodes') navigation.navigate('CouponCodes');
      }}
    >
      <View style={styles.quickActionIcon}>
        <Ionicons name={QA_ICONS[item.route] ?? 'ellipse-outline'} size={24} color={Colors.primary} />
      </View>
      <Text style={styles.quickActionLabel}>{item.label}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>{greeting}</Text>
            {user && (
              <View style={styles.balanceRow}>
                <Text style={styles.balance}>{user.walletBalance.toFixed(2)} TL</Text>
                <Text style={styles.coins}>  ·  {user.labCoins} LabCoins</Text>
              </View>
            )}
          </View>
          <TouchableOpacity
            style={styles.notifBtn}
            onPress={() => navigation.navigate('Notifications')}
          >
            <Ionicons name="notifications-outline" size={22} color={Colors.text} />
          </TouchableOpacity>
        </View>

        {/* Quick Actions */}
        <Text style={[styles.sectionTitle, styles.sectionPadded]}>Quick Actions</Text>
        <FlatList
          data={MOCK_QUICK_ACTIONS}
          renderItem={renderQuickAction}
          keyExtractor={(i) => i.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.quickActionsRow}
          scrollEnabled={false}
        />

        {/* Partners */}
        <Text style={[styles.sectionTitle, styles.sectionPadded]}>Partners</Text>
        <FlatList
          data={MOCK_PARTNERS}
          renderItem={renderPartner}
          keyExtractor={(i) => i.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.partnersRow}
        />

        {/* Campaigns */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Campaigns</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Campaigns')}>
            <Text style={styles.seeAll}>See All</Text>
          </TouchableOpacity>
        </View>
        <FlatList
          data={MOCK_CAMPAIGNS}
          renderItem={renderCampaign}
          keyExtractor={(i) => i.id}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.campaignsRow}
          snapToInterval={CARD_WIDTH + Spacing.md}
          decelerationRate="fast"
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  scroll: { flex: 1 },
  content: { paddingBottom: Spacing.xxl },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.lg,
  },
  greeting: {
    fontSize: FontSize.xxl,
    fontWeight: FontWeight.bold,
    color: Colors.text,
  },
  balanceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: Spacing.xs,
  },
  balance: {
    fontSize: FontSize.md,
    fontWeight: FontWeight.semiBold,
    color: Colors.primary,
  },
  coins: {
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
  },
  notifBtn: {
    width: 42,
    height: 42,
    borderRadius: Radius.full,
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.sm,
  },
  sectionTitle: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.bold,
    color: Colors.text,
    marginBottom: Spacing.sm,
    marginTop: Spacing.md,
  },
  sectionPadded: {
    paddingHorizontal: Spacing.lg,
  },
  seeAll: {
    fontSize: FontSize.sm,
    fontWeight: FontWeight.semiBold,
    color: Colors.primary,
  },

  quickActionsRow: {
    paddingHorizontal: Spacing.lg,
    gap: Spacing.md,
  },
  quickAction: {
    alignItems: 'center',
    width: 72,
  },
  quickActionIcon: {
    width: 56,
    height: 56,
    borderRadius: Radius.md,
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.xs,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  quickActionEmoji: { fontSize: 24 },
  quickActionLabel: {
    fontSize: FontSize.xs,
    fontWeight: FontWeight.medium,
    color: Colors.text,
    textAlign: 'center',
  },

  partnersRow: {
    paddingHorizontal: Spacing.lg,
    gap: Spacing.md,
  },
  partnerItem: {
    alignItems: 'center',
    width: 64,
  },
  partnerCircle: {
    width: 56,
    height: 56,
    borderRadius: Radius.full,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.xs,
  },
  partnerName: {
    fontSize: FontSize.xs,
    color: Colors.textSecondary,
    textAlign: 'center',
  },

  campaignsRow: {
    paddingHorizontal: Spacing.lg,
    gap: Spacing.md,
    paddingBottom: Spacing.sm,
  },
  campaignCard: {
    width: CARD_WIDTH,
    borderRadius: Radius.xl,
    padding: Spacing.lg,
    minHeight: 160,
    justifyContent: 'flex-end',
  },
  campaignTag: {
    position: 'absolute',
    top: Spacing.md,
    right: Spacing.md,
    backgroundColor: 'rgba(255,255,255,0.25)',
    borderRadius: Radius.full,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
  },
  campaignTagText: {
    fontSize: FontSize.xs,
    fontWeight: FontWeight.semiBold,
    color: Colors.surface,
  },
  campaignTitle: {
    fontSize: FontSize.lg,
    fontWeight: FontWeight.bold,
    color: Colors.surface,
    marginBottom: 2,
  },
  campaignSubtitle: {
    fontSize: FontSize.sm,
    color: 'rgba(255,255,255,0.82)',
    lineHeight: 18,
  },
});
