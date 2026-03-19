# Snooker FrameMaster

This is a Next.js application built with Firebase Studio.

## Getting Started

To get started, take a look at `src/app/page.tsx`.

To run the app locally, use:

```bash
npm run dev
```

## Deployment to Firebase Hosting

This project is configured for static deployment to Firebase Hosting.

### Prerequisites

1.  **Install Firebase CLI:** If you haven't already, install the Firebase command-line tools globally.
    ```bash
    npm install -g firebase-tools
    ```
2.  **Login to Firebase:**
    ```bash
    firebase login
    ```
3.  **Set Firebase Project:** Open the `.firebaserc` file and replace `"YOUR_FIREBASE_PROJECT_ID"` with your actual Firebase project ID.

### Deploying

1.  **Build the application:** This command creates a static version of your site in the `out` directory.
    ```bash
    npm run build
    ```
2.  **Deploy to Firebase:** This command will upload the contents of the `out` directory to Firebase Hosting.
    ```bash
    firebase deploy --only hosting
    ```

After the deployment is complete, the Firebase CLI will provide you with the URL to your live site.
