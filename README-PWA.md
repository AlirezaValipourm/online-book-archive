# PWA Setup Guide for Ketabkhane

## Installation Steps

### 1. Install next-pwa package

```bash
npm install next-pwa
# or
yarn add next-pwa
# or
pnpm add next-pwa
```

### 2. Generate PWA Icons

You need to create icons for the PWA. Create a `public/icons` directory and add the following icon sizes:

- icon-16x16.png
- icon-32x32.png
- icon-72x72.png
- icon-96x96.png
- icon-128x128.png
- icon-144x144.png
- icon-152x152.png
- icon-192x192.png
- icon-384x384.png
- icon-512x512.png

#### Quick way to generate icons:

You can use an online tool like:
- https://realfavicongenerator.net/
- https://www.pwabuilder.com/imageGenerator
- https://favicon.io/favicon-converter/

Or use a command-line tool:

```bash
# Install sharp-cli
npm install -g sharp-cli

# Generate icons from a source image (e.g., logo.png)
sharp -i logo.png -o public/icons/icon-72x72.png resize 72 72
sharp -i logo.png -o public/icons/icon-96x96.png resize 96 96
sharp -i logo.png -o public/icons/icon-128x128.png resize 128 128
sharp -i logo.png -o public/icons/icon-144x144.png resize 144 144
sharp -i logo.png -o public/icons/icon-152x152.png resize 152 152
sharp -i logo.png -o public/icons/icon-192x192.png resize 192 192
sharp -i logo.png -o public/icons/icon-384x384.png resize 384 384
sharp -i logo.png -o public/icons/icon-512x512.png resize 512 512
```

### 3. Create Favicon

Create `public/favicon.ico` for browser tab icon.

### 4. Optional: Add Screenshots

Create `public/screenshots` directory and add:
- desktop-1.png (1280x720)
- mobile-1.png (750x1334)

These screenshots will be shown when users install the PWA.

## Configuration Files Created

✅ `public/manifest.json` - PWA manifest file with app details
✅ `next.config.mjs` - Updated with PWA configuration
✅ `app/layout.tsx` - Updated with PWA meta tags
✅ `public/offline.html` - Offline fallback page
✅ `.gitignore` - Updated to ignore generated service worker files
✅ This README file

## Features Configured

1. **Offline Support** - App works offline with cached content
2. **Install to Home Screen** - Users can install the app on their devices
3. **RTL Support** - Proper right-to-left layout for Persian
4. **App Shortcuts** - Quick access to Books and Podcasts
5. **Caching Strategy** - Optimized caching for different asset types:
   - Fonts: CacheFirst (365 days)
   - Images: StaleWhileRevalidate (24 hours)
   - API calls: NetworkFirst with 10s timeout
   - Audio: CacheFirst for podcast content
   - Static assets: Various strategies based on type

## Testing PWA

### Development Mode
PWA is disabled in development mode. To test:

1. Build the production version:
```bash
npm run build
npm start
```

2. Open Chrome DevTools
3. Go to "Application" tab
4. Check "Service Workers" and "Manifest"

### Lighthouse Audit
Run a Lighthouse audit to check PWA compliance:
1. Open Chrome DevTools
2. Go to "Lighthouse" tab
3. Select "Progressive Web App" category
4. Click "Generate report"

## Deployment Checklist

- [ ] Install next-pwa package
- [ ] Generate all required icon sizes
- [ ] Create favicon.ico
- [ ] Test offline functionality
- [ ] Run Lighthouse audit (aim for 90+ PWA score)
- [ ] Test on mobile devices
- [ ] Test "Add to Home Screen" functionality
- [ ] Verify service worker registration
- [ ] Check manifest.json is accessible
- [ ] Test app in airplane mode

## Browser Support

- ✅ Chrome/Edge (Full support)
- ✅ Firefox (Full support)
- ⚠️ Safari (Limited PWA features)
- ✅ Samsung Internet (Full support)
- ✅ Opera (Full support)

## Troubleshooting

### Service Worker not registering
- Clear browser cache
- Check browser console for errors
- Verify next-pwa is installed
- Make sure you're in production mode

### Icons not showing
- Verify icon files exist in public/icons/
- Check manifest.json paths are correct
- Clear browser cache and reload

### Offline page not working
- Check public/offline.html exists
- Verify service worker is registered
- Test in incognito mode

## Additional Resources

- [Next.js PWA Documentation](https://github.com/shadowwalker/next-pwa)
- [Web.dev PWA Guide](https://web.dev/progressive-web-apps/)
- [MDN PWA Documentation](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps)

## Next Steps

1. Install the dependencies
2. Generate the icons
3. Build and test the app
4. Deploy to production

Happy coding! 🚀


