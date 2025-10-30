# Quick Start Guide - Firebase Synchronized Timer

## 🎯 What Changed?

Your Axiom 2025 countdown timer now uses **Firebase Realtime Database** to synchronize across ALL devices!

### Before (Local Storage):
- ❌ Each device had its own independent timer
- ❌ Timer only persisted on the same browser

### After (Firebase):
- ✅ **ONE shared timer** across ALL devices
- ✅ When ANY user clicks "Let's Begin", the timer starts for EVERYONE
- ✅ Real-time synchronization - all users see the same countdown
- ✅ Works across different browsers, devices, and locations

---

## 🚀 Setup Steps (5 Minutes)

### Step 1: Create Firebase Project (2 min)

1. Go to https://console.firebase.google.com/
2. Click **"Add project"**
3. Name it: `axiom-2025-timer`
4. Disable Google Analytics (not needed)
5. Click **"Create project"**

### Step 2: Enable Realtime Database (1 min)

1. In Firebase Console, click **"Realtime Database"** (left sidebar)
2. Click **"Create Database"**
3. Choose location: `us-central1` (or closest to you)
4. Select **"Start in test mode"**
5. Click **"Enable"**

### Step 3: Get Configuration (1 min)

1. Click the **gear icon** (⚙️) → **"Project settings"**
2. Scroll to **"Your apps"**
3. Click the **Web icon** (`</>`)
4. Name it: `Axiom 2025 Web App`
5. Click **"Register app"**
6. **COPY** the `firebaseConfig` object

### Step 4: Update Your Code (1 min)

1. Open `src/firebase.js`
2. Replace the placeholder config with YOUR config:

```javascript
// Replace this:
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  // ...
};

// With YOUR actual config from Firebase Console:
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

3. Save the file

### Step 5: Test It! (30 sec)

1. The dev server should already be running at `http://localhost:5173/`
2. Open the app in your browser
3. Click **"Let's Begin"**
4. Open the SAME URL in a **different browser** or **incognito window**
5. 🎉 You should see the timer already running and synchronized!

---

## 🧪 How to Test Synchronization

### Test 1: Multiple Browser Tabs
1. Open `http://localhost:5173/` in Chrome
2. Open `http://localhost:5173/` in a new Chrome tab
3. Click "Let's Begin" in ONE tab
4. ✅ Both tabs should show the timer counting down

### Test 2: Different Browsers
1. Open in Chrome
2. Open in Firefox (or Edge)
3. Click "Let's Begin" in Chrome
4. ✅ Firefox should immediately show the timer running

### Test 3: Mobile Device (Same Network)
1. Find your computer's IP address
2. On your phone, open `http://YOUR_IP:5173/`
3. Click "Let's Begin" on desktop
4. ✅ Phone should show the timer running

---

## 📊 Verify in Firebase Console

1. Go to Firebase Console → Realtime Database → Data tab
2. After starting the timer, you should see:

```json
{
  "timer": {
    "startTime": 1704067200000,
    "isRunning": true
  }
}
```

This is the shared data that all devices read from!

---

## 🔒 Security Rules (Optional but Recommended)

By default, the database is in "test mode" (anyone can read/write). For production:

1. Go to Firebase Console → Realtime Database → Rules
2. Replace with:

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

3. Click **"Publish"**

---

## 🐛 Troubleshooting

### Error: "Firebase: Error (auth/invalid-api-key)"
**Fix**: Check that you copied the ENTIRE `apiKey` from Firebase Console

### Error: "PERMISSION_DENIED"
**Fix**: Make sure database rules allow read/write (see Security Rules above)

### Timer not syncing
**Fix**: 
1. Check browser console for errors (F12)
2. Verify `databaseURL` in `src/firebase.js` matches Firebase Console
3. Make sure you created **Realtime Database** (not Firestore)

### "Cannot find module 'firebase/app'"
**Fix**: Run `npm install` again to ensure Firebase is installed

---

## 🎉 You're Done!

Your timer is now synchronized across all devices! When you deploy this to production (Vercel, Netlify, etc.), the same Firebase configuration will work for all users worldwide.

### What Happens When You Deploy:

1. User A visits your website and clicks "Let's Begin"
2. Timer starts and writes to Firebase
3. User B visits from a different country
4. User B immediately sees the timer counting down
5. All users see the SAME countdown in real-time!

---

## 📚 Need More Help?

- Full setup guide: [FIREBASE_SETUP.md](./FIREBASE_SETUP.md)
- Firebase docs: https://firebase.google.com/docs/database/web/start
- Deployment guide: [DEPLOYMENT.md](./DEPLOYMENT.md)

---

**Happy Hacking! 🚀**

