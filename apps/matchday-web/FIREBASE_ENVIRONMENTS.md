# Firebase Environment Configuration

This document explains how Firebase environments are configured in the Matchday application.

## Environment Files

The application uses environment-specific configuration files located in `apps/matchday-web/src/environments/`:

- **`environment.ts`**: Default environment file that exports the development configuration
- **`environment.dev.ts`**: Development environment configuration
- **`environment.prod.ts`**: Production environment configuration

## File Replacements

The build system automatically replaces `environment.ts` with the appropriate environment file based on the build configuration:

- **Development builds**: Uses `environment.dev.ts`
- **Production builds**: Uses `environment.prod.ts`

This is configured in `apps/matchday-web/project.json` under the `fileReplacements` section.

## Usage

### Running in Development Mode

```bash
npm run web
# or
nx serve matchday-web
```

This will use the **development** Firebase configuration.

### Building for Production

```bash
npm run build:web
# or
nx build matchday-web --configuration=production
```

This will use the **production** Firebase configuration.

### Building for Development

```bash
nx build matchday-web --configuration=development
```

This will use the **development** Firebase configuration in the build.

## Firebase Services

The Firebase SDK is initialized in `libs/core/src/lib/config/firebase.config.ts` and exports the following services:

- `app`: Firebase App instance
- `auth`: Firebase Authentication
- `db`: Firestore Database
- `storage`: Firebase Storage
- `functions`: Firebase Functions

### Example Usage

```typescript
import { auth, db } from '@matchday/core/config';

// Use Firebase Auth
const user = auth.currentUser;

// Use Firestore
const docRef = doc(db, 'users', userId);
```

## Security Notes

⚠️ **Important**: Firebase client configuration (API keys, project IDs, etc.) are **not secret** and are designed to be public. The real security comes from:

1. **Firebase Security Rules** for Firestore, Storage, and Realtime Database
2. **Firebase App Check** to prevent abuse
3. **Proper authentication and authorization** in your application

Never commit:

- Service Account Keys (backend credentials)
- Private API keys
- Server-side secrets

## Adding Production Configuration

To add production Firebase credentials:

1. Open `apps/matchday-web/src/environments/environment.prod.ts`
2. Replace the placeholder values with your production Firebase configuration
3. Commit the changes (it's safe to commit Firebase client configuration)

## Environment Structure

```typescript
export const environment = {
  production: boolean,
  envName: string,
  firebase: {
    apiKey: string,
    authDomain: string,
    projectId: string,
    storageBucket: string,
    messagingSenderId: string,
    appId: string,
  },
};
```
