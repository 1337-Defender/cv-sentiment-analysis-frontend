import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.manipaldubai.app',
  appName: 'feedback-kiosk',
  webDir: 'dist',
  server: {
    androidScheme: 'https' // Tricks the app into thinking it's on a secure server
  }
};

export default config;
