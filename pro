WelileCompanionRN/
├── android/                   # [NATIVE FOLDER] Kotlin/Java and XML files (will contain the SMS Listener code)
├── ios/                       # [NATIVE FOLDER] iOS native files (we will not use this much)
├── node_modules/              # Dependencies installed via npm/yarn
├── src/                       # All custom application code goes here
│   ├── assets/                # Static files (images, fonts, app logo, etc.)
│   │   ├── images/
│   │   └── fonts/
│   │
│   ├── components/            # Reusable, small UI components
│   │   ├── common/            # Generic components (Button, TextInput, Card)
│   │   └── specific/          # Components only used in one screen (e.g., LoginFooter)
│   │
│   ├── navigation/            # Logic for React Navigation (Stack, Tabs, etc.)
│   │   └── AppNavigator.js    # Defines the stack navigator (LoginScreen, HomeScreen)
│   │
│   ├── screens/               # Main application views/pages
│   │   ├── AuthScreen.js      # Replaces your Kotlin login/setup screen
│   │   └── HomeScreen.js      # The main screen showing app status
│   │
│   ├── services/              # Business logic for external interactions (API, Storage, Native)
│   │   ├── ApiClient.js       # Replaces your Kotlin ApiService (Supabase HTTP calls)
│   │   ├── AuthService.js     # Handles Supabase login/token management
│   │   └── NativeSmsService.js# *CRITICAL* The JavaScript wrapper for the SMS listener
│   │
│   ├── utils/                 # General utility functions
│   │   ├── SmsParser.js       # (The file you just implemented)
│   │   └── constants.js       # Global app constants (API URLs, App-specific strings)
│   │
│   └── types/                 # (If using TypeScript) All custom Interfaces and Types
│       └── index.ts           # Defines the Transaction interface, User type, etc.
│
├── App.js                     # The root component (usually handles providers and navigation)
├── babel.config.js            # Babel compiler configuration
├── package.json               # Project metadata and dependencies
└── .env                       # Environment variables (e.g., SUPABASE_URL, ANON_KEY)