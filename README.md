# Daily Loops Habit Tracker

Open the web app: https://line-rows.github.io/daily-loops/

## Android app

The repository includes a Capacitor Android wrapper. It bundles the web app files into the app so the tracker opens without Chrome and remains available offline. GitHub Actions builds a debug APK and stores it as the `daily-loops-android-apk` workflow artifact.

To install from GitHub Actions, open the latest successful **Build Android APK** run, download the artifact, extract the ZIP, then install `app-debug.apk` on the phone. The install file is intended for personal use; it is not published to an app store.

## Move existing progress

The browser and Android app keep separate local copies of tracker data. In the current Chrome tracker, open **Back up or transfer your data**, choose **Prepare backup**, then **Copy backup**. In the Android app, open the same section, paste the backup into the text box, and choose **Import backup**. Import replaces the data currently saved in the app.

## Web app details

The PWA also works in Chrome and can be installed from the browser. Habit and weight progress stays on the device and is not sent to GitHub.
