/* ════════════════════════════════════════════
   SUNNYFLATS — script.js
   ════════════════════════════════════════════ */

// ─── Data ────────────────────────────────────
const apartments = {
  laspezia: {
    name: 'Villa del Golfo',
    location: 'La Spezia, Liguria',
    guests: 4,
    bedrooms: 2,
    bathrooms: 1,
    rating: '4.97',
    reviews: 112,
    price: '€ 120',
    desc: 'Luminoso e raffinato appartamento a La Spezia, con una splendida vista panoramica sul Golfo dei Poeti. Ristrutturato con gusto nel 2023, unisce lo stile ligure tradizionale ai comfort contemporanei. Si trova a soli 10 minuti a piedi dal porto e in posizione ideale per raggiungere le Cinque Terre con il treno regionale (15 min). L'ampio terrazzo è il posto perfetto per la colazione al sole o un aperitivo al tramonto sul mare.',
    amenities: ['📶 WiFi Ultra-veloce', '🍳 Cucina completa', '❄️ Aria condizionata', '🌊 Vista mare', '🫧 Lavatrice', '📺 Smart TV', '🏖 Spiaggia a 5 min', '🚂 Stazione a 10 min'],
    images: [
      'IMMAGINI/la spezia (1).jpg',
      'IMMAGINI/la spezia (2).jpg',
      'IMMAGINI/la spezia (3).jpg',
      'IMMAGINI/la spezia (4).jpg',
      'IMMAGINI/la spezia (5).jpg',
      'IMMAGINI/la spezia (6).jpg',
      'IMMAGINI/la spezia (7).jpg',
      'IMMAGINI/la spezia (8).jpg',
      'IMMAGINI/la spezia (9).jpg',
      'IMMAGINI/la spezia (10).jpg',
    ],
    mapLabel: 'La Spezia, Via del Porto — Cinque Terre a 15 min in treno',
    checkin: '15:00',
    checkout: '11:00',
    airbnb: 'https://www.airbnb.it',
    wa: 'https://wa.me/39XXXXXXXXXX?text=Ciao!%20Vorrei%20informazioni%20per%20Villa%20del%20Golfo%20a%20La%20Spezia.'
  },
  salerno: {
    name: 'Terrazza Amalfitana',
    location: 'Salerno, Campania',
    guests: 3,
    bedrooms: 1,
    bathrooms: 1,
    rating: '4.95',
    reviews: 88,
    price: '€ 95',
    desc: 'Elegante appartamento nel cuore di Salerno, con ampio balcone panoramico affacciato sul Golfo di Salerno e i profili lontani della Costiera Amalfitana. Arredato in stile mediterraneo con materiali naturali, ceramiche vietresi e tessuti di lino. Dalla terrazza si vedono le luci di Positano nelle sere d'estate. Posizione centralissima: a piedi dal centro storico UNESCO, dal lungomare e dall'imbarcadero per i traghetti verso Amalfi e Positano.',
    amenities: ['📶 WiFi Ultra-veloce', '🍳 Cucina completa', '❄️ Aria condizionata', '🏔️ Vista panoramica', '🅿️ Parcheggio', '🫧 Lavatrice', '📺 Smart TV', '⛴ Traghetti a 5 min'],
    images: [
      'IMMAGINI/salerno (1).jpg',
      'IMMAGINI/salerno (2).jpg',
      'IMMAGINI/salerno (3).jpg',
      'IMMAGINI/salerno (4).jpg',
      'IMMAGINI/salerno (5).jpg',
      'IMMAGINI/salerno (6).jpg',
      'IMMAGINI/salerno (7).jpg',
      'IMMAGINI/salerno (8).jpg',
      'IMMAGINI/salerno (9).jpg',
      'IMMAGINI/salerno (10).jpg',
    ],
    mapLabel: 'Salerno Centro — Costiera Amalfitana accessibile in 30 min',
    checkin: '15:00',
    checkout: '11:00',
    airbnb: 'https://www.airbnb.it',
    wa: 'https://wa.me/39XXXXXXXXXX?text=Ciao!%20Vorrei%20informazioni%20per%20Terrazza%20Amalfitana%20a%20Salerno.'
  }
};

// ─── NAVBAR scroll effect ─────────────────────
const navbar = document.getElementById('navbar');

