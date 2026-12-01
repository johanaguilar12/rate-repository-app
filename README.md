# Rate Repository App

React Native application for browsing, sorting, filtering, and reviewing GitHub repositories, built with **Expo SDK 55** and **Apollo Client** for Full Stack Open (Part 10).

## Preview with Expo Go (EAS Update)

Scan the QR code below with **Expo Go** (SDK 55) to open the published preview connected to the University of Helsinki Rate Repository API:

<p align="center">
  <img src="./assets/eas-preview-qr.png" alt="Expo Go Preview QR Code" width="320" />
</p>

- **Expo Go URL**: `exp://u.expo.dev/bb6ccd33-6ad6-4efa-9e13-7081f3093337/group/3836af71-0e7e-4212-bce2-cddc288c806c`

## Local Development

1. Install dependencies:
   ```bash
   npm install
   ```
2. Configure `.env` with your running `rate-repository-api` GraphQL endpoint:
   ```env
   EXPO_PUBLIC_APOLLO_URI=http://localhost:4000/graphql
   ```
3. Start Expo:
   ```bash
   npm start
   ```

## Scripts

- `npm start` — Start Expo development server
- `npm run web` — Run the app in a web browser
- `npm test` — Run Jest unit tests
- `npm run lint` — Run ESLint checks
