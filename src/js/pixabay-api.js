import axios from 'axios';

// Replace with your own Pixabay API key from https://pixabay.com/api/docs/
const API_KEY = '46924050-e0f95b84fcf9a3a65c52b1f13';
const BASE_URL = 'https://pixabay.com/api/';

export const getImagesByQuery = async query => {
  try {
    const response = await axios.get(BASE_URL, {
      params: {
        key: API_KEY,
        q: query,
        image_type: 'photo',
        orientation: 'horizontal',
        safesearch: true,
      },
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching images:', error);
    throw error;
  }
};
