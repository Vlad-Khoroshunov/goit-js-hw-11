import iziToast from 'izitoast';
import 'izitoast/dist/css/iziToast.min.css';

import { getImagesByQuery } from './js/pixabay-api.js';
import {
  clearGallery,
  createGallery,
  hideLoader,
  showLoader,
} from './js/render-functions.js';

const form = document.querySelector('.form');
const submitButton = form.querySelector('button');

form.addEventListener('submit', handleSubmit);

function handleSubmit(event) {
  event.preventDefault();

  const query = form.elements['search-text'].value.trim();

  if (query === '') {
    showError('Please enter a search query!');
    return;
  }

  clearGallery();
  showLoader();
  submitButton.disabled = true;

  getImagesByQuery(query)
    .then(({ hits }) => {
      if (hits.length === 0) {
        showError(
          'Sorry, there are no images matching your search query. Please try again!'
        );
        return;
      }
      createGallery(hits);
    })
    .catch(() => showError('Something went wrong. Please try again later!'))
    .finally(() => {
      hideLoader();
      submitButton.disabled = false;
    });
}

function showError(message) {
  iziToast.error({ message, position: 'topRight' });
}
