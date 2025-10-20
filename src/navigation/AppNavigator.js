// WelileCompanionRN/src/navigation/AppNavigator.js

import React, { useState, useEffect } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ActivityIndicator, View, StyleSheet } from 'react-native';

// Import services and screens
import AuthService from '../services/AuthService';
import AuthScreen from '../screens/AuthScreen';
import HomeScreen from '../screens/HomeScreen';

// Create the Stack Navigator
const Stack = createNativeStackNavigator();

/**
 * Manages the top-level navigation, switching between 
 * the Auth (Login) flow and the Main App (Home) flow.
 */
const AppNavigator = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [userToken, setUserToken] = useState(null);

  // Check for an existing session token on app launch
  useEffect(() => {
    const checkAuthStatus = async () => {
      const token = await AuthService.getSessionToken();
      setUserToken(token);
      setIsLoading(false);
    };

    checkAuthStatus();
  }, []);

  if (isLoading) {
    // Show a loading indicator while checking auth status
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  // Function to pass down to screens to update auth state
  const handleAuthChange = (token) => {
    setUserToken(token);
  };

  return (
    <Stack.Navigator 
      screenOptions={{ 
        headerShown: false, 
        contentStyle: { backgroundColor: '#f9f9f9' } 
      }}
    >
      {userToken ? (
        // User is logged in: show the main app screen
        <Stack.Screen 
          name="Home" 
          component={HomeScreen} 
          initialParams={{ onLogout: handleAuthChange, userToken }}
        />
      ) : (
        // User is NOT logged in: show the authentication screen
        <Stack.Screen 
          name="Auth" 
          component={AuthScreen} 
          initialParams={{ onLogin: handleAuthChange }}
        />
      )}
    </Stack.Navigator>
  );
};

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default AppNavigator;