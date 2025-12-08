import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'io.matchday.app',
  appName: 'MatchDay',
  // Point to matchday-mobile build output
  webDir: '../../dist/apps/matchday-mobile',
  server: {
    // Development server - points to matchday-mobile dev server
    // Mobile app stays within matchday-mobile (no redirect to web)
    url: 'http://10.0.2.2:4300',
    cleartext: true,
  },
  plugins: {
    StatusBar: {
      style: 'dark',
      overlay: true,
    },
  },
};

export default config;
