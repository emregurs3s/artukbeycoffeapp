import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { OtherStackParamList } from '../../types/navigation';
import OtherScreen from '../../features/other/screens/OtherScreen';
import ProfileScreen from '../../features/other/screens/ProfileScreen';
import WorkshopsScreen from '../../features/other/screens/WorkshopsScreen';
import WorkshopDetailScreen from '../../features/other/screens/WorkshopDetailScreen';
import FAQScreen from '../../features/other/screens/FAQScreen';
import EClubScreen from '../../features/other/screens/EClubScreen';
import EslabFinderScreen from '../../features/other/screens/EslabFinderScreen';
import CampaignsListScreen from '../../features/other/screens/CampaignsListScreen';

const Stack = createNativeStackNavigator<OtherStackParamList>();

export default function OtherStackNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Other" component={OtherScreen} />
      <Stack.Screen name="Profile" component={ProfileScreen} />
      <Stack.Screen name="Workshops" component={WorkshopsScreen} />
      <Stack.Screen name="WorkshopDetail" component={WorkshopDetailScreen} />
      <Stack.Screen name="FAQ" component={FAQScreen} />
      <Stack.Screen name="EClub" component={EClubScreen} />
      <Stack.Screen name="EslabFinder" component={EslabFinderScreen} />
      <Stack.Screen name="CampaignsList" component={CampaignsListScreen} />
    </Stack.Navigator>
  );
}
