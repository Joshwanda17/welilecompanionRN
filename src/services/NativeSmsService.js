// WelileCompanionRN/src/services/NativeSmsService.js

import { Platform, PermissionsAndroid } from 'react-native';
import SmsListener from 'react-native-android-sms-listener';
import SmsParser from '../utils/SmsParser';
import ApiClient from './ApiClient';
import { SMS_LISTENER_EVENT } from '../utils/constants';

// Variable to hold the listener subscription object
let smsSubscription = null;

const NativeSmsService = {
  
  /**
   * 1. Requests the necessary Android SMS permissions.
   * @returns {Promise<boolean>} True if permissions are granted.
   */
  async requestPermissions() {
    if (Platform.OS !== 'android') {
      // This app is Android-only for SMS listening, so we skip permission check on other platforms
      return true;
    }

    try {
      const granted = await PermissionsAndroid.requestMultiple([
        PermissionsAndroid.PERMISSIONS.READ_SMS,
        PermissionsAndroid.PERMISSIONS.RECEIVE_SMS,
      ]);

      const isGranted = (
        granted[PermissionsAndroid.PERMISSIONS.READ_SMS] === PermissionsAndroid.RESULTS.GRANTED &&
        granted[PermissionsAndroid.PERMISSIONS.RECEIVE_SMS] === PermissionsAndroid.RESULTS.GRANTED
      );

      if (isGranted) {
        console.log("NativeSmsService: SMS permissions granted.");
        return true;
      } else {
        console.warn("NativeSmsService: SMS permissions denied.");
        // We could prompt the user here to enable them manually
        return false;
      }
    } catch (err) {
      console.error("NativeSmsService: Error requesting permissions:", err);
      return false;
    }
  },

  /**
   * 2. Registers the SMS listener and starts the data pipeline.
   * @param {string} authToken - The Supabase JWT token needed for API sync.
   * @returns {void}
   */
  startListener(authToken) {
    if (smsSubscription) {
      console.log("NativeSmsService: Listener is already active.");
      return;
    }

    if (!authToken) {
        console.error("NativeSmsService: Cannot start listener without auth token.");
        return;
    }
    
    // Register the listener from the native module
    smsSubscription = SmsListener.addListener(async (message) => {
      console.log(`[${SMS_LISTENER_EVENT}] New SMS from: ${message.originatingAddress}`);
      
      // 3. Data Pipeline: Parse -> Sync
      const parsedData = SmsParser.parseMessage(
        message.originatingAddress, 
        message.body
      );

      if (parsedData) {
        // Log the parsed data for debugging before syncing
        console.log("NativeSmsService: Parsed Data:", parsedData);
        
        // Sync the data using the authenticated API client
        await ApiClient.syncSms(parsedData, authToken);
      } else {
        console.log("NativeSmsService: SMS message did not match transaction pattern. Skipping.");
      }
    });

    console.log("NativeSmsService: SMS listener successfully started.");
  },

  /**
   * Unsubscribes the listener (important for cleanup when the app is stopped).
   * @returns {void}
   */
  stopListener() {
    if (smsSubscription) {
      smsSubscription.remove();
      smsSubscription = null;
      console.log("NativeSmsService: SMS listener stopped.");
    }
  }
};

export default NativeSmsService;