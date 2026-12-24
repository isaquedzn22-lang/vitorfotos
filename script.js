const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');

menuToggle.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Abrir menu' : 'Fechar menu');
  nav.classList.toggle('open', !isOpen);
});

nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Abrir menu');
  });
});

const filters = document.querySelectorAll('.filter-button');
const galleryItems = [...document.querySelectorAll('.gallery-item')];

filters.forEach(filter => {
  filter.addEventListener('click', () => {
    const category = filter.dataset.filter;
    filters.forEach(item => {
      const active = item === filter;
      item.classList.toggle('active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    galleryItems.forEach(item => {
      item.hidden = category !== 'todos' && item.dataset.category !== category;
    });
  });
});

const lightbox = document.querySelector('#lightbox');
const lightboxImage = document.querySelector('.lightbox-image');
const lightboxTitle = document.querySelector('.lightbox-caption strong');
const lightboxDescription = document.querySelector('.lightbox-caption span');
const visibleItems = () => galleryItems.filter(item => !item.hidden);
let currentIndex = 0;
let previousFocus = null;

function showImage(index) {
  const items = visibleItems();
  currentIndex = (index + items.length) % items.length;
  const item = items[currentIndex];
  const photo = item.querySelector('.gallery-photo');
  const bg = getComputedStyle(photo).backgroundImage;
  lightboxImage.style.backgroundImage = bg;
  lightboxTitle.textContent = item.dataset.title;
  lightboxDescription.textContent = item.dataset.description;
}

function openLightbox(item) {
  previousFocus = document.activeElement;
  const items = visibleItems();
  showImage(items.indexOf(item));
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  lightbox.querySelector('.lightbox-close').focus();
}

function closeLightbox() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  if (previousFocus) previousFocus.focus();
}

galleryItems.forEach(item => item.addEventListener('click', () => openLightbox(item)));
lightbox.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
lightbox.querySelector('.lightbox-prev').addEventListener('click', () => showImage(currentIndex - 1));
lightbox.querySelector('.lightbox-next').addEventListener('click', () => showImage(currentIndex + 1));
lightbox.addEventListener('click', event => {
  if (event.target === lightbox) closeLightbox();
});
document.addEventListener('keydown', event => {
  if (!lightbox.classList.contains('open')) return;
  if (event.key === 'Escape') closeLightbox();
  if (event.key === 'ArrowLeft') showImage(currentIndex - 1);
  if (event.key === 'ArrowRight') showImage(currentIndex + 1);
});

document.querySelector('#year').textContent = new Date().getFullYear();

// Configure o número real do fotógrafo no formato internacional, somente números.
const WHATSAPP_NUMBER = '5514996494089';
document.querySelector('#whatsapp-link').href =
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Olá, Vitor! Gostaria de conversar sobre uma fotografia.')}`;
