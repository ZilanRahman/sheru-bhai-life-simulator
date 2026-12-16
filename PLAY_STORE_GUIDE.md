# Publishing Zitu Bhai Life Simulator to Google Play Store

This project supports **both PC & Mobile** in browsers, **offline PWA installation** on Android/iOS, and **native Android `.aab` / `.apk` packaging** for the Google Play Store.

## Method 1: Automated Android `.aab` & `.apk` via GitHub Actions (Recommended)
Every push to `main` runs **Build Android AAB & APK (Play Store Ready)** in GitHub Actions:
1. Open your GitHub repository -> **Actions** tab -> click the latest **Build Android AAB & APK (Play Store Ready)** run.
2. Download the artifacts:
   - **`Zitu-Bhai-Mobile-APK`** (`app-debug.apk`): Install directly on your Android phone to test!
   - **`Zitu-Bhai-PlayStore-AAB`** (`app-release.aab`): App Bundle formatted for Google Play Console (`com.zilanrahman.zitubhai`).
3. **To Sign for Google Play Store**:
   - Either add GitHub Repository Secrets (`KEYSTORE_BASE64`, `KEYSTORE_PASSWORD`, `KEY_ALIAS`, `KEY_PASSWORD`) so GitHub Actions automatically outputs a signed `.aab`, **or** sign the downloaded `.aab` locally using Android `keytool` + `jarsigner`, then upload it in **Google Play Console**.

## Method 2: Trusted Web Activity (TWA / PWABuilder)
Because the site already ships `manifest.webmanifest`, offline `sw.js`, and 192px/512px/maskable PNG icons:
1. Visit **https://www.pwabuilder.com/** and enter `https://zilanrahman.github.io/sheru-bhai-life-simulator/`.
2. Click **Package For Stores -> Android -> Generate Package** to get a signed `.aab` + `assetlinks.json`.
