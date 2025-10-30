# Deployment Guide - Netlify

## 🚀 Quick Deploy to Netlify

### Method 1: Netlify CLI (Recommended)

1. **Install Netlify CLI**:
```bash
npm install -g netlify-cli
```

2. **Build the project**:
```bash
npm run build
```

3. **Deploy**:
```bash
netlify deploy --prod
```

4. Follow the prompts:
   - Choose "Create & configure a new site"
   - Select your team
   - Enter site name (e.g., `axiom-2025-timer`)
   - Publish directory: `dist`

### Method 2: Netlify Dashboard (Drag & Drop)

1. **Build the project locally**:
```bash
npm run build
```

2. **Go to Netlify**:
   - Visit https://app.netlify.com/
   - Click "Add new site" → "Deploy manually"
   - Drag and drop the `dist` folder

3. **Done!** Your site is live.

---

## 🐛 Troubleshooting White Screen on Netlify

If you see a white screen after deployment, follow these steps:

### Step 1: Check Browser Console

1. Open your deployed site
2. Press **F12** to open Developer Tools
3. Click the **Console** tab
4. Look for errors (usually red text)

### Step 2: Common Issues & Fixes

#### Issue 1: Firebase PERMISSION_DENIED Error

**Error**: `PERMISSION_DENIED: Permission denied` in console

**Fix**:
1. Go to Firebase Console: https://console.firebase.google.com/
2. Select your project: `axiom-2025-timer`
3. Click **"Realtime Database"** in left sidebar
4. Click the **"Rules"** tab
5. Replace with:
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
6. Click **"Publish"**
7. Refresh your Netlify site

#### Issue 2: Missing Images (Logos)

**Error**: Broken image icons in top corners

**Fix**: Make sure these files exist:
- `axiom-2025/public/images/sjbit-logo.png`
- `axiom-2025/public/images/cse-logo.png`

Then rebuild and redeploy:
```bash
npm run build
netlify deploy --prod
```

#### Issue 3: Build Path Issue

**Error**: 404 on page refresh

**Fix**: Already handled by `netlify.toml` file.

### Step 3: Test Production Build Locally

Before deploying, test locally:

```bash
# Build
npm run build

# Preview
npm run preview
```

Open `http://localhost:4173/` - if it works here, it should work on Netlify.

---

## ✅ Deployment Checklist

Before deploying, verify:

- [ ] Firebase Realtime Database rules are set to allow read/write
- [ ] Logos exist in `public/images/` folder
- [ ] `npm run build` completes successfully
- [ ] `npm run preview` shows the site correctly
- [ ] `netlify.toml` exists in project root

---

## 🔍 Quick Debug

Run this in your browser console on the deployed site:

```javascript
// Test Firebase connection
fetch('https://axiom-2025-timer-default-rtdb.firebaseio.com/timer.json')
  .then(r => r.json())
  .then(data => console.log('✅ Firebase connected:', data))
  .catch(err => console.error('❌ Firebase error:', err));
```

If you see `❌ Firebase error: PERMISSION_DENIED`, fix the database rules (see above).

---

# Deployment Guide (Original) - Axiom 2025

Quick deployment instructions for various platforms.

## 🚀 Vercel (Recommended - Easiest)

### Method 1: Vercel CLI

```bash
# Install Vercel CLI globally
npm install -g vercel

# Deploy (run from project root)
cd axiom-2025
vercel

# Follow the prompts:
# - Set up and deploy? Yes
# - Which scope? (select your account)
# - Link to existing project? No
# - Project name? axiom-2025
# - Directory? ./
# - Override settings? No

# Your app will be live at: https://axiom-2025-xxxxx.vercel.app
```

### Method 2: GitHub Integration (Zero Config)

1. Push your code to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit - Axiom 2025"
   git remote add origin https://github.com/yourusername/axiom-2025.git
   git push -u origin main
   ```

2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Vercel auto-detects Vite - click "Deploy"
6. Done! Your app is live in ~30 seconds

**Vercel automatically:**
- Detects Vite configuration
- Runs `npm run build`
- Deploys the `dist` folder
- Provides HTTPS and CDN
- Auto-deploys on git push

---

## 🌐 Netlify

### Method 1: Netlify CLI

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Build the project
npm run build

# Deploy
netlify deploy --prod --dir=dist

# Follow prompts to create new site
# Your app will be live at: https://random-name-xxxxx.netlify.app
```

### Method 2: Drag & Drop

```bash
# Build the project
npm run build

# Go to https://app.netlify.com/drop
# Drag the 'dist' folder onto the page
# Done! Instant deployment
```

### Method 3: GitHub Integration

