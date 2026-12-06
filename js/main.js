// 1. Scroll Progress Bar
const progressBar = document.getElementById('scrollProgressBar');
function updateProgress() {
  if (!progressBar) return;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
  progressBar.style.width = pct.toFixed(2) + '%';
}
window.addEventListener('scroll', updateProgress, { passive: true });
updateProgress();

// 2. Scroll Reveal Observer
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });
revealEls.forEach((el) => revealObserver.observe(el));

// 3. Active Chapter Nav Highlight
const navLinks = document.querySelectorAll('.header-nav a[data-nav]');
const chapters = document.querySelectorAll('[data-chapter]');
if (navLinks.length && chapters.length) {
  const chapterObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('data-chapter');
        navLinks.forEach((link) => {
          link.classList.toggle('is-active', link.getAttribute('data-nav') === id);
        });
      }
    });
  }, { threshold: 0.25 });
  chapters.forEach((ch) => chapterObserver.observe(ch));
}

// 4. Theme Toggle (persists in localStorage)
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const savedTheme = localStorage.getItem('portfolio-theme');
if (savedTheme === 'light' || savedTheme === 'dark') {
  document.documentElement.setAttribute('data-theme', savedTheme);
  if (themeIcon) themeIcon.textContent = savedTheme === 'dark' ? '☀' : '☾';
}

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme') || 'dark';
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('portfolio-theme', next);
    if (themeIcon) themeIcon.textContent = next === 'dark' ? '☀' : '☾';
  });
}

// 5. Fullscreen Menu Overlay
const openBtn = document.getElementById('openMenuBtn');
const closeBtn = document.getElementById('closeMenuBtn');
const overlay = document.getElementById('menuOverlay');
if (openBtn && closeBtn && overlay) {
  const menuLinks = overlay.querySelectorAll('.menu-link');
  function toggleMenu(open) {
    overlay.classList.toggle('is-open', open);
    overlay.setAttribute('aria-hidden', String(!open));
    openBtn.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  }
  openBtn.addEventListener('click', () => toggleMenu(true));
  closeBtn.addEventListener('click', () => toggleMenu(false));
  menuLinks.forEach((link) => link.addEventListener('click', () => toggleMenu(false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('is-open')) toggleMenu(false);
  });
}

// 6. Copy Buttons (Email / WhatsApp)
document.querySelectorAll('[data-copy]').forEach((btn) => {
  btn.addEventListener('click', async () => {
    const text = btn.getAttribute('data-copy');
    const original = btn.textContent;
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      btn.textContent = 'Copied!';
      setTimeout(() => (btn.textContent = original), 1800);
    } catch {
      btn.textContent = text;
    }
  });
});

// 7. Interactive Lightbox Gallery
const lightbox = document.getElementById('lightbox');
const stage = document.getElementById('lightboxStage');
const captionEl = document.getElementById('lightboxCaption');
const counterEl = document.getElementById('lightboxCounter');
const lightboxItems = Array.from(document.querySelectorAll('[data-lightbox-src]'));

if (lightbox && stage && lightboxItems.length) {
  let currentIndex = 0;

  function renderLightbox(index) {
    currentIndex = (index + lightboxItems.length) % lightboxItems.length;
    const item = lightboxItems[currentIndex];
    const src = item.getAttribute('data-lightbox-src');
    const caption = item.getAttribute('data-caption') || '';
    stage.innerHTML = '';
    const img = document.createElement('img');
    img.src = src;
    img.alt = caption;
    stage.appendChild(img);
    if (captionEl) captionEl.textContent = caption;
    if (counterEl) {
      counterEl.textContent =
        String(currentIndex + 1).padStart(2, '0') + ' / ' + String(lightboxItems.length).padStart(2, '0');
    }
  }

  function openLightbox(idx) {
    renderLightbox(idx);
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    stage.innerHTML = '';
    document.body.style.overflow = '';
  }

  lightboxItems.forEach((item, idx) => item.addEventListener('click', () => openLightbox(idx)));
  document.getElementById('lightboxClose')?.addEventListener('click', closeLightbox);
  document.getElementById('lightboxPrev')?.addEventListener('click', () => renderLightbox(currentIndex - 1));
  document.getElementById('lightboxNext')?.addEventListener('click', () => renderLightbox(currentIndex + 1));
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox || e.target === stage) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') renderLightbox(currentIndex + 1);
    if (e.key === 'ArrowLeft') renderLightbox(currentIndex - 1);
  });
}
