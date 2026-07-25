# 🚀 Quick Start - IMMEDIATE ACTION REQUIRED

## ❌ CRITICAL: Add Your Pixabay API Key

Your project is fully set up, but you MUST add your own Pixabay API key before the app will work.

### Step 1: Get Your API Key (2 minutes)
1. Visit https://pixabay.com/api/
2. Click "Sign In" or "Sign Up" (if new user)
3. Go to your account/dashboard
4. Find your API Key
5. Copy it

### Step 2: Add Key to Project (1 minute)
Edit this file: `src/js/pixabay-api.js`

Find this line:
```javascript
const API_KEY = '46924050-e0f95b84fcf9a3a65c52b1f13';
```

Replace with your key:
```javascript
const API_KEY = 'your_actual_pixabay_api_key_here';
```

### Step 3: Test (2 minutes)
```bash
# The dev server should already be running
# If not, run: npm run dev

# Open browser to: http://localhost:5173/
# Search for "cats" or any image
# You should see images load
```

## ✅ Already Completed

- ✓ All dependencies installed
- ✓ Vite build system configured
- ✓ Search form UI created
- ✓ Gallery layout designed
- ✓ SimpleLightbox modal setup
- ✓ iziToast notifications ready
- ✓ Loading spinner configured
- ✓ Error handling implemented
- ✓ Production build created
- ✓ Code formatted with Prettier

## 📋 Complete Checklist Before Submission

- [ ] Added Pixabay API key to `src/js/pixabay-api.js`
- [ ] Tested search locally (`npm run dev`)
- [ ] Searched for images successfully
- [ ] Clicked on image to open lightbox modal
- [ ] Verified notifications appear
- [ ] Checked browser console - no critical errors
- [ ] Built project (`npm run build`)
- [ ] Created GitHub repository `goit-js-hw-11`
- [ ] Pushed code to GitHub
- [ ] Enabled GitHub Pages in Settings
- [ ] Verified live site is working

## 🔗 Submission Links Format

When submitting, you need TWO links:

1. **Source Code**: `https://github.com/YOUR_USERNAME/goit-js-hw-11`
2. **Live Site**: `https://YOUR_USERNAME.github.io/goit-js-hw-11/`

## 💾 Save Your API Key Securely

Never commit your API key to GitHub! For production:
1. Create `.env` file in project root
2. Add: `VITE_PIXABAY_API_KEY=your_key_here`
3. Add `.env` to `.gitignore`
4. Update `pixabay-api.js` to use: `const API_KEY = import.meta.env.VITE_PIXABAY_API_KEY;`

## ❓ Troubleshooting

### Images not showing?
- Check API key is correct
- Check browser console for errors (F12)
- Ensure search term is not empty
- API key might be expired/inactive

### Styles look wrong?
- Clear browser cache (Ctrl+Shift+Delete)
- Restart dev server (Ctrl+C and `npm run dev`)
- Check CSS files are loaded (F12 → Network tab)

### Production build issues?
- Run: `npm run build`
- Check output in `dist/` folder
- Run: `npm run preview` to test build locally

## 📞 Common Issues

| Issue | Solution |
|-------|----------|
| "API key invalid" error | Verify you copied the key correctly from Pixabay |
| Images won't load | Check API key is active (not expired) |
| Styles not showing | Clear cache, restart dev server |
| Console errors | Check browser console (F12) for details |
| Build fails | Run `npm install` and try again |

## 🎯 Next Step: Get Your API Key Now!

Visit: https://pixabay.com/api/docs/

Then update: `src/js/pixabay-api.js` with your key

That's it! Your app will then start working. ✨
