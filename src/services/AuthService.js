// WelileCompanionRN/src/services/AuthService.js

import { createClient } from '@supabase/supabase-js';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SUPABASE_URL, SUPABASE_ANON_KEY } from '../utils/constants';

// --- Supabase Client Initialization ---
const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    // Tells Supabase where to store the session data (uses AsyncStorage for React Native)
    storage: AsyncStorage, 
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false, // Important for non-web environments
  },
});

const AuthService = {
  
  /**
   * Logs a user in using their email and password via Supabase.
   * @param {string} email - User's email address.
   * @param {string} password - User's password.
   * @returns {Promise<string | null>} The JWT token if successful, otherwise null.
   */
  async login(email, password) {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email,
        password: password,
      });

      if (error) {
        throw new Error(error.message);
      }
      
      // Supabase automatically persists the session using AsyncStorage
      const token = data.session?.access_token || null;
      
      if (token) {
        console.log("AuthService: Login successful. Token obtained.");
        return token;
      }
      return null;
    } catch (error) {
      console.error("AuthService: Login Error:", error.message);
      return null;
    }
  },

  /**
   * Checks for an existing active session and returns the JWT.
   * @returns {Promise<string | null>} The active JWT token, or null.
   */
  async getSessionToken() {
    try {
      const { data } = await supabase.auth.getSession();
      
      const token = data.session?.access_token || null;

      if (token) {
        console.log("AuthService: Found active session token.");
      }
      return token;
    } catch (error) {
      console.error("AuthService: Error retrieving session:", error.message);
      return null;
    }
  },

  /**
   * Logs the user out and clears the session token.
   * @returns {Promise<void>}
   */
  async logout() {
    try {
      await supabase.auth.signOut();
      console.log("AuthService: User logged out successfully.");
    } catch (error) {
      console.error("AuthService: Logout Error:", error.message);
    }
  },
  
  // Expose the Supabase client instance if needed for advanced queries
  getSupabaseClient: () => supabase,
};

export default AuthService;