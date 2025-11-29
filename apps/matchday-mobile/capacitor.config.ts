import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'io.matchday.app',
  appName: 'MatchDay',
  // Point to matchday-mobile build output
  webDir: '../../dist/apps/matchday-mobile',
  server: {
    // Development server - points to matchday-mobile dev server
    url: 'http://10.0.2.2:4300',
    cleartext: true,
  },
};

export default config;
