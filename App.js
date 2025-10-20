// WelileCompanionRN/App.js

import 'react-native-gesture-handler'; // Required by React Navigation for smooth transitions
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'react-native';

// Import the top-level navigation logic that handles authentication flow
import AppNavigator from './src/navigation/AppNavigator'; 

/**
 * App is the root component of the application.
 * It is responsible for setting up global providers and the navigation structure.
 */
const App = () => {
  return (
    // 1. NavigationContainer: Manages the navigation tree and state.
    <NavigationContainer>
      {/* 2. Optional: Set the status bar color/style */}
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
      
      {/* 3. AppNavigator: Contains the core logic to decide 
          whether to show the Auth (Login) or Home screen. */}
      <AppNavigator />
    </NavigationContainer>
  );
};

export default App;