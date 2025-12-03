/**
 * Production environment configuration
 * This configuration is used for production builds
 * TODO: Replace with actual production Firebase credentials
 */
export const environment = {
  production: true,
  envName: 'production',
  firebase: {
    apiKey: 'YOUR_PROD_API_KEY',
    authDomain: 'matchday-prod.firebaseapp.com',
    projectId: 'matchday-prod',
    storageBucket: 'matchday-prod.firebasestorage.app',
    messagingSenderId: 'YOUR_PROD_MESSAGING_SENDER_ID',
    appId: 'YOUR_PROD_APP_ID',
  },
  webUrl: 'https://matchday-prod.web.app',
};
