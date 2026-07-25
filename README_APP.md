# Image Search Application - GoIT JS HW-11

A modern image search application built with vanilla JavaScript, Vite, and the Pixabay API.

## Features

- 🔍 Search for images by keyword
- 📸 Gallery with image cards displaying likes, views, comments, and downloads
- 🖼️ Modal lightbox for viewing full-size images using SimpleLightbox
- ⚡ Loading indicator while fetching images
- 🎨 Responsive design with modern UI
- 📢 Toast notifications for user feedback

## Project Setup

### Prerequisites

- Node.js and npm installed
- Pixabay API key (register at https://pixabay.com/api/docs/)

### Installation

1. Clone or open this repository
2. Install dependencies:

```bash
npm install
```

### Configuration

1. Register on [Pixabay](https://pixabay.com/api/docs/) to get your API key
2. Update the `API_KEY` in `src/js/pixabay-api.js` with your Pixabay API key:

```javascript
const API_KEY = 'your-pixabay-api-key-here';
```

### Running the Project

Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173/`

### Building for Production

Build the project for deployment:

```bash
npm run build
```

### Previewing the Build

Preview the production build locally:

```bash
npm run preview
```

## Project Structure

```
src/
├── css/                    # Styles
│   ├── form.css           # Search form styles
│   ├── gallery.css        # Gallery layout
│   ├── loader.css         # Loading indicator
│   └── styles.css         # Main styles (imports all CSS)
├── js/
│   ├── pixabay-api.js     # Pixabay API requests
│   └── render-functions.js # UI rendering functions
├── main.js                # Application logic
├── index.html             # Main page
└── partials/              # HTML partials
```

## Technologies Used

- **Vite** - Build tool and development server
- **Axios** - HTTP client for API requests
- **SimpleLightbox** - Image lightbox gallery
- **iziToast** - Notification library
- **Prettier** - Code formatter

## Dependencies

- `axios` - HTTP requests
- `simplelightbox` - Lightbox gallery
- `izitoast` - Toast notifications
- `css-loader` - CSS loader utility
- `prettier` - Code formatting

## How It Works

1. User enters a search query in the form
2. Application clears previous results and shows a loading indicator
3. Axios makes a request to the Pixabay API with the search query
4. If images are found, they are displayed in a responsive gallery grid
5. SimpleLightbox allows viewing full-size images in a modal
6. iziToast shows success or error messages

## API Parameters

The application sends requests to Pixabay API with these parameters:

- `key` - Your Pixabay API key
- `q` - Search query
- `image_type` - Set to 'photo' (photos only)
- `orientation` - Set to 'horizontal'
- `safesearch` - Set to 'true' (safe search enabled)

## Error Handling

- Empty search field validation
- API error handling with user notifications
- Network error handling with fallback messages
- Console logging for debugging

## Code Quality

All code is formatted with Prettier for consistent styling and readability.

## Deployment to GitHub Pages

1. Build the project: `npm run build`
2. Push the code to GitHub
3. In repository settings, enable GitHub Pages for the `main` branch
4. Deploy the `dist` folder to GitHub Pages

## Notes

- Ensure your Pixabay API key is valid and not expired
- The application requires internet connection for API calls
- SimpleLightbox requires the `.gallery` class and `<a>` tags with `href` attributes
- iziToast notifications are configured to appear at the top-right corner

## Author

Created for GoIT JavaScript course homework assignment 11.
