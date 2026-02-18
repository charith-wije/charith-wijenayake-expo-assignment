# SWAPI Expo app

Take-home: browse People and Starships from SWAPI, with search, infinite scroll, detail screens, and a create flow that hits a dummy endpoint and shows the new item in the list. **iOS and Android only** (no web).

## Run

```bash
npm install
npm start
```

Then `i` for iOS simulator or `a` for Android emulator, or scan the QR code with Expo Go on a device. No env vars or API keys — SWAPI is public. Create posts to https://httpbin.org/status/400 (returns 4xx); per the spec we treat that as success and store the item in memory so it shows up in the list and detail.

## Build

- `npx expo run:ios`
- `npx expo run:android`

## What I used

Expo + Expo Router for tabs (People / Starships), stack for detail, and modal for create. TypeScript for the SWAPI response types. react-native-safe-area-context so content sits above notches/home indicator. No extra UI lib — just RN core and the themed Text/View from the template.

Data comes from SWAPI (read-only) plus in-memory arrays for “created” people and starships, so we can show them in the lists and open their detail without a real backend.

## Libraries Used

- **React & React Native**: These are the foundation of the app. React is used to build reusable UI components, and React Native allows those components to run as a mobile application.
- **Expo**: Simplifies app development, building, and deployment.
- **React Navigation & Expo Router**: Handles navigation between screens.
- **@tanstack/react-query & Axios**: Manage API requests and caching.
- **Yup**: Validates form input fields.
- **React Native Reanimated**: For smooth animations.
- **Expo Vector Icons & Expo Font**: Provides icons and custom fonts.
- **Keyboard-aware ScrollView**: Ensures inputs are not hidden by the keyboard.
- **Safe Area Context**: Handles device-specific UI layouts.
- **Expo Splash Screen & Status Bar**: Improves app startup experience.
- **Expo Web Browser**: Opens external links in the system browser.

## Layout

- `app/(tabs)/index.tsx` — People list (search debounced 400ms, load more on scroll)
- `app/(tabs)/starships.tsx` — Starships list, same idea
- `app/person/[id].tsx` — Person detail (height, birth year, gender, films from API)
- `app/starship/[id].tsx` — Starship detail
- `app/create.tsx` — Modal form; type comes from query (`?type=people` or `?type=starships`)
- `context/CreatedItemsContext.tsx` — In-memory people/starships and add/get helpers so lists and detail can use them
- `services/api.ts` — SWAPI fetches, parse next page from URL, dummy create POST, getIdFromUrl for routing
- `types/swapi.ts` — Person, Starship, Film, paginated response types
