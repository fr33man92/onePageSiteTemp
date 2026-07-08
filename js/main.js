/* =========================================================================
   MAIN.JS
   Общие скрипты, не относящиеся к отдельному блоку:
     - плавная прокрутка к якорям (#order и т.д.)
     - тонкая граница/тень у header при скролле
     - кнопка "Читати всі відгуки" на мобильных
     - автоматическое обновление года в футере
   ========================================================================= */

// ---------- Плавная прокрутка к якорям ----------
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (event) => {
    const targetId = link.getAttribute('href');
    const targetEl = document.querySelector(targetId);
    if (!targetEl) return;

    event.preventDefault();

    const headerHeight = document.querySelector('.header')?.offsetHeight ?? 0;
    const targetPosition = targetEl.getBoundingClientRect().top + window.scrollY - headerHeight - 16;

    window.scrollTo({ top: targetPosition, behavior: 'smooth' });
  });
});

// ---------- Header: тонкая граница появляется только после начала скролла ----------
const headerEl = document.querySelector('.header');
if (headerEl) {
  const toggleHeaderState = () => {
    headerEl.classList.toggle('is-scrolled', window.scrollY > 8);
  };
  window.addEventListener('scroll', toggleHeaderState, { passive: true });
  toggleHeaderState();
}

// ---------- Раскрытие полного списка отзывов на мобильных ----------
const reviewsToggle = document.querySelector('[data-reviews-toggle]');
const reviewsList = document.querySelector('[data-reviews-list]');

if (reviewsToggle && reviewsList) {
  reviewsToggle.addEventListener('click', () => {
    const isExpanded = reviewsList.classList.toggle('is-expanded');
    reviewsToggle.setAttribute('aria-expanded', String(isExpanded));
    reviewsToggle.textContent = isExpanded ? 'Згорнути відгуки' : 'Читати всі відгуки';
  });
}

// ---------- Актуальный год в футере ----------
const yearEl = document.querySelector('[data-current-year]');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}
