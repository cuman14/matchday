# MatchDay - Angular 21 + Capacitor Monorepo

A complete DDD-based monorepo for managing amateur football teams with separate web and mobile applications.

## 🏗️ Project Structure

```
matchday/
├── apps/
│   ├── matchday-web/          # Angular SPA for managers (web)
│   └── matchday-mobile/       # Angular + Capacitor app for players (mobile)
├── libs/
│   ├── core/                  # Core configuration and auth
│   ├── shared/ui/             # Reusable UI components
│   └── contexts/              # DDD Bounded Contexts
│       ├── team/              # Team management context
│       │   ├── domain/        # Entities, value objects, rules
│       │   ├── application/   # Use cases
│       │   ├── infrastructure/# Mock repositories
│       │   └── ui/            # Angular components
│       ├── match/             # Match management context
│       │   ├── domain/
│       │   ├── application/
│       │   ├── infrastructure/
│       │   └── ui/
│       └── player/            # Player management context
│           ├── domain/
│           ├── application/
│           ├── infrastructure/
│           └── ui/
└── firebase/                  # Firebase configuration (placeholders)
    ├── firestore.rules        # Firestore security rules
    ├── storage.rules          # Storage security rules
    ├── firebase.json          # Firebase config
    └── functions/             # Cloud Functions
```

## 🎯 Key Features

### Role-Based Access Control
- **Manager**: Full team management, create matches, publish lineups
- **Coach**: Tactical decisions, lineup management, player stats
- **Player**: Confirm availability, view matches, update profile

Users can have multiple roles simultaneously.

### DDD Architecture
- **Domain Layer**: Pure business logic, no dependencies
- **Application Layer**: Use cases that orchestrate domain logic
- **Infrastructure Layer**: Mock repositories (ready for Firebase integration)
- **UI Layer**: Angular components consuming use cases

### Technology Stack
- **Framework**: Angular 21
- **Monorepo**: NX 22
- **Styling**: TailwindCSS 4
- **Mobile**: Capacitor 7
- **Backend**: Firebase (placeholders for future integration)
- **State Management**: RxJS

## 📦 Installation

```bash
cd matchday
npm install
```

## 🚀 Development

### Web Application
```bash
# Serve web app
npx nx serve matchday-web

# Build web app
npx nx build matchday-web
```

### Mobile Application
```bash
# Serve mobile app in browser
npx nx serve matchday-mobile

# Build mobile app
npx nx build matchday-mobile

# Sync with Capacitor
npx cap sync

# Open in native IDEs
npx cap open ios
npx cap open android
```

## 🔥 Firebase Setup (TODO)

The project includes Firebase configuration placeholders. To integrate Firebase:

1. Create a Firebase project at https://console.firebase.google.com
2. Update `libs/core/src/lib/config/firebase.config.ts` with your credentials
3. Update `firebase/.firebaserc` with your project ID
4. Configure Firestore rules in `firebase/firestore.rules`
5. Configure Storage rules in `firebase/storage.rules`
6. Deploy Cloud Functions from `firebase/functions/`

## 📚 Library Structure

### Core (`@matchday/core`)
- Firebase configuration (placeholder)
- User model with role management
- Authentication service (mock implementation)

### Team Context (`@matchday/team/*`)
- **Domain**: Team, TeamPlayer entities
- **Application**: CreateTeam, AddPlayer use cases
- **Infrastructure**: MockTeamRepository
- **UI**: Team components (TODO)

### Match Context (`@matchday/match/*`)
- **Domain**: Match entity with status management
- **Application**: CreateMatch, PublishLineup, ConfirmAttendance use cases
- **Infrastructure**: MockMatchRepository
- **UI**: Match components (TODO)

### Player Context (`@matchday/player/*`)
- **Domain**: Player entity with availability tracking
- **Application**: ConfirmAvailability, AssignRole use cases
- **Infrastructure**: MockPlayerRepository
- **UI**: Player components (TODO)

## 🎨 Styling

TailwindCSS is configured with a custom color palette:
- Primary: Blue tones
- Secondary: Purple tones
- Success: Green
- Warning: Orange
- Danger: Red

Font family: Inter (from Google Fonts)

## 🧪 Testing

```bash
# Run all tests
npx nx run-many --target=test --all

# Run specific project tests
npx nx test matchday-web
```

## 📱 Mobile Development

### Requirements
- **iOS**: Xcode on macOS
- **Android**: Android Studio

### Capacitor Plugins
- `@capacitor/core`: Core functionality
- `@capacitor/android`: Android platform
- `@capacitor/ios`: iOS platform

Additional plugins can be added for:
- Push notifications
- Local storage
- Camera access
- Geolocation

## 🏛️ Architecture Principles

### Hexagonal Architecture (Ports & Adapters)
- Domain defines repository interfaces (ports)
- Infrastructure implements repositories (adapters)
- Easy to swap implementations (mock → Firebase → other backend)

### Dependency Rule
- Domain depends on nothing
- Application depends only on domain
- Infrastructure depends on domain and application
- UI depends on application

### Clean Imports
TypeScript path mappings configured for clean imports:
```typescript
import { Team } from '@matchday/team/domain';
import { CreateTeamUseCase } from '@matchday/team/application';
import { MockTeamRepository } from '@matchday/team/infrastructure';
```

## 📝 Next Steps

1. **Implement UI Components**: Create Angular components for each context
2. **Add Routing**: Configure routing for web and mobile apps
3. **Integrate Firebase**: Replace mock repositories with Firebase implementations
4. **Add Authentication**: Implement Firebase Auth
5. **Implement Cloud Functions**: Add notification triggers and scheduled tasks
6. **Add Tests**: Unit and integration tests for all layers
7. **Mobile Features**: Implement Capacitor plugins for native functionality

## 📄 License

MIT

## 👥 Contributors

Your team here!
