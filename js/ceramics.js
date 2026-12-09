// Ceramics gallery: builds the thumbnail grid and the enlarged-image modal.

// Image names in ceramics/, in display order (each is ceramics/<name>.JPG)
const images = [
  'thumb0', 'thumb1', 'thumb2',
  'plate',
  'planter3', 'planter4', 'planter0', 'planter1', 'planter2', 'planter5',
  'bowl0', 'bowl1', 'bowl2', 'bowl3',
  'bowl_black', 'bowl_black0', 'bowl_black1',
  'bowl_blue', 'bowl_bw0', 'bowl_bw1',
  'bowl_green0', 'bowl_green1', 'bowl_green2', 'bowl_light_green',
  'bowl_purple',
  'meedur_front', 'meedur_back',
  'cup',
  'mug0', 'mug1', 'mug2', 'mug3', 'mug4',
  'spoon_rest',
  'holder0', 'holder1',
];

const imagePath = (name) => `ceramics/${name}.JPG`;

const gallery = document.getElementById('gallery');
const modal = document.getElementById('image-modal');
const modalImage = document.getElementById('modal-image');
let currentIndex = 0;

images.forEach((name, index) => {
  const img = document.createElement('img');
  img.src = imagePath(name);
  img.alt = `Ceramic piece ${index + 1}`;
  img.loading = 'lazy';
  img.addEventListener('click', () => openModal(index));
  gallery.appendChild(img);
});

function showImage(index) {
  currentIndex = (index + images.length) % images.length;
  modalImage.src = imagePath(images[currentIndex]);
  modalImage.alt = `Ceramic piece ${currentIndex + 1}`;
}

function openModal(index) {
  showImage(index);
  modal.classList.add('open');
}

function closeModal() {
  modal.classList.remove('open');
}

modal.querySelector('.close').addEventListener('click', closeModal);
modal.querySelector('.prev').addEventListener('click', () => showImage(currentIndex - 1));
modal.querySelector('.next').addEventListener('click', () => showImage(currentIndex + 1));

// Clicking the dark backdrop (not the image or buttons) closes the modal
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});

document.addEventListener('keydown', (e) => {
  if (!modal.classList.contains('open')) return;
  if (e.key === 'Escape') closeModal();
  if (e.key === 'ArrowLeft') showImage(currentIndex - 1);
  if (e.key === 'ArrowRight') showImage(currentIndex + 1);
});

// Swipe left/right on touch screens to change images
let touchStartX = 0;
modal.addEventListener('touchstart', (e) => {
  touchStartX = e.changedTouches[0].screenX;
}, { passive: true });
modal.addEventListener('touchend', (e) => {
  const distance = e.changedTouches[0].screenX - touchStartX;
  if (Math.abs(distance) > 50) showImage(currentIndex + (distance > 0 ? -1 : 1));
});
