// WelileCompanionRN/src/types/index.ts

/**
 * Defines the strict structure for a parsed mobile money transaction object.
 * This ensures consistency when data is passed from the parser to the API client.
 */
export interface Transaction {
    /** The phone number or shortcode from which the SMS originated (e.g., "MTN-MoMo"). */
    sender: string;
    
    /** The extracted transaction amount in UGX. */
    amount: number;
    
    /** The type of transaction (CASH_IN or CASH_OUT). */
    type: 'CASH_IN' | 'CASH_OUT' | 'UNKNOWN';
    
    /** The unique transaction reference ID or code from the SMS. */
    reference: string | null;
    
    /** The mobile network that processed the transaction (e.g., "MTN", "AIRTEL"). */
    network: string;

    /** The ISO 8601 timestamp when the SMS was received (added by the service layer). */
    timestamp: string;
}

/**
 * Defines the structure for the raw SMS object received from the native listener.
 * This is based on the output of 'react-native-android-sms-listener'.
 */
export interface RawSmsMessage {
    /** The originating phone number or shortcode. */
    originatingAddress: string;
    
    /** The full text content of the SMS. */
    body: string;
    
    /** The timestamp the message was received on the device (as a number). */
    timestamp: number;
    
    /** The thread ID of the conversation. */
    thread_id: number;
}