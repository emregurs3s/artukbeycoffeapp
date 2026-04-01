import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { HomeStackParamList } from '../../types/navigation';
import HomeScreen from '../../features/home/screens/HomeScreen';
import CampaignsScreen from '../../features/home/screens/CampaignsScreen';
import CampaignDetailScreen from '../../features/home/screens/CampaignDetailScreen';
import NotificationsScreen from '../../features/notifications/screens/NotificationsScreen';
import WalletScreen from '../../features/wallet/screens/WalletScreen';
import CouponCodesScreen from '../../features/wallet/screens/CouponCodesScreen';
import GiftCardsScreen from '../../features/wallet/screens/GiftCardsScreen';
import QRPaymentScreen from '../../features/wallet/screens/QRPaymentScreen';

const Stack = createNativeStackNavigator<HomeStackParamList>();

export default function HomeStackNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="Campaigns" component={CampaignsScreen} />
      <Stack.Screen name="CampaignDetail" component={CampaignDetailScreen} />
      <Stack.Screen name="Notifications" component={NotificationsScreen} />
      <Stack.Screen name="Wallet" component={WalletScreen} />
      <Stack.Screen name="CouponCodes" component={CouponCodesScreen} />
      <Stack.Screen name="GiftCards" component={GiftCardsScreen} />
      <Stack.Screen name="QRPayment" component={QRPaymentScreen} />
    </Stack.Navigator>
  );
}
