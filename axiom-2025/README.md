# Axiom 2025 - 24-Hour Hackathon Countdown Timer

A minimal, accessible, and responsive single-page website featuring a precise 24-hour countdown timer for the Axiom 2025 hackathon. Built with React, Vite, and Tailwind CSS.

![Axiom 2025](https://img.shields.io/badge/Axiom-2025-blue?style=for-the-badge)
![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38B2AC?style=for-the-badge&logo=tailwind-css)
![WCAG 2.1 AA](https://img.shields.io/badge/WCAG-2.1%20AA-green?style=for-the-badge)

## ✨ Features

- **Precise 24-Hour Countdown**: Uses system time difference to avoid drift, not naive setInterval
- **Real-Time Synchronization**: Timer syncs across ALL devices using Firebase Realtime Database
- **Shared Timer**: When ANY user starts the timer, it starts for EVERYONE
- **Fully Accessible**: WCAG 2.1 AA compliant with ARIA labels, keyboard navigation, and screen reader support
- **Responsive Design**: Mobile-first layout that works on all screen sizes (320px+)
- **Matrix/Hacker Theme**: Black background with green text and glowing effects
- **Modern Typography**: Orbitron and Rajdhani fonts for a tech-forward look
- **Edge Case Handling**: Gracefully handles expired timers, clock changes, and negative time
- **Single Start Prevention**: Cannot start multiple timers simultaneously
- **Smooth Animations**: CSS transitions for professional feel

## 🚀 Quick Start

### Prerequisites

- Node.js 20.15.1 or higher
- npm 10.7.0 or higher

### Installation

```bash
# Clone or navigate to the project directory
cd axiom-2025

# Install dependencies
npm install

# Configure Firebase (REQUIRED)
# See FIREBASE_SETUP.md for detailed instructions
# 1. Create a Firebase project
# 2. Enable Realtime Database
# 3. Copy your config to src/firebase.js

# Start development server
npm run dev
```

The application will be available at `http://localhost:5173`

**⚠️ IMPORTANT**: You MUST configure Firebase before the timer will work. See [FIREBASE_SETUP.md](./FIREBASE_SETUP.md) for step-by-step instructions.

## 📦 Build for Production

```bash
# Create optimized production build
npm run build

# Preview production build locally
npm run preview
```

The build output will be in the `dist/` directory.

## 🌐 Deployment

### Deploy to Vercel (Recommended)

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Deploy:
```bash
vercel
```

3. Follow the prompts to complete deployment.

**Or use Vercel's GitHub integration:**
1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Vercel will auto-detect Vite and deploy

### Deploy to Netlify

1. Install Netlify CLI:
```bash
npm install -g netlify-cli
```

2. Build and deploy:
```bash
npm run build
netlify deploy --prod --dir=dist
```

**Or use Netlify's drag-and-drop:**
1. Run `npm run build`
2. Go to [netlify.com/drop](https://app.netlify.com/drop)
3. Drag the `dist` folder

### Deploy to GitHub Pages

1. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

2. Add to `package.json`:
```json
{
  "scripts": {
    "deploy": "npm run build && gh-pages -d dist"
  }
}
```

3. Update `vite.config.js` to set the base path:
```js
export default defineConfig({
  base: '/axiom-2025/',
  plugins: [react()],
})
```

4. Deploy:
```bash
npm run deploy
```

## 🎯 How It Works

### Timer Logic

The countdown timer uses **system time difference** rather than accumulating setInterval calls to ensure accuracy:

```javascript
// Calculate remaining time based on system clock
const now = Date.now();
const elapsed = now - startTime;
const remaining = Math.max(0, TOTAL_DURATION - elapsed);
```

This approach:
- ✅ Remains accurate even if the tab is inactive
- ✅ Handles system clock changes gracefully
- ✅ Prevents drift from setInterval delays

### State Persistence

The start timestamp is saved to localStorage:

```javascript
localStorage.setItem('axiom2025StartTime', Date.now().toString());
```

On page load, the app checks for an existing timestamp and:
- Continues the countdown if < 24 hours have elapsed
- Shows the end state if ≥ 24 hours have elapsed
- Shows the start button if no timestamp exists

### Edge Cases Handled

1. **Expired Timer**: If > 24 hours have passed, shows end state
2. **Clock Changes**: Uses `Math.max(0, ...)` to prevent negative time
3. **Multiple Starts**: Button is hidden while timer runs
4. **Page Reload**: Timer continues from correct position

## ♿ Accessibility Features

This application follows WCAG 2.1 AA guidelines:

- **Screen Reader Support**: Timer updates announced via `aria-live="polite"`
- **Keyboard Navigation**: All interactive elements accessible via Tab/Enter/Space
- **Focus Indicators**: High-contrast focus rings on all interactive elements
- **Semantic HTML**: Proper use of `<header>`, `<main>`, `<footer>`, and ARIA roles
- **Color Contrast**: All text meets minimum 4.5:1 contrast ratio
- **Responsive Text**: Scales appropriately on all devices

### Testing with Screen Readers

- **Windows**: NVDA (free) or JAWS
- **macOS**: VoiceOver (built-in, press Cmd+F5)
- **Linux**: Orca

## 🧪 Testing

Manual test scenarios are documented in `src/components/Timer.test.js`.

### Key Test Scenarios

1. **Button Visibility**: Button hides when timer starts, reappears when timer ends
2. **Countdown Accuracy**: Timer decreases by 1 second per second
3. **Persistence**: Timer continues after page reload
4. **Multiple Start Prevention**: Cannot start multiple timers
5. **Expired Timer**: Handles timestamps > 24 hours old
6. **Keyboard Access**: All functionality works via keyboard
7. **Mobile Responsive**: Works on screens 320px and up

### Running Manual Tests

See `src/components/Timer.test.js` for detailed test procedures.

### Setting Up Automated Tests (Optional)

```bash
# Install testing dependencies
npm install --save-dev @testing-library/react @testing-library/jest-dom vitest

# Run tests
npm test
```

## 📁 Project Structure

```
axiom-2025/
├── src/
│   ├── components/
│   │   ├── Timer.jsx           # Countdown timer component
│   │   ├── StartButton.jsx     # Start button component
│   │   └── Timer.test.js       # Test scenarios
│   ├── App.jsx                 # Main application component
│   ├── main.jsx                # React entry point
│   └── index.css               # Tailwind CSS imports
├── public/                     # Static assets
├── index.html                  # HTML template
├── tailwind.config.js          # Tailwind configuration
├── postcss.config.js           # PostCSS configuration
├── vite.config.js              # Vite configuration
└── package.json                # Dependencies and scripts
```

## 🎨 Customization

### Change Timer Duration

Edit `TOTAL_DURATION` in `src/components/Timer.jsx` and `src/App.jsx`:

```javascript
const TOTAL_DURATION = 24 * 60 * 60 * 1000; // Change to desired milliseconds
```

### Add Completion Sound (Optional)

1. Add an audio file to `public/` (e.g., `notification.mp3`)
2. Uncomment the audio code in `src/App.jsx`:

```javascript
const audio = new Audio('/notification.mp3');
audio.play().catch(err => console.log('Audio play failed:', err));
```

### Customize Colors

Edit `tailwind.config.js` or modify the gradient classes in components.

## 🛠️ Tech Stack

- **React 18**: UI library
- **Vite 7**: Build tool and dev server
- **Tailwind CSS 3**: Utility-first CSS framework
- **PostCSS**: CSS processing
- **Autoprefixer**: Automatic vendor prefixes

## 🌟 Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## 📝 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 📧 Support

For questions or issues, please open an issue on the repository.

---

**Built with ❤️ for Axiom 2025**
