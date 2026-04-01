import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StoresStackParamList } from '../../types/navigation';
import StoresScreen from '../../features/stores/screens/StoresScreen';
import StoreDetailScreen from '../../features/stores/screens/StoreDetailScreen';

const Stack = createNativeStackNavigator<StoresStackParamList>();

export default function StoresStackNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Stores" component={StoresScreen} />
      <Stack.Screen name="StoreDetail" component={StoreDetailScreen} />
    </Stack.Navigator>
  );
}
