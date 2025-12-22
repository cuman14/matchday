import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'io.matchday.dev.app',
  appName: 'MatchDay',
  webDir: '../../dist/apps/matchday-mobile',
  server: {
    url: 'http://192.168.18.13:4300',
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
