# TutiPay - Canteen Management System

A React Native application with Supabase authentication for canteen management.

## Features

- **Authentication System**: Sign up, sign in, and sign out functionality
- **Supabase Integration**: Backend-as-a-Service for authentication and data management
- **Modern UI**: Clean and responsive user interface
- **Session Management**: Persistent authentication sessions

## Prerequisites

Make sure you have completed the [React Native - Environment Setup](https://reactnative.dev/docs/environment-setup) instructions.

## Installation

1. Clone the repository:
```bash
git clone https://github.com/Gopi2301/canteenProject---Frontend.git
cd canteenProject---Frontend
```

2. Install dependencies:
```bash
npm install
```

3. Environment Setup:
The `.env` file is already configured with Supabase credentials:
- NEXT_PUBLIC_SUPABASE_URL
- NEXT_PUBLIC_SUPABASE_ANON_KEY
- SUPABASE_SERVICE_ROLE_KEY

## Running the App

### Start Metro Server
```bash
npm start
```

### Run on Android
```bash
npm run android
```

### Run on iOS
```bash
npm run ios
```

## Project Structure

```
src/
├── contexts/
│   └── AuthContext.tsx     # Authentication context and hooks
├── lib/
│   └── supabase.ts         # Supabase client configuration
└── screens/
    ├── AuthScreen.tsx      # Login/Signup screen
    └── HomeScreen.tsx      # Main app screen for authenticated users
```

## Authentication Flow

1. **Unauthenticated**: Users see the AuthScreen with login/signup options
2. **Authentication**: Users can create accounts or sign in with existing credentials
3. **Authenticated**: Users are redirected to HomeScreen with access to app features
4. **Session Management**: Authentication state persists across app restarts

## Supabase Configuration

The app is configured to work with Supabase for:
- User authentication (email/password)
- Session management
- Secure token handling

## Development

To modify the app:
1. Edit files in the `src/` directory
2. The app will automatically reload with your changes
3. Use the React Native debugger for development

## Troubleshooting

If you encounter issues:
- Ensure all dependencies are installed: `npm install`
- Clear Metro cache: `npx react-native start --reset-cache`
- For iOS: `cd ios && pod install`
- Check [React Native Troubleshooting](https://reactnative.dev/docs/troubleshooting)

## Next Steps

- Implement menu browsing functionality
- Add order management system
- Integrate payment processing
- Add user profile management
