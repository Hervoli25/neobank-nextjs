import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.neobank.app',
  appName: 'NeoBank',
  webDir: 'out',

  // Server configuration for development
  server: {
    // Uncomment for live reload during development
    // url: 'http://192.168.1.X:3000',
    // cleartext: true
  },

  // Android-specific configuration
  android: {
    // Allow mixed content for development
    allowMixedContent: true,
    // Enable hardware acceleration for better performance
    webContentsDebuggingEnabled: true,
  },

  // iOS-specific configuration
  ios: {
    // Content mode for better rendering
    contentInset: 'automatic',
    // Scroll behavior
    scrollEnabled: true,
  },

  // Plugins configuration
  plugins: {
    // Status bar configuration
    StatusBar: {
      style: 'dark',
      backgroundColor: '#050505',
    },
    // Splash screen configuration
    SplashScreen: {
      launchShowDuration: 2000,
      backgroundColor: '#050505',
      showSpinner: false,
    },
  },
};

export default config;
