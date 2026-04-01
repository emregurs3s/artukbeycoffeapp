import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { OrderStackParamList } from '../../types/navigation';
import PlaceOrderScreen from '../../features/order/screens/PlaceOrderScreen';

const Stack = createNativeStackNavigator<OrderStackParamList>();

export default function OrderStackNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="PlaceOrder" component={PlaceOrderScreen} />
    </Stack.Navigator>
  );
}
