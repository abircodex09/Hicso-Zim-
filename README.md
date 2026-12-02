# Hicso Zim — Android starter repository

A mobile-first React Native / Expo starter for the Hicso Zim social app concept.

## Included in this starter
- Dark-themed app shell
- Home feed demo and story row
- Bottom navigation: Home, Search, Reels, Chats, Profile
- Chat screen with Notes area above the message list
- Chat input with a lower-right diagonal neon glow
- 7-second long-press color picker while the input is empty

## Important scope note
This is a **starter UI**, not a complete Instagram-like social network. Login, real accounts, database, uploads, real-time chat, stories, Notes publishing, Reels playback, notifications, moderation and production security still need to be implemented and tested.

No software can be guaranteed bug-free on every Android device. Test each change before adding the next feature.

## Upload this ZIP to GitHub from a phone
1. Create a new repository named `Hicso-Zim` on GitHub.
2. Download and extract this ZIP on your phone.
3. Open the repository in GitHub in your mobile browser.
4. Choose **Add file → Upload files**.
5. Upload the extracted files and folders (upload the contents, not the outer ZIP).
6. Commit the upload.

## Run the project using GitHub Codespaces
1. Open the repository on GitHub.
2. Choose **Code → Codespaces → Create codespace on main**.
3. In the Codespaces terminal run:

```bash
npm install
npx expo install --fix
npx expo start --tunnel
```

4. For a browser preview, use the forwarded Expo web URL if web support is configured. For Android device preview, use Expo Go and the QR/link shown by Expo where supported.

## Build an Android APK
For an APK, use Expo Application Services (EAS). This requires an Expo account and may be subject to EAS plan limits.

```bash
npm install
npx eas-cli login
npx eas-cli build:configure
npx eas-cli build --platform android --profile preview
```

The APK build runs on EAS cloud infrastructure. Do not commit passwords, signing keys, service-role keys, or private tokens.

## Tech stack
- Expo SDK 54
- React Native 0.81
- React 19
- expo-linear-gradient

## Before production
- Add authentication and authorization.
- Add database policies and secure storage.
- Add upload validation, size limits and media processing.
- Add abuse reporting, blocking and moderation.
- Add error monitoring, automated tests and Android device testing.
