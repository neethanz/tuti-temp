import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { SignInScreen } from '../screens/SignInScreen';
import { SignUpScreen } from '../screens/SignUpScreen';
import { colors } from '../theme';

export type AuthStackParamList = {
  SignIn: undefined;
  SignUp: undefined;
};

const AuthStack = createNativeStackNavigator<AuthStackParamList>();

export const AuthNavigator: React.FC = () => {
  return (
    <AuthStack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: colors.background,
        },
        headerTintColor: colors.textPrimary,
        headerTitleStyle: {
          fontWeight: '600',
        },
        headerShown: false, // Hide headers for cleaner auth flow
      }}
    >
      <AuthStack.Screen
        name="SignIn"
        component={SignInScreenWrapper}
        options={{ title: 'Sign In' }}
      />
      <AuthStack.Screen
        name="SignUp"
        component={SignUpScreenWrapper}
        options={{ title: 'Sign Up' }}
      />
    </AuthStack.Navigator>
  );
};

// Wrapper components to handle navigation
const SignInScreenWrapper: React.FC = () => {
  const navigation = useNavigation<any>();
  
  const handleNavigateToSignUp = () => {
    navigation.navigate('SignUp');
  };

  return <SignInScreen onNavigateToSignUp={handleNavigateToSignUp} />;
};

const SignUpScreenWrapper: React.FC = () => {
  const navigation = useNavigation<any>();
  
  const handleNavigateToSignIn = () => {
    navigation.navigate('SignIn');
  };

  return <SignUpScreen onNavigateToSignIn={handleNavigateToSignIn} />;
};
