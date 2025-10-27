# 🧪 PWA Testing Guide

## ✅ Icons Created!

Placeholder SVG icons have been created. You can now test the PWA!

## 📋 Step-by-Step Testing Instructions

### Step 1: Build Production Version

**IMPORTANT:** PWA is disabled in development mode (`npm run dev`). You MUST build and run in production mode:

```bash
# Build the production version
npm run build

# Start the production server
npm start
```

### Step 2: Open in Browser

1. Open Chrome or Edge browser
2. Navigate to: `http://localhost:3000`
3. Wait for the page to fully load

### Step 3: Look for Install Button

The install button should appear in one of these places:

**Chrome/Edge:**
- 🔍 Look in the address bar (right side) for an install icon ⊕
- Or click the three dots menu → "Install Ketabkhane..."

**Firefox:**
- Check the address bar for home icon with plus sign

### Step 4: Verify PWA Installation

1. Click the install button
2. Click "Install" in the popup dialog
3. The app should open in a new window
4. Check your desktop/taskbar for the app icon

## 🔍 Debugging if Install Button Doesn't Appear

### Check Chrome DevTools

1. Press `F12` to open DevTools
2. Go to **"Application"** tab
3. Check these sections:

#### Manifest
- Click "Manifest" in the left sidebar
- ✅ Should show: کتابخانه
- ✅ Icons should be listed (10 icons)
- ❌ If errors appear, read the error message

#### Service Worker
- Click "Service Workers" in the left sidebar  
- ✅ Should show: Status "activated and running"
- ✅ Should show the service worker script
- ❌ If missing, check console for errors

#### Console Tab
- Check for any errors (red text)
- Look for messages about manifest or service worker

### Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| "Manifest: property 'icons' ignored" | Icons not found - check public/icons/ folder |
| Service worker not registering | Running in dev mode? Use `npm run build && npm start` |
| No install prompt | Already installed? Check chrome://apps |
| Manifest not found | Check public/manifest.json exists |

## 🧪 Test Offline Functionality

1. Open DevTools (F12)
2. Go to **"Network"** tab
3. Change "No throttling" to **"Offline"**
4. Refresh the page
5. ✅ Should show your offline page or cached content
6. ❌ If it doesn't work, check Service Worker is registered

## 📱 Test on Mobile Device

### Option 1: Local Network (Same WiFi)

1. Find your computer's IP address:
```bash
# Windows
ipconfig

# Look for IPv4 Address (e.g., 192.168.1.100)
```

2. On your phone, open browser and go to:
```
http://YOUR_IP:3000
```
(Replace YOUR_IP with actual IP like: http://192.168.1.100:3000)

3. Look for "Add to Home Screen" prompt

### Option 2: Deploy to Vercel/Netlify

Deploy your app to a hosting service for proper HTTPS testing.

## ✨ Lighthouse Audit

1. Open DevTools (F12)
2. Go to **"Lighthouse"** tab
3. Select **"Progressive Web App"** category
4. Click **"Analyze page load"**
5. **Target Score:** 90+ for PWA

### Key Metrics to Check:
- ✅ Installable
- ✅ Works offline
- ✅ Configured for custom splash screen
- ✅ Provides metadata for search results

## 🎯 Expected Results

When everything works correctly:

1. **Install Button** appears in browser
2. **Service Worker** shows as "activated"  
3. **Manifest** loads without errors
4. **Offline Mode** shows fallback page
5. **Lighthouse Score** is 90+

## 🐛 Still Not Working?

### Quick Checklist:
- [ ] Running in production mode? (`npm run build && npm start`)
- [ ] Icons exist in `public/icons/` folder?
- [ ] Using Chrome/Edge (best PWA support)?
- [ ] Checked DevTools → Application → Manifest?
- [ ] Checked Console for errors?
- [ ] Tried in Incognito mode?
- [ ] Cleared browser cache?

### Try These:

1. **Clear Everything:**
```bash
# Stop the server (Ctrl+C)
# Clear Next.js cache
rd /s /q .next
rd /s /q public\sw.js*
rd /s /q public\workbox*

# Rebuild
npm run build
npm start
```

2. **Check in Incognito Mode:**
   - Eliminates cache/extension issues
   - Fresh service worker registration

3. **Verify URLs:**
   - Manifest: http://localhost:3000/manifest.json
   - Icon: http://localhost:3000/icons/icon-192x192.svg
   - Both should load without 404

## 📊 Success Indicators

You'll know PWA is working when:

✅ Install button appears in browser  
✅ App opens in standalone window  
✅ App icon appears on desktop/taskbar  
✅ Works offline (airplane mode)  
✅ Lighthouse PWA score > 90  

## 🎉 Next Steps After Success

Once PWA is working:

1. Replace SVG icons with PNG files:
   - Use: https://realfavicongenerator.net/
   - Upload your logo (512x512 recommended)
   - Download all sizes to `public/icons/`

2. Test on real mobile device

3. Deploy to production (Vercel/Netlify)

4. Submit to app stores (optional):
   - PWABuilder can package for stores
   - https://www.pwabuilder.com/

---

**Need help? Check the error messages in:**
- Chrome DevTools → Console
- Chrome DevTools → Application → Manifest
- Chrome DevTools → Application → Service Workers

Good luck! 🚀


