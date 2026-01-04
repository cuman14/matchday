import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'io.matchday.dev.app',
  appName: 'MatchDay',
  webDir: '../../dist/apps/matchday-mobile',
  server: {
    cleartext: true,
    url: 'http://192.168.1.76:4300',
  },
  plugins: {
    StatusBar: {
      style: 'dark',
      overlay: true,
    },
  },
};

if (process.env['CAP_LIVE'] === 'true') {
  config.server = {
    url: 'http://192.168.1.76:4300',
    cleartext: true,
  };
}

export default config;
