import GLightbox from 'glightbox';
import 'glightbox/dist/css/glightbox.min.css';

const gallery = document.querySelector('.gallery');
const loader = document.querySelector('.loader');

const lightbox = GLightbox({ selector: '.gallery-link', loop: true });

function createCard({
  webformatURL,
  largeImageURL,
  tags,
  likes,
  views,
  comments,
  downloads,
}) {
  return `
    <li class="gallery-item">
      <a
        class="gallery-link"
        href="${largeImageURL}"
        data-type="image"
        data-description="${tags}"
      >
        <img class="gallery-image" src="${webformatURL}" alt="${tags}" />
      </a>
      <ul class="stats">
        <li><b>Likes</b><span>${likes}</span></li>
        <li><b>Views</b><span>${views}</span></li>
        <li><b>Comments</b><span>${comments}</span></li>
        <li><b>Downloads</b><span>${downloads}</span></li>
      </ul>
    </li>`;
}

export function createGallery(images) {
  const markup = images.map(createCard).join('');
  gallery.insertAdjacentHTML('beforeend', markup);
  lightbox.reload();
}

export function clearGallery() {
  gallery.innerHTML = '';
}

export function showLoader() {
  loader.classList.add('is-visible');
}

export function hideLoader() {
  loader.classList.remove('is-visible');
}
