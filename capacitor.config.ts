import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.chatpro.app',
  appName: 'CHATPRO',
  webDir: 'dist',
  server: {
    androidScheme: 'https'
  }
};

export default config;
