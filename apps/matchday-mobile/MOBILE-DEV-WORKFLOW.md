# Mobile Development Workflow

## Architecture Overview

The mobile app uses **Ionic components** and stays entirely within `matchday-mobile`:

- **Welcome Screen**: Served from `matchday-mobile` (port 4300)
- **Main App**: Stays in `matchday-mobile` with Ionic navigation
- **No redirect**: App doesn't redirect to `matchday-web`

## Development Setup

### Prerequisites

1. Android Emulator running
2. `matchday-mobile` dev server running

### Quick Start

```bash
# Start matchday-mobile server
npm run mobile

# In another terminal, install/run on emulator
npm run android:install
```

### Install/Reinstall App on Emulator

```bash
# Method 1: Install only
npm run android:install

# Method 2: Install and run
npm run android:run
```

### Sync Capacitor (after config changes)

```bash
npm run cap:sync
```

## How It Works

### Development Flow

1. **App Launch**:

   - Capacitor loads `http://10.0.2.2:4300` (matchday-mobile)
   - Shows welcome screen from `matchday-mobile`

2. **User Accepts**:

   - `WelcomeComponent.onStart()` is called
   - Navigates to `/home` within `matchday-mobile` (Router navigation)
   - Main app loads with Ionic mobile shell

3. **Live Reload**:
   - Changes in `matchday-mobile` → Reload automatically
   - No need to reinstall for code changes

### URL Mapping (Android Emulator)

- `http://10.0.2.2:4300` → `localhost:4300` (matchday-mobile)

> **Note**: `10.0.2.2` is the special IP that Android emulator uses to access the host machine's `localhost`

## Sharing Code Between Web and Mobile

Although mobile and web apps are separate, you share components through libraries:

```
libs/
  ├── shared/ui/          → UI components (buttons, cards, etc.)
  ├── contexts/team/      → Business features
  └── core/layout/        → Layout components
```

**Example:**

```typescript
// Both apps use the same components
import { ButtonComponent } from '@matchday/ui/atoms/button';
import { ManagerDashboardComponent } from '@matchday/team/feature';
```

## Deployment Workflow

### Build for Production

```bash
# 1. Build matchday-mobile
npm run build:mobile

# 2. Sync with Capacitor
npm run cap:sync

# 3. Build Android APK
npm run build:android:apk

# 4. Or build Android Bundle for Play Store
npm run build:android:bundle
```

## Troubleshooting

### App shows blank screen

- Ensure `matchday-mobile` dev server is running on port 4300
- Check that emulator can access `http://10.0.2.2:4300`

### Changes not reflecting

- Reinstall the app: `npm run android:install`
- Clear app data in emulator settings

### Welcome screen doesn't navigate

- Check browser console in Chrome DevTools (`chrome://inspect`)
- Verify routes are configured in `matchday-mobile/src/app/app.routes.ts`
- Check that `AppLayoutComponent` is imported correctly