1. Push code to GitHub (see Vercel instructions above)
2. Go to [netlify.com](https://netlify.com)
3. Click "Add new site" → "Import an existing project"
4. Connect to GitHub and select your repository
5. Build settings (auto-detected):
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Click "Deploy site"

---

## 📄 GitHub Pages

```bash
# Install gh-pages
npm install --save-dev gh-pages

# Add deploy script to package.json
# (Add this to the "scripts" section)
"deploy": "npm run build && gh-pages -d dist"

# Update vite.config.js to set base path
# Add this to the config:
base: '/axiom-2025/',

# Deploy
npm run deploy

# Your app will be live at:
# https://yourusername.github.io/axiom-2025/
```

**Note**: You may need to enable GitHub Pages in your repository settings:
- Go to Settings → Pages
- Source: Deploy from a branch
- Branch: gh-pages / root

---

## ☁️ AWS S3 + CloudFront

```bash
# Build the project
npm run build

# Install AWS CLI (if not already installed)
# https://aws.amazon.com/cli/

# Create S3 bucket
aws s3 mb s3://axiom-2025

# Enable static website hosting
aws s3 website s3://axiom-2025 --index-document index.html

# Upload files
aws s3 sync dist/ s3://axiom-2025 --acl public-read

# Your app is live at:
# http://axiom-2025.s3-website-us-east-1.amazonaws.com
```

For HTTPS and CDN, set up CloudFront:
1. Go to CloudFront console
2. Create distribution
3. Origin: Your S3 bucket
4. Default root object: index.html

---

## 🔷 Azure Static Web Apps

```bash
# Install Azure CLI
# https://docs.microsoft.com/en-us/cli/azure/install-azure-cli

# Login
az login

# Create resource group
az group create --name axiom-2025-rg --location eastus

# Create static web app
az staticwebapp create \
  --name axiom-2025 \
  --resource-group axiom-2025-rg \
  --source https://github.com/yourusername/axiom-2025 \
  --location eastus \
  --branch main \
  --app-location "/" \
  --output-location "dist"
```

---

## 🐳 Docker (Self-Hosted)

Create `Dockerfile`:

```dockerfile
FROM node:20-alpine as build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

Build and run:

```bash
# Build image
docker build -t axiom-2025 .

# Run container
docker run -d -p 80:80 axiom-2025

# Your app is live at http://localhost
```

---

## 🔧 Custom Server (Node.js)

If you want to serve the built files with a custom Node.js server:

```bash
# Build the project
npm run build

# Install serve
npm install -g serve

# Serve the dist folder
serve -s dist -p 3000

# Your app is live at http://localhost:3000
```

---

## ✅ Post-Deployment Checklist

After deploying, verify:

- [ ] Page loads correctly
- [ ] Timer displays 24:00:00
- [ ] "Let's begin" button works
- [ ] Timer counts down
- [ ] localStorage persists across reloads
- [ ] Responsive on mobile
- [ ] HTTPS enabled (for production)
- [ ] Custom domain configured (optional)

---

## 🌍 Custom Domain Setup

### Vercel
1. Go to Project Settings → Domains
2. Add your domain
3. Update DNS records as instructed

### Netlify
1. Go to Site Settings → Domain Management
2. Add custom domain
3. Update DNS records

### GitHub Pages
1. Add `CNAME` file to `public/` folder with your domain
2. Update DNS to point to GitHub Pages IPs

---

## 🔒 Environment Variables (If Needed)

If you add features that require environment variables:

### Vercel
```bash
vercel env add VITE_API_KEY
```

### Netlify
```bash
netlify env:set VITE_API_KEY "your-value"
```

Or add in the web UI: Site Settings → Environment Variables

---

## 📊 Analytics (Optional)

To add analytics after deployment:

### Google Analytics
1. Get tracking ID from analytics.google.com
2. Add to `index.html` before `</head>`

### Vercel Analytics
```bash
npm install @vercel/analytics
```

Add to `main.jsx`:
```javascript
import { Analytics } from '@vercel/analytics/react';

// In your root component
<Analytics />
```

---

## 🐛 Troubleshooting

### Build fails
- Check Node.js version (20.15.1+)
- Clear node_modules: `rm -rf node_modules && npm install`
- Clear cache: `npm cache clean --force`

### Blank page after deployment
- Check browser console for errors
- Verify `base` path in `vite.config.js` matches deployment path
- Check that `dist` folder was deployed

### Timer not working
- Check browser console for JavaScript errors
- Verify localStorage is enabled in browser
- Check HTTPS (some features require secure context)

---

## 📞 Support

For deployment issues:
- Vercel: https://vercel.com/support
- Netlify: https://answers.netlify.com
- GitHub Pages: https://docs.github.com/pages

---

**Happy Deploying! 🚀**

