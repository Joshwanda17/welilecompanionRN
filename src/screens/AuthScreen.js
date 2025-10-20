// WelileCompanionRN/src/screens/AuthScreen.js

import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert, ActivityIndicator } from 'react-native';
import AuthService from '../services/AuthService';

/**
 * Screen for user login using email and password.
 * @param {object} props - Navigation props including the onLogin callback.
 */
const AuthScreen = ({ route }) => {
  const { onLogin } = route.params;
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Error", "Please enter both email and password.");
      return;
    }

    setLoading(true);
    
    // Call the AuthService to log in
    const token = await AuthService.login(email, password);

    setLoading(false);

    if (token) {
      // If successful, call the callback to update AppNavigator state
      onLogin(token); 
    } else {
      Alert.alert("Login Failed", "Invalid credentials or network error.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welile Companion</Text>
      <Text style={styles.subtitle}>Log in to start syncing SMS transactions.</Text>

      <TextInput
        style={styles.input}
        placeholder="Email"
        keyboardType="email-address"
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
      />
      <TextInput
        style={styles.input}
        placeholder="Password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <View style={styles.buttonContainer}>
        {loading ? (
          <ActivityIndicator size="small" color="#007aff" />
        ) : (
          <Button title="Login and Start Sync" onPress={handleLogin} color="#007aff" />
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 30,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 40,
    textAlign: 'center',
  },
  input: {
    height: 50,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 15,
    backgroundColor: '#f9f9f9',
  },
  buttonContainer: {
    marginTop: 20,
  },
});

export default AuthScreen;