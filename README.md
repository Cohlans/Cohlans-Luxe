# Cohlans Shopping
Powered by Cohlans Creative Studios™

## Run it
    npm install
    npx expo install --fix      (matches all package versions to your Expo)
    npx expo start              (scan the QR code with Expo Go)

## Web version for Cloudflare Pages
    npx expo export --platform web
Upload the new `dist` folder at dash.cloudflare.com > Workers & Pages > Create > Pages > Upload assets.

## Android APK (free) and iPhone
    npm install -g eas-cli
    eas login
    eas init
    eas build -p android --profile preview     (gives an APK download link)
    eas build -p ios --profile preview         (needs Apple Developer account, $99/year)
