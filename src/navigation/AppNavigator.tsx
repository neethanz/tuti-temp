import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { MainTabNavigator } from './MainTabNavigator';
import { RestaurantScreen } from '../screens/RestaurantScreen';
import { colors } from '../theme';

export type RootStackParamList = {
  MainTabs: undefined;
  Restaurant: { restaurantId: string; restaurantName: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export const AppNavigator: React.FC = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: colors.background,
        },
        headerTintColor: colors.textPrimary,
        headerTitleStyle: {
          fontWeight: '600',
        },
      }}
    >
      <Stack.Screen
        name="MainTabs"
        component={MainTabNavigator}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Restaurant"
        component={RestaurantScreen}
        options={({ route }: any) => ({
          title: route.params?.restaurantName || 'Restaurant',
          headerBackTitle: 'Back',
        })}
      />
    </Stack.Navigator>
  );
};
