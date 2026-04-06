# Eric's Barbers Mobile App

Customer mobile application for Eric's Barbers, built with React Native, Expo, Expo Router, and TypeScript for iOS and Android.

The repository currently contains the Expo application scaffold and UX journey design. Mobile 1.0 will provide customer and guest booking journeys; staff and administration interfaces are not part of the accepted mobile scope.

## Architecture direction

- Expo with Continuous Native Generation (CNG)
- generated `ios` and `android` directories are not committed
- native configuration belongs in Expo app configuration and config plugins
- the app will communicate directly with the NestJS API, not the Next.js BFF
- both guest and authenticated booking journeys are required
- native authentication, secure token storage, and universal/app links will be introduced through their delivery tickets
- the API-owned OpenAPI document will be the source for generated client code

See the central [mobile requirements](https://github.com/Erics-Barbers/erics-barbers-docs/blob/main/Mobile%20App%20Requirements.md), [delivery roadmap](https://github.com/Erics-Barbers/erics-barbers-docs/blob/main/Mobile%20App%20Delivery%20Roadmap.md), and [ADR 0022](https://github.com/Erics-Barbers/erics-barbers-docs/blob/main/Decision%20Records/ADR%200022%20-%20Build%20A%20Customer%20Mobile%20App%20With%20React%20Native%20And%20Expo.md).

## Prerequisites

- Node.js 22
- npm
- Xcode and an iOS Simulator for iOS development
- Android Studio, an Android SDK, Java 17, and an Android emulator for Android development

## Install

```bash
npm install
```

## Run

Create and install a native development build:

```bash
npm run ios
npm run android
```

After a development build is installed, start Metro for it with:

```bash
npx expo start --dev-client
```

Running `npm run ios` or `npm run android` also performs an Expo prebuild when required. The generated native folders remain local and can be recreated from `app.json` and installed config plugins.

## Commands

| Command | Purpose |
| --- | --- |
| `npm start` | Start the Expo development server. |
| `npm run ios` | Generate/build native iOS code and open the app in the simulator. |
| `npm run android` | Generate/build native Android code and open the app in an emulator/device. |
| `npm run web` | Run Expo's web target for development convenience; it is not the production web client. |
| `npm run lint` | Run Expo ESLint. |

## Project structure

```text
src/app/                 Expo Router routes and layouts
assets/                  Application icons and images
app.json                 Expo and native application configuration
Mobile App UX.excalidraw Mobile views and journey design
```

## Current status

The app is scaffolded and can run as a native development build. Feature architecture and product journeys are delivered through the Mobile 1.0 backlog rather than the original Expo starter tutorial.
