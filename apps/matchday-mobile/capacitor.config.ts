import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'io.matchday.app',
  appName: 'MatchDay',
  webDir: '../../dist/apps/matchday-mobile',
  server: {
    url: 'http://192.168.1.65:4300',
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
