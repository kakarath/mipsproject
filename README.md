# MIPSProject – Getting Started

## 0) Prereqs

- Install Node.js LTS.
- Install Expo CLI: `npm i -g expo-cli` (optional; `npx` works too).
- Install Expo Go on your phone (iOS/Android) for quick testing.

## 1) Create the project

```bash
npx create-expo-app mipsproject
cd mipsproject
```

## 2) Install deps

```bash
npm i @react-navigation/native @react-navigation/bottom-tabs @react-navigation/native-stack
npx expo install react-native-screens react-native-safe-area-context react-native-webview expo-av expo-linking
```

## 3) Replace files

- Replace your `App.js` with the **App.js** above.
- (Optional) Replace your `package.json` with the one above.

## 4) Run it

```bash
npm start
```

- Scan the QR with Expo Go, or press `i`/`a` to run iOS/Android.

## 5) Add your content

- **Video**: in `CategoryVideoScreen`, replace `exampleYouTube` with your real YouTube/Vimeo link.
- **Descriptions & Links**: in `CategoryDetailsScreen`, paste your PDF text and add external links.
- **More Screens**: duplicate `CategoryMenuScreen`, `CategoryVideoScreen`, and `CategoryDetailsScreen` patterns for new sections.

## 6) Optional: load a PDF in-app

If you want a simple PDF viewer screen, add another Stack screen using `react-native-webview` pointing to a remote PDF URL or a file stored on-device.

```jsx
function PdfViewerScreen() {
  return (
    <View style={{ flex: 1 }}>
      <WebView
        style={{ flex: 1 }}
        source={{ uri: "https://example.com/your.pdf" }}
      />
    </View>
  );
}
```

Register it in `HomeStack` and link to it from `HomeScreen`.

## 7) Ship it

- Android: `expo run:android` → Android Studio build.
- iOS: `expo run:ios` → Xcode build (macOS).

\*/