function updateNavbar() {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
    navbar.classList.remove('transparent');
  } else {
    navbar.classList.remove('scrolled');
    navbar.classList.add('transparent');
  }
}
navbar.classList.add('transparent');
window.addEventListener('scroll', updateNavbar, { passive: true });

// ─── Back to top ─────────────────────────────
const backBtn = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
  backBtn.classList.toggle('visible', window.scrollY > 400);
}, { passive: true });

// ─── Mobile menu ─────────────────────────────
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
const mobileOverlay = document.getElementById('mobileOverlay');

function openMobile() {
  hamburger.classList.add('open');
  mobileMenu.classList.add('open');
  mobileOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeMobile() {
  hamburger.classList.remove('open');
  mobileMenu.classList.remove('open');
  mobileOverlay.classList.remove('open');
  document.body.style.overflow = '';
}
hamburger.addEventListener('click', () => {
  mobileMenu.classList.contains('open') ? closeMobile() : openMobile();
});
document.getElementById('mobileClose').addEventListener('click', closeMobile);
mobileOverlay.addEventListener('click', closeMobile);
document.querySelectorAll('[data-close]').forEach(el => el.addEventListener('click', closeMobile));

// ─── Reveal on scroll ─────────────────────────
const revealEls = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // stagger children reveals
      setTimeout(() => entry.target.classList.add('visible'), i * 40);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });

revealEls.forEach(el => observer.observe(el));

// ─── Location Sliders ─────────────────────────
const sliderState = {};

function initSlider(id, count) {
  sliderState[id] = { current: 0, total: count };
  const dotsWrap = document.getElementById(`dots-${id}`);
  for (let i = 0; i < count; i++) {
    const dot = document.createElement('button');
    dot.className = 'ls-dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', `Slide ${i + 1}`);
    dot.addEventListener('click', () => goToSlide(id, i));
    dotsWrap.appendChild(dot);
  }
}

function goToSlide(id, index) {
  const el = document.getElementById(`slider-${id}`);
  const state = sliderState[id];
  state.current = (index + state.total) % state.total;
  el.style.transform = `translateX(-${state.current * 100}%)`;
  document.querySelectorAll(`#dots-${id} .ls-dot`).forEach((d, i) => {
    d.classList.toggle('active', i === state.current);
  });
}

function slideLocation(id, dir) {
  const state = sliderState[id];
  goToSlide(id, state.current + dir);
}

// Autoplay
function autoplay(id, interval) {
  setInterval(() => slideLocation(id, 1), interval);
}

initSlider('laspezia', 9);
initSlider('salerno', 9);
autoplay('laspezia', 4000);
autoplay('salerno', 4600);

// ─── Filter Apartments ────────────────────────
function filterApartments() {
  const loc = document.getElementById('filterLocation').value;
  const guests = document.getElementById('filterGuests').value;

  document.querySelectorAll('.apt-card').forEach(card => {
    const matchLoc = loc === 'all' || card.dataset.location === loc;
    const matchGuests = guests === 'all' || parseInt(card.dataset.guests) >= parseInt(guests);
    card.style.display = (matchLoc && matchGuests) ? '' : 'none';
  });

  // Scroll to apartments
  document.getElementById('apartments').scrollIntoView({ behavior: 'smooth' });
}

// ─── FAQ ────────────────────────────────────
function toggleFaq(btn) {
  const item = btn.closest('.faq-item');
  const isOpen = item.classList.contains('open');
  document.querySelectorAll('.faq-item.open').forEach(el => el.classList.remove('open'));
  if (!isOpen) item.classList.add('open');
}

// ─── Apartment Modal ─────────────────────────
let lightboxImages = [];
let lightboxIndex  = 0;
let currentAptId   = null;

