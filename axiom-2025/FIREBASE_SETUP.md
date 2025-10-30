# Firebase Setup Guide for Axiom 2025 Countdown Timer

This guide will help you set up Firebase Realtime Database to synchronize the countdown timer across all devices.

## Step 1: Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click **"Add project"** or **"Create a project"**
3. Enter project name: `axiom-2025-timer` (or any name you prefer)
4. Click **Continue**
5. Disable Google Analytics (optional, not needed for this project)
6. Click **Create project**
7. Wait for the project to be created, then click **Continue**

## Step 2: Set Up Realtime Database

1. In the Firebase Console, click on **"Realtime Database"** in the left sidebar
2. Click **"Create Database"**
3. Select a location (choose the closest to your users, e.g., `us-central1`)
4. Choose **"Start in test mode"** for now (we'll secure it later)
5. Click **"Enable"**

## Step 3: Get Your Firebase Configuration

1. In Firebase Console, click the **gear icon** (⚙️) next to "Project Overview"
2. Click **"Project settings"**
3. Scroll down to **"Your apps"** section
4. Click the **Web icon** (`</>`) to add a web app
5. Enter app nickname: `Axiom 2025 Web App`
6. **Do NOT** check "Also set up Firebase Hosting" (unless you want to use it)
7. Click **"Register app"**
8. Copy the `firebaseConfig` object that looks like this:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX",
  authDomain: "axiom-2025-timer.firebaseapp.com",
  databaseURL: "https://axiom-2025-timer-default-rtdb.firebaseio.com",
  projectId: "axiom-2025-timer",
  storageBucket: "axiom-2025-timer.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdef1234567890"
};
```

## Step 4: Update Your Project Configuration

1. Open `src/firebase.js` in your project
2. Replace the placeholder `firebaseConfig` object with your actual configuration from Step 3
3. Save the file

**Example:**
```javascript
// Before (placeholder):
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  // ...
};

// After (your actual config):
const firebaseConfig = {
  apiKey: "AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX",
  authDomain: "axiom-2025-timer.firebaseapp.com",
  databaseURL: "https://axiom-2025-timer-default-rtdb.firebaseio.com",
  projectId: "axiom-2025-timer",
  storageBucket: "axiom-2025-timer.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdef1234567890"
};
```

## Step 5: Set Up Database Security Rules (Important!)

By default, the database is in "test mode" which allows anyone to read/write. For production, you should secure it.

1. In Firebase Console, go to **Realtime Database**
2. Click on the **"Rules"** tab
3. Replace the rules with:

```json
{
  "rules": {
    "timer": {
      ".read": true,
      ".write": true
    }
  }
}
```

This allows anyone to read and write to the `timer` node. For a hackathon timer, this is acceptable.

**For more security** (optional), you can add validation:
```json
{
  "rules": {
    "timer": {
      ".read": true,
      ".write": "!data.exists() || (newData.child('startTime').isNumber() && newData.child('isRunning').isBoolean())",
      "startTime": {
        ".validate": "newData.isNumber()"
      },
      "isRunning": {
        ".validate": "newData.isBoolean()"
      }
    }
  }
}
```

4. Click **"Publish"**

## Step 6: Test Your Setup

1. Start your development server: `npm run dev`
2. Open the app in your browser: `http://localhost:5173/`
3. Click **"Let's Begin"** to start the timer
4. Open the same URL in a **different browser** or **incognito window**
5. You should see the timer already running and synchronized!

## Step 7: Verify in Firebase Console

1. Go to Firebase Console > Realtime Database > Data tab
2. You should see a `timer` node with:
   - `startTime`: timestamp when the timer started
   - `isRunning`: `true` or `false`

## Troubleshooting

### Error: "Firebase: Error (auth/invalid-api-key)"
- Check that you copied the correct `apiKey` from Firebase Console
- Make sure there are no extra spaces or quotes

### Error: "PERMISSION_DENIED"
- Check your database rules in Firebase Console
- Make sure `.read` and `.write` are set to `true` for the `timer` node

### Timer not syncing across devices
- Check browser console for errors
- Verify that `databaseURL` is correct in `firebase.js`
- Make sure you're using the same Firebase project

### Database URL not found
- Make sure you created a **Realtime Database** (not Firestore)
- Check that the `databaseURL` matches your database URL in Firebase Console

## How It Works

1. When ANY user clicks "Let's Begin", the app writes the start time to Firebase
2. All connected devices listen for changes to this start time
3. Each device calculates the remaining time based on the shared start time
4. The timer stays synchronized across all devices in real-time

## Next Steps

- Deploy your app to a hosting service (Vercel, Netlify, Firebase Hosting)
- Share the URL with your hackathon participants
- The first person to click "Let's Begin" starts the timer for everyone!

---

**Need help?** Check the [Firebase Documentation](https://firebase.google.com/docs/database/web/start)

