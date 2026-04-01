import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ShopStackParamList } from '../../types/navigation';
import OnlineStoreScreen from '../../features/shop/screens/OnlineStoreScreen';
import ProductDetailScreen from '../../features/shop/screens/ProductDetailScreen';
import CartScreen from '../../features/shop/screens/CartScreen';
import WishlistScreen from '../../features/shop/screens/WishlistScreen';

const Stack = createNativeStackNavigator<ShopStackParamList>();

export default function ShopStackNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="OnlineStore" component={OnlineStoreScreen} />
      <Stack.Screen name="ProductDetail" component={ProductDetailScreen} />
      <Stack.Screen name="Cart" component={CartScreen} />
      <Stack.Screen name="Wishlist" component={WishlistScreen} />
    </Stack.Navigator>
  );
}
