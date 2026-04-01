import React, { useEffect, useState } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';
import OnboardingScreen from '../features/auth/screens/OnboardingScreen';
import LoginScreen from '../features/auth/screens/LoginScreen';
import RegisterScreen from '../features/auth/screens/RegisterScreen';
import TabNavigator from './TabNavigator';
import { useAuthStore } from '../store/authStore';
import { secureStorage } from '../utils/secureStorage';
import { Colors } from '../constants';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  const { isHydrated, isAuthenticated, hydrate } = useAuthStore();
  const [onboardingDone, setOnboardingDone] = useState<boolean | null>(null);

  useEffect(() => {
    const init = async () => {
      await hydrate();
      const done = await secureStorage.isOnboardingDone();
      setOnboardingDone(done);
    };
    init();
  }, [hydrate]);

  if (!isHydrated || onboardingDone === null) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: Colors.background }}>
        <ActivityIndicator color={Colors.primary} size="large" />
      </View>
    );
  }

  const initialRoute: keyof RootStackParamList = isAuthenticated
    ? 'Main'
    : onboardingDone
    ? 'Login'
    : 'Onboarding';

  return (
    <Stack.Navigator
      initialRouteName={initialRoute}
      screenOptions={{ headerShown: false, animation: 'fade' }}
    >
      <Stack.Screen name="Onboarding" component={OnboardingScreen} />
      <Stack.Screen name="Main" component={TabNavigator} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Register" component={RegisterScreen} />
    </Stack.Navigator>
  );
}
