import SimpleLightbox from 'simplelightbox';
import 'simplelightbox/dist/simple-lightbox.min.css';

let lightbox = new SimpleLightbox('.gallery a', {
  captions: true,
  captionsData: 'alt',
  captionDelay: 250,
});

const galleryContainer = document.querySelector('.gallery');
const loaderElement = document.querySelector('.loader');

export const createGallery = images => {
  const markup = images
    .map(
      image => `
    <li class="gallery-item">
      <a class="gallery-link" href="${image.largeImageURL}">
        <img
          class="gallery-image"
          src="${image.webformatURL}"
          alt="${image.tags}"
        />
      </a>
      <div class="image-info">
        <p class="info-item">
          <span>Likes</span>
          <span>${image.likes}</span>
        </p>
        <p class="info-item">
          <span>Views</span>
          <span>${image.views}</span>
        </p>
        <p class="info-item">
          <span>Comments</span>
          <span>${image.comments}</span>
        </p>
        <p class="info-item">
          <span>Downloads</span>
          <span>${image.downloads}</span>
        </p>
      </div>
    </li>
  `
    )
    .join('');

  galleryContainer.innerHTML += markup;
  lightbox.refresh();
};

export const clearGallery = () => {
  galleryContainer.innerHTML = '';
};

export const showLoader = () => {
  loaderElement.classList.add('loader-visible');
};

export const hideLoader = () => {
  loaderElement.classList.remove('loader-visible');
};
