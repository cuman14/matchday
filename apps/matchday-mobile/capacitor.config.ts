import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'io.matchday.app',
  appName: 'MatchDay',
  webDir: '../../dist/apps/matchday-web/browser',
  server: {
    url: 'http://192.168.1.65:4200',
    cleartext: true,
  },
};

export default config;
