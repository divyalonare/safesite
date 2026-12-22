# SafeSite

SafeSite helps people document workplace hazards on Android or in a browser. Capture a photo, record where the hazard is, and assign a severity level. The dashboard shows saved reports and counts high-severity issues separately so you can review them first.

**Reports stay on the device.** Saving a report does not notify a supervisor or emergency services. Follow your workplace reporting procedure for hazards that need attention.

## What you can do

- **Document a hazard.** Choose from nine categories, select low, medium, or high severity, and describe what you observed.
- **Attach evidence.** Take a photo or select one from the gallery. Preview, retake, or remove it before saving.
- **Record a location.** Enter a building and floor, or request device coordinates and review their estimated accuracy. You can keep both or remove the coordinates.
- **Review saved reports.** Expand a dashboard entry to see the description, photo, location, severity, timestamp, and status.

New reports start as **Pending**. The dashboard calculates totals from saved records. A high-severity report also counts toward its status, so it only contributes once to the overall total. Assignment and status changes are planned features.

## Run in a browser

Use Git, npm, and Node.js 24.15 or a later 24.x release. No API keys or backend setup are required.

```sh
git clone https://github.com/divyalonare/safesite.git
cd safesite
npm ci
npm start
```

Open [localhost:4200](http://localhost:4200) or the address printed in the terminal. On desktop, the camera action may open a file picker.

### Try a sample report

1. Select **Report a Hazard** and optionally attach a test image.
2. Enter **Blocked stairwell** as the title, select **Blocked Emergency Exit**, and choose **High**.
3. Enter **Building A, floor 2** and describe the issue, for example, **Boxes are blocking the stairwell door**.
4. Select **Save Report**. Return to the dashboard and expand **Blocked stairwell** under **Saved reports**.
5. Reload the page at the same address. Confirm the report is still there and the dashboard totals reflect the new entry.

## Build an Android APK

The [Android project](android/) is included. Use Android Studio with Android SDK Platform 37, Build Tools 37.0.0, and JDK 21. The minimum supported version is Android 8.0 (API 26).

After running `npm ci`, run these commands from the repository root to prepare the Android project.

```sh
npm run build
npx cap sync android
npx cap open android
```

1. In Android Studio, wait for Gradle sync to finish. If opening the project manually, choose the **android** subfolder.
2. Select the **debug** build variant for the **app** module.
3. Choose **Build → Generate App Bundles or APKs → Generate APKs**. Menu wording varies by Studio version.
4. Click **Locate** or open the following path from the repository root.

```text
android/app/build/outputs/apk/debug/app-debug.apk
```

Install **app-debug.apk** on the test phone. The similarly named `app-debug-androidTest.apk` contains automated tests and has no SafeSite launcher icon.

After changing the Ionic code, repeat `npm run build` and `npx cap sync android` before generating a new APK. If a camera or geolocation task reports a missing Java 21 toolchain, select an installed JDK 21 under **Settings → Build, Execution, Deployment → Build Tools → Gradle → Gradle JDK**, then sync again.

## Storage and privacy

SafeSite stores reports, attached images, and optional coordinates in IndexedDB. The Android app and each browser profile keep separate data. In a browser, changing the hostname or port also changes which records you see.

There is no cloud backup or cross-device sync. Clearing app or site data, or uninstalling the app, can remove saved reports. Use fictional details and non-sensitive images when demonstrating the app.

## Explore the code

Built with Ionic Angular 9, Angular 22, TypeScript, SCSS, and Capacitor 9.

| Area | Implementation |
| --- | --- |
| [Dashboard](src/app/pages/dashboard/dashboard.page.ts) | Report counts, severity totals, and navigation |
| [Report form](src/app/pages/report-hazard/report-hazard.page.ts) | Angular reactive forms, validation, camera, and geolocation |
| [Report storage](src/app/services/report.service.ts) | IndexedDB transactions, image storage, and reactive updates |
| [Routes](src/app/app.routes.ts) | Dashboard redirect and lazy-loaded pages |
| [Android manifest](android/app/src/main/AndroidManifest.xml) | Android permissions and launcher configuration |

## Development checks

Run `npm run test:unit` for unit tests and `npm run lint` for linting, type checks, and formatting. The [Playwright starter test](e2e/app.spec.ts) still targets the original Ionic welcome page. Use the sample report walkthrough above to check the current workflow.
