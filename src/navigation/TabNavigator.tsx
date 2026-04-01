import React from 'react';
import { StyleSheet, Platform } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { MainTabParamList } from '../types/navigation';
import { Colors, FontSize, FontWeight } from '../constants';
import HomeStackNavigator from './stacks/HomeStackNavigator';
import StoresStackNavigator from './stacks/StoresStackNavigator';
import OrderStackNavigator from './stacks/OrderStackNavigator';
import ShopStackNavigator from './stacks/ShopStackNavigator';
import OtherStackNavigator from './stacks/OtherStackNavigator';

const Tab = createBottomTabNavigator<MainTabParamList>();

type IoniconName = React.ComponentProps<typeof Ionicons>['name'];

const makeTabOptions = (
  label: string,
  iconName: IoniconName,
  iconNameActive: IoniconName,
) => ({
  tabBarLabel: label,
  tabBarIcon: ({ focused, color }: { focused: boolean; color: string }) => (
    <Ionicons name={focused ? iconNameActive : iconName} size={24} color={color} />
  ),
});

export default function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarActiveTintColor: Colors.primary,
        tabBarInactiveTintColor: Colors.tabIconInactive,
        tabBarLabelStyle: styles.tabLabel,
      }}
    >
      <Tab.Screen
        name="HomeTab"
        component={HomeStackNavigator}
        options={makeTabOptions('Ana Sayfa', 'home-outline', 'home')}
      />
      <Tab.Screen
        name="StoresTab"
        component={StoresStackNavigator}
        options={makeTabOptions('Şubeler', 'location-outline', 'location')}
      />
      <Tab.Screen
        name="OrderTab"
        component={OrderStackNavigator}
        options={makeTabOptions('Sipariş Ver', 'cafe-outline', 'cafe')}
      />
      <Tab.Screen
        name="ShopTab"
        component={ShopStackNavigator}
        options={makeTabOptions('Mağaza', 'bag-outline', 'bag')}
      />
      <Tab.Screen
        name="OtherTab"
        component={OtherStackNavigator}
        options={makeTabOptions('Diğer', 'menu-outline', 'menu')}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: Colors.surface,
    borderTopColor: Colors.border,
    borderTopWidth: 1,
    height: Platform.OS === 'ios' ? 84 : 64,
    paddingBottom: Platform.OS === 'ios' ? 24 : 8,
    paddingTop: 8,
  },
  tabLabel: {
    fontSize: FontSize.xs,
    fontWeight: FontWeight.medium,
  },
});
