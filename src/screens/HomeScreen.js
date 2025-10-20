// WelileCompanionRN/src/screens/HomeScreen.js

import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Button, ScrollView, Alert, Platform } from 'react-native';

import AuthService from '../services/AuthService';
import NativeSmsService from '../services/NativeSmsService';

/**
 * The main screen responsible for managing SMS listener state and permissions.
 * @param {object} props - Navigation props containing the userToken and onLogout callback.
 */
const HomeScreen = ({ route }) => {
  const { onLogout, userToken } = route.params;
  const [isListening, setIsListening] = useState(false);
  const [hasPermissions, setHasPermissions] = useState(false);
  const [statusMessage, setStatusMessage] = useState("Checking status...");

  // --- Core Functions ---

  const handleStartListener = async () => {
    if (isListening) {
      setStatusMessage("SMS Listener is already running.");
      return;
    }

    if (Platform.OS !== 'android') {
      // Safety check, as the SMS listener is Android-only
      Alert.alert("Platform Error", "SMS Listener functionality is only available on Android.");
      return;
    }

    // 1. Request Android Permissions
    setStatusMessage("Requesting SMS permissions...");
    const granted = await NativeSmsService.requestPermissions();
    setHasPermissions(granted);

    if (granted) {
      // 2. Start the Listener with the Auth Token
      setStatusMessage("Permissions granted. Starting background listener...");
      NativeSmsService.startListener(userToken);
      setIsListening(true);
      
      Alert.alert("Sync Active! 🚀", 
        "The Welile Companion is now listening for Mobile Money SMS messages in the background and syncing transactions.", 
        [{ text: "OK" }]
      );
    } else {
      setStatusMessage("Permissions denied. Cannot start listener.");
      Alert.alert("Permissions Required", "Please grant SMS permissions in settings to enable automatic transaction syncing.");
    }
  };

  const handleStopListener = () => {
    NativeSmsService.stopListener();
    setIsListening(false);
    setStatusMessage("SMS Listener stopped by user.");
  };

  const handleLogout = async () => {
    handleStopListener(); // Stop the background service first
    await AuthService.logout();
    onLogout(null); // Clear the token to navigate back to AuthScreen
  };
  
  // --- Initial Setup Check (similar to your Kotlin onCreate) ---
  useEffect(() => {
    // Check initial permissions status on screen load
    NativeSmsService.requestPermissions().then(granted => {
      setHasPermissions(granted);
      if (granted) {
        setStatusMessage("Ready to start sync. Press 'Start Listener' below.");
      } else {
        setStatusMessage("Permissions needed. Press 'Start Listener' to grant.");
      }
    });
    
    // Ensure the service is stopped when the component unmounts (optional, for safety)
    return () => {
      NativeSmsService.stopListener();
    };
  }, []);

  // --- UI Render ---
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>Companion Status</Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>SMS Listener</Text>
        <Text style={[styles.statusText, isListening ? styles.active : styles.inactive]}>
          {isListening ? "ACTIVE" : "INACTIVE"}
        </Text>
        <Text style={styles.message}>{statusMessage}</Text>
        
        <View style={styles.buttonGroup}>
          <Button 
            title={isListening ? "Restart Listener" : "Start Listener"} 
            onPress={handleStartListener} 
            color={isListening ? "#ffc107" : "#4CAF50"}
            disabled={!hasPermissions && isListening}
          />
          <Button 
            title="Stop Listener" 
            onPress={handleStopListener} 
            color="#f44336"
            disabled={!isListening}
          />
        </View>
      </View>
      
      <View style={styles.infoCard}>
        <Text style={styles.infoText}>Token: {userToken.substring(0, 15)}...</Text>
        <Text style={styles.infoText}>Permissions: {hasPermissions ? '✅ Granted' : '❌ Denied'}</Text>
        <Text style={styles.infoText}>Data Target: Supabase</Text>
      </View>

      <Button title="Logout" onPress={handleLogout} color="#000" />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 30,
    textAlign: 'center',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 20,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 10,
    textAlign: 'center',
  },
  statusText: {
    fontSize: 32,
    fontWeight: '900',
    textAlign: 'center',
    marginBottom: 15,
  },
  active: {
    color: '#4CAF50', // Green
  },
  inactive: {
    color: '#f44336', // Red
  },
  message: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 20,
    borderTopWidth: 1,
    borderTopColor: '#eee',
    paddingTop: 10,
  },
  buttonGroup: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 10,
  },
  infoCard: {
    backgroundColor: '#e0e0e0',
    borderRadius: 8,
    padding: 15,
    marginBottom: 30,
  },
  infoText: {
    fontSize: 14,
    color: '#333',
    lineHeight: 22,
  },
});

export default HomeScreen;