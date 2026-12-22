# SafeSite

SafeSite is a mobile-first prototype for reporting workplace hazards. You can attach a photo, describe the hazard, select a severity level, and pinpoint where it happened. The app uses Ionic Angular, TypeScript, SCSS, and Capacitor.

> **Practice mode**  
> Submit Report writes the report to the browser console only. No report is saved or sent to a supervisor. Dashboard counts are sample data. Use fictional details and a test image for demos.

## Run locally

Use Node.js 24.15 or later in the 24.x series, npm, and Git. You need access to the private repository to clone it.

```sh
git clone https://github.com/divyalonare/safesite.git
cd safesite
npm ci
npm start
```

Open [localhost:4200](http://localhost:4200). The root route redirects to the dashboard. No backend or API keys are required.

If you already have the Ionic CLI installed, you can run `ionic serve` instead of `npm start`. Ionic normally uses [localhost:8100](http://localhost:8100). Use the URL printed in your terminal.

## Try a report

1. Select **Report a Hazard** on the dashboard.
2. Optionally choose a test image. On desktop, **Take photo** opens a file picker. You can preview, replace, or remove the image.
3. Enter **Blocked stairwell** as the title, choose **Blocked Emergency Exit**, and select **High**.
4. Enter **Building A, floor 2** or select **Detect location**. Detection requests device location and displays coordinates with estimated accuracy. Manual entry works even if you deny permission.
5. Enter **Boxes are blocking the stairwell door** in the description.
6. Open your browser's developer console and select **Submit Report**. Look for `Hazard Report:` with the form values, a timestamp, and the initial status `Pending`.

The console entry can include precise coordinates and a temporary image URL. Remove coordinates before submitting if you prefer to use a typed location. Reloading the page clears the form and photo preview.

## Explore the code

| File | What to look for |
| --- | --- |
| [Application routes](src/app/app.routes.ts) | Default redirect and lazy loading |
| [Dashboard component](src/app/pages/dashboard/dashboard.page.ts) | Time-based greeting, sample statistics, and navigation |
| [Dashboard template](src/app/pages/dashboard/dashboard.page.html) | Responsive Ionic grid and Angular loops |
| [Report component](src/app/pages/report-hazard/report-hazard.page.ts) | Reactive forms, validation, signals, camera, and geolocation |
| [Report template](src/app/pages/report-hazard/report-hazard.page.html) | Photo preview, severity controls, and field errors |
| [Capacitor configuration](capacitor.config.ts) | App ID and web build directory |

## Development commands

| Command | Purpose |
| --- | --- |
| `npm run build` | Build the web app into `www/` |
| `npm run lint` | Check code style and end-to-end test types |
| `npm run test:unit` | Run Angular unit tests once |
| `npx playwright install chromium` | Install the browser for Playwright |
| `npm run test:e2e` | Run the mobile Chrome browser test |

The [starter browser test](e2e/app.spec.ts) still expects the original Ionic welcome page. It needs updating for the SafeSite dashboard.

## Next steps

- Save reports and photos locally so they survive a restart.
- Calculate dashboard totals from saved reports and add report history.
- Add native platform projects and verify camera and location permissions on physical devices.
