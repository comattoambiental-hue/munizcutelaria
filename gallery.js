document.getElementById('year').textContent = new Date().getFullYear();
const viewer = document.getElementById('image-viewer');
const enlargedImage = viewer.querySelector('.viewer-image');
const caption = viewer.querySelector('.viewer-caption');
const viewerPurchase = viewer.querySelector('.viewer-purchase');
let previousOverflow = '';

function openProductPhoto(source, description, purchase) {
  enlargedImage.src = source;
  enlargedImage.alt = description;
  caption.textContent = description;
  viewerPurchase.hidden = !purchase;
  if (purchase) {
    viewerPurchase.href = purchase.href;
    viewerPurchase.setAttribute('aria-label', purchase.getAttribute('aria-label') || purchase.textContent.trim());
  } else {
    viewerPurchase.removeAttribute('href');
  }
  previousOverflow = document.body.style.overflow;
  document.body.style.overflow = 'hidden';
  viewer.showModal();
}

for (const photo of document.querySelectorAll('button.board-photo')) {
  photo.addEventListener('click', () => {
    const purchase = photo.closest('.board-card, .featured-knife')?.querySelector('.purchase-link');
    openProductPhoto(photo.dataset.image, photo.querySelector('img').alt, purchase);
  });
}

viewer.querySelector('.viewer-close').addEventListener('click', () => viewer.close());
viewer.addEventListener('click', (event) => {
  const bounds = viewer.getBoundingClientRect();
  if (event.target === viewer && (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom)) {
    viewer.close();
  }
});
viewer.addEventListener('close', () => {
  document.body.style.overflow = previousOverflow;
  enlargedImage.removeAttribute('src');
});

function revealSection() {
  const destination = document.getElementById(location.hash.slice(1));
  if (!destination) return;
  let disclosure = destination.closest('details');
  if (!disclosure) return;
  while (disclosure) {
    disclosure.open = true;
    disclosure = disclosure.parentElement.closest('details');
  }
  destination.scrollIntoView();
}

window.addEventListener('hashchange', revealSection);
revealSection();
