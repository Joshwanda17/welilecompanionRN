// WelileCompanionRN/src/utils/SmsParser.js

/**
 * SmsParser.js
 * Core business logic for parsing mobile money SMS text into structured data.
 */

// Define the standard transaction types for the Supabase schema
const TRANSACTION_TYPES = {
    CASH_IN: 'CASH_IN',
    CASH_OUT: 'CASH_OUT',
    UNKNOWN: 'UNKNOWN'
};

/**
 * Parses the body of an SMS message to extract transaction details.
 * * @param {string} sender - The originating address of the SMS (e.g., "MTN-MoMo" or "AirtelMoney").
 * @param {string} body - The full text content of the SMS.
 * @returns {{
 * sender: string, 
 * amount: number, 
 * type: string, 
 * reference: string | null, 
 * network: string 
 * } | null} - Parsed transaction object, or null if parsing fails.
 */
export const SmsParser = {
    
    parseMessage(sender, body) {
        if (!sender || !body) {
            console.warn("SmsParser: Missing sender or body.");
            return null;
        }

        // 1. Standardize and Prepare Text
        // Convert to uppercase and remove common separators for consistent regex matching
        const standardizedBody = body.toUpperCase().replace(/,/g, '').replace(/\s+/g, ' '); 
        
        let amount = 0;
        let type = TRANSACTION_TYPES.UNKNOWN;
        let network = 'UNKNOWN';
        let reference = null;

        // 2. Determine Network and Sender
        if (sender.toUpperCase().includes('MTN') || standardizedBody.includes('MTN')) {
            network = 'MTN';
        } else if (sender.toUpperCase().includes('AIRTEL') || standardizedBody.includes('AIRTEL')) {
            network = 'AIRTEL';
        }
        
        // --- 3. Extract Amount ---
        // Regex: Look for "UGX" followed by digits, spaces, and optional decimals.
        // It captures the numerical part (Group 1).
        const amountMatch = standardizedBody.match(/UGX\s*([\d\s\.]+)/);
        
        if (amountMatch && amountMatch[1]) {
            // Clean up the matched number string (remove spaces, ensure correct decimal format)
            const amountString = amountMatch[1].replace(/\s/g, '').replace(/[^\d.]/g, '');
            amount = parseFloat(amountString);
        } else {
            // If we can't find an amount, it's not a relevant transaction SMS
            console.warn("SmsParser: Could not extract UGX amount. Skipping.");
            return null; 
        }

        // --- 4. Determine Transaction Type and Reference ---
        
        // RECEIVED / CASH IN (Money coming to the user)
        if (standardizedBody.includes('RECEIVED') || standardizedBody.includes('CREDITED') || standardizedBody.includes('GIVEN')) {
            type = TRANSACTION_TYPES.CASH_IN;
            // Common Ref/Transaction ID extraction (looks for "Ref:", "Txn ID:", etc.)
            const refMatch = standardizedBody.match(/(REF|TXN ID|TRANSACTION ID|TRANSACTION):\s*([A-Z0-9]+)/);
            if (refMatch) {
                reference = refMatch[2].trim();
            }
        } 
        // SENT / CASH OUT (Money leaving the user)
        else if (standardizedBody.includes('SENT') || standardizedBody.includes('PAID') || standardizedBody.includes('DEBITED') || standardizedBody.includes('WITHDRAWN')) {
            type = TRANSACTION_TYPES.CASH_OUT;
            const refMatch = standardizedBody.match(/(REF|TXN ID|TRANSACTION ID|TRANSACTION):\s*([A-Z0-9]+)/);
            if (refMatch) {
                reference = refMatch[2].trim();
            }
        }
        
        // If type remains unknown, discard the SMS
        if (type === TRANSACTION_TYPES.UNKNOWN) {
            console.log("SmsParser: Message is not a recognized Cash In/Out. Skipping.");
            return null;
        }

        // 5. Return the final structured object
        return {
            sender: sender,
            amount: amount,
            type: type,
            reference: reference,
            network: network,
            // Include a timestamp for the database (optional but highly recommended)
            timestamp: new Date().toISOString(), 
            // In a real implementation, you would also try to extract the user/merchant name here
        };
    }
};

export default SmsParser;