# Daily Loops Habit Tracker

Open the web app: https://line-rows.github.io/daily-loops/

## Features

- Daily home routines grouped by morning, afternoon, evening, and night, with custom daily habits. Any habit can be deleted from the tracker.
- Grease-the-groove sets and optional rest days.
- Couch to 5K tracker with 8 weeks and 3 unticked workouts per week.
- Weight journey milestones from 70 kg to 65 kg.
- Flag the previous due day as missed or mark it done later, with reminders aligned to each habit’s schedule.
- Fourteen-day history for each habit, plus an active streak that stays intact during the current day and unlocks adding habits without confirmation after 14 consecutive completed scheduled days.
- Queue upcoming habit ideas and promote them after the streak unlocks. You can also add early after three confirmation prompts; adding a habit does not reset the streak.
- Optional minimum, medium, and stretch-goal statements for every habit.
- A small celebration when all habits due that day are complete.

## Android app

The repository includes a Capacitor Android wrapper. It bundles the web app files into the app so the tracker opens without Chrome and remains available offline. GitHub Actions builds a debug APK and stores it as the `daily-loops-android-apk` workflow artifact.

To install from GitHub Actions, open the latest successful **Build Android APK** run, download the artifact, extract the ZIP, then install `app-debug.apk` on the phone. The install file is intended for personal use; it is not published to an app store.

## Move existing progress

The browser and Android app keep separate local copies of tracker data. In the Chrome tracker, open **Back up or transfer your data**, choose **Prepare backup**, then **Copy backup**. In the Android app, open the same section, paste the backup into the text box, and choose **Import backup**. Import replaces the data currently saved in the app.

Habit, weight, history, goal-level, Couch to 5K, and upcoming-habit data stays on the device and is not sent to GitHub.
