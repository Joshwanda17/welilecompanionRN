// WelileCompanionRN/src/services/ApiClient.js

import axios from 'axios';
import { SUPABASE_URL, TRANSACTION_TABLE } from '../utils/constants';

/**
 * Supabase HTTP client configuration and methods for data sync.
 * This service replaces the network logic in your Kotlin ApiService.kt.
 */

// Supabase's standard header for the service role key
const supabaseHeaders = {
  'Content-Type': 'application/json',
  'Prefer': 'return=minimal', // Tells Supabase to return a light response for performance
};

const ApiClient = {
  /**
   * Syncs a parsed SMS transaction object to the Supabase database.
   * * @param {object} transactionData - The parsed object from SmsParser.js.
   * @param {string} authToken - The JWT received after successful user login.
   * @returns {Promise<boolean>} - True if the sync was successful, false otherwise.
   */
  async syncSms(transactionData, authToken) {
    if (!authToken) {
      console.error("ApiClient: No authentication token provided for sync.");
      return false;
    }
    
    // Construct the API endpoint URL for inserting into the 'transactions' table
    const syncUrl = `${SUPABASE_URL}/rest/v1/${TRANSACTION_TABLE}`;

    // Add the Authorization header with the JWT
    const headers = {
      ...supabaseHeaders,
      'Authorization': `Bearer ${authToken}`,
      
      // Optionally, add a specific API key if needed (though Auth Bearer is usually sufficient)
      'apikey': SUPABASE_ANON_KEY // or a specific Service Role Key
    };

    try {
      // Use axios to perform the POST request
      const response = await axios.post(
        syncUrl,
        transactionData,
        { headers }
      );

      // Supabase returns a 201 status code for a successful insertion
      if (response.status === 201) {
        console.log(`ApiClient: Transaction synced successfully! Type: ${transactionData.type}`);
        return true;
      } else {
        console.error(`ApiClient: Sync failed with status ${response.status}.`);
        return false;
      }
    } catch (error) {
      console.error("ApiClient: Error during transaction sync:", error.message);
      // Log response data for debugging specific Supabase errors
      if (error.response) {
        console.error("Supabase Error Details:", error.response.data);
      }
      return false;
    }
  },
  
  // Add other necessary methods here (e.g., fetch settings, check status)
};

export default ApiClient;