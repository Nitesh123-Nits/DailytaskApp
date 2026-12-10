# Daily Tasks — Android & Windows apps

Installable apps for **Daily Tasks**, built automatically by GitHub Actions (`.github/workflows/apps.yml`).

## Download

👉 **[Releases → Latest](https://github.com/Nitesh123-Nits/DailytaskApp/releases/latest)**

| Device | File | Install |
|---|---|---|
| 📱 Android | `…-Android-<version>.apk` | Open it on the phone → allow *Install unknown apps* when asked → **Install**. |
| 💻 Windows | `…-Setup-<version>.exe` | Run it. If SmartScreen shows "Windows protected your PC" → **More info → Run anyway** (not code-signed). Adds Start menu + desktop shortcuts. |
| 💻 Windows, no install | `…-Portable-<version>.exe` | Double-click to run. |

## How it works

- Both apps open the live site **https://nitesh123-nits.github.io/DailytaskApp/** in their own full-screen window, so every website update reaches them automatically. No rebuild needed.
- The site's service worker keeps working inside the apps, so pages you've opened work offline. If the very first launch has no internet, a retry screen is shown.
- The Android app adds native **reminders** (Capacitor Local Notifications): the web page hands its reminder schedule to Android, so nudges and task-time alerts fire even when the app is closed. Notification permission is asked when you first turn reminders on.
- **Auto-save folder**: the app keeps `Documents/Daily Tasks/daily-tasks-backup.json` up to date after every change (on by default; turn off under ⋮ > Auto-save folder). Open the Files app > Documents > Daily Tasks to see it. On Android 10 and older the app asks for storage permission the first time it saves.
- Links to other websites open in the phone's/PC's normal browser.
- Android uses Capacitor, generated fresh on every build from `apps/android`; Windows uses Electron.
- App data (progress, settings, saved items) lives inside each app. It is **separate from the browser/PWA copy**, so data saved in Chrome doesn't appear in the app automatically.

## Rebuilding

A new release is built when anything in `apps/` (or the workflow) changes, or manually: **Actions → Build Android & Windows apps → Run workflow**. Each build gets version `1.0.<run number>` and installs over the previous one, keeping data.

## Signing

APKs are signed with `apps/sideload.jks` (same key for all of Nitesh's apps), so updates install over old versions. That key is public in this repo, which is fine for personal sideloading but means **only install APKs from this repo's Releases page**.

For a private key (e.g. before publishing on the Play Store), add repo secrets `ANDROID_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_PASSWORD` and `ANDROID_KEY_ALIAS`; the workflow uses them automatically. Switching keys means uninstalling the old app once.
