// WelileCompanionRN/src/utils/constants.js

// ⚠️ IMPORTANT: These should be loaded from your .env file in a real app
export const SUPABASE_URL = process.env.SUPABASE_URL || "YOUR_SUPABASE_URL_HERE";
export const SUPABASE_ANON_KEY = process.env.SUPABASE_ANON_KEY || "YOUR_ANON_KEY_HERE";

// Supabase Table Name for transaction data
export const TRANSACTION_TABLE = 'transactions'; 

// Constants for the native SMS Listener (used in NativeSmsService.js)
export const SMS_LISTENER_EVENT = 'onSmsReceived';