function openModal(id) {
  currentAptId = id;
  const apt = apartments[id];
  lightboxImages = apt.images;

  const content = document.getElementById('modalContent');
  content.innerHTML = buildModalHTML(apt);

  document.getElementById('modalBackdrop').classList.add('open');
  document.getElementById('aptModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('modalBackdrop').classList.remove('open');
  document.getElementById('aptModal').classList.remove('open');
  document.body.style.overflow = '';
}

function buildModalHTML(apt) {
  const thumbs = apt.images.slice(1, 3);
  const extra = apt.images.length - 3;
  const amenitiesHTML = apt.amenities.map((a, i) =>
    `<div class="modal-amenity" onclick="openLightbox(${i})">${a}</div>`
  ).join('');

  return `
    <div class="modal-gallery">
      <div class="gallery-main" onclick="openLightbox(0)">
        <img src="${apt.images[0]}" alt="${apt.name}" loading="lazy">
      </div>
      ${thumbs.map((src, i) => `
        <div class="gallery-thumb" onclick="openLightbox(${i + 1})" ${i === 1 ? 'style="position:relative"' : ''}>
          <img src="${src}" alt="${apt.name}" loading="lazy">
          ${i === 1 && extra > 0 ? `<div class="gallery-more">+${extra} foto</div>` : ''}
        </div>
      `).join('')}
    </div>
    <div class="modal-info">
      <div class="modal-header">
        <div class="modal-location">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
          ${apt.location}
        </div>
        <h2 class="modal-title">${apt.name}</h2>
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:8px">
          <span style="color:var(--gold);font-size:1rem">★</span>
          <strong style="font-size:0.95rem">${apt.rating}</strong>
          <span style="color:var(--muted);font-size:0.85rem">${apt.reviews} recensioni</span>
        </div>
      </div>

      <div class="modal-meta">
        <span><strong>${apt.bedrooms}</strong> camere</span>
        <span><strong>${apt.bathrooms}</strong> bagno</span>
        <span><strong>${apt.guests}</strong> ospiti max</span>
        <span>da <strong style="color:var(--ocean)">${apt.price}</strong>/notte</span>
      </div>

      <p class="modal-desc">${apt.desc}</p>

      <h3 class="modal-section-title">Servizi inclusi</h3>
      <div class="modal-amenities-grid">${amenitiesHTML}</div>

      <h3 class="modal-section-title">Check-in & Check-out</h3>
      <div class="modal-checkin">
        <div class="checkin-box">
          <label>Check-in</label>
          <span>${apt.checkin}</span>
        </div>
        <div class="checkin-box">
          <label>Check-out</label>
          <span>${apt.checkout}</span>
        </div>
      </div>

      <h3 class="modal-section-title">Posizione</h3>
      <div class="modal-map">
        <span>📍</span>
        <p>${apt.mapLabel}</p>
      </div>

      <div class="modal-cta">
        <a href="${apt.airbnb}" target="_blank" rel="noopener" class="btn btn-primary">
          Prenota su Airbnb
        </a>
        <a href="${apt.wa}" target="_blank" rel="noopener" class="btn btn-outline">
          💬 Scrivi su WhatsApp
        </a>
        <button class="btn btn-outline" onclick="openLightbox(0)">🖼 Tutte le foto</button>
      </div>
    </div>
  `;
}

// ─── Lightbox ─────────────────────────────────
function openLightbox(index) {
  lightboxIndex = index;
  const lb = document.getElementById('lightbox');
  lb.classList.add('open');
  document.body.style.overflow = 'hidden';
  renderLightbox();
}
function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
}
function renderLightbox() {
  document.getElementById('lbImg').src = lightboxImages[lightboxIndex];
  document.getElementById('lbCounter').textContent = `${lightboxIndex + 1} / ${lightboxImages.length}`;
}
function lbNav(dir) {
  lightboxIndex = (lightboxIndex + dir + lightboxImages.length) % lightboxImages.length;
  renderLightbox();
}

// Keyboard nav for lightbox
document.addEventListener('keydown', (e) => {
  const lb = document.getElementById('lightbox');
  if (!lb.classList.contains('open')) return;
  if (e.key === 'ArrowRight') lbNav(1);
  if (e.key === 'ArrowLeft')  lbNav(-1);
  if (e.key === 'Escape')     closeLightbox();
});

// Touch swipe for lightbox
let touchStartX = 0;
document.getElementById('lightbox').addEventListener('touchstart', e => {
  touchStartX = e.touches[0].clientX;
}, { passive: true });
document.getElementById('lightbox').addEventListener('touchend', e => {
  const diff = touchStartX - e.changedTouches[0].clientX;
  if (Math.abs(diff) > 50) lbNav(diff > 0 ? 1 : -1);
}, { passive: true });

// Close modal on Escape
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeModal();
    closeLightbox();
  }
});
