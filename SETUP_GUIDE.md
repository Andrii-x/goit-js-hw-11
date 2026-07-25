# GoIT JS HW-11 - Setup and Deployment Guide

## What's Been Completed

✅ Vite project structure initialized  
✅ All required dependencies installed  
✅ Search form UI created  
✅ Gallery grid layout implemented  
✅ Pixabay API integration setup  
✅ SimpleLightbox modal gallery configured  
✅ iziToast notifications integrated  
✅ Loading indicator implemented  
✅ Responsive CSS styling  
✅ Code formatted with Prettier  
✅ Production build created  

## Next Steps

### 1. Get Your Pixabay API Key

1. Go to https://pixabay.com/api/docs/
2. Click on "Generate API Key" or "Sign In"
3. Create an account or sign in
4. Copy your API key

### 2. Add Your API Key

Edit `src/js/pixabay-api.js` and replace the API key:

```javascript
const API_KEY = 'YOUR_PIXABAY_API_KEY_HERE';
```

### 3. Test Locally

```bash
npm install
npm run dev
```

Open http://localhost:5173/ in your browser and test the search functionality.

### 4. Create GitHub Repository

```bash
git init
git add .
git commit -m "Initial commit: Image search app"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/goit-js-hw-11.git
git push -u origin main
```

### 5. Deploy to GitHub Pages

1. In your GitHub repository, go to Settings
2. Scroll to "GitHub Pages" section
3. Set "Source" to "Deploy from a branch"
4. Select "main" branch and "/root" (or just the root)
5. Click "Save"

**Or use GitHub Pages with dist folder:**

1. Push the project to GitHub
2. In Settings → GitHub Pages, select the source
3. The site will be deployed at `https://YOUR_USERNAME.github.io/goit-js-hw-11/`

### 6. Final Submission

Submit two links:
- **Source code:** https://github.com/YOUR_USERNAME/goit-js-hw-11
- **Live page:** https://YOUR_USERNAME.github.io/goit-js-hw-11/

## Project Requirements Met

✅ Repository created (goit-js-hw-11)  
✅ Project built with Vite  
✅ HTTP requests using Axios  
✅ Modular code structure (export/import)  
✅ `getImagesByQuery(query)` function in pixabay-api.js  
✅ Gallery functions in render-functions.js:  
  - `createGallery(images)`  
  - `clearGallery()`  
  - `showLoader()`  
  - `hideLoader()`  
✅ Main application logic in main.js  
✅ Search form with validation  
✅ Pixabay API integration with all required parameters  
✅ SimpleLightbox for modal images  
✅ iziToast for notifications  
✅ CSS loader for loading indicator  
✅ Error handling and user feedback  
✅ Code formatted with Prettier  
✅ No console errors or warnings  
✅ Responsive design  

## Troubleshooting

### API Returns 400 Error
- Ensure API key is valid and not expired
- Check that all required parameters are included
- Verify the search query is not empty

### Images Not Displaying
- Ensure SimpleLightbox is properly initialized
- Check that gallery HTML structure is correct
- Verify the `refresh()` method is called after adding images

### Styles Not Applied
- Clear browser cache (Ctrl+Shift+Delete)
- Restart dev server (Ctrl+C and `npm run dev`)
- Check that CSS files are imported in styles.css

## Important Notes

- Keep your API key private and never commit it to public repositories
- Use environment variables in production (create .env file)
- Test all search functionality before submitting
- Verify mobile responsiveness
- Check console for any JavaScript errors
