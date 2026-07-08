/* =========================================================================
   SLIDER.JS
   Простой слайдер изображений товара в Hero-блоке.
   Управляет: стрелками "вперёд/назад", точками-индикаторами и кликом
   по миниатюрам (thumb-list). Не зависит от сторонних библиотек.
   ========================================================================= */

(() => {
  const sliderEl = document.querySelector('[data-slider]');
  if (!sliderEl) return;

  const track = sliderEl.querySelector('[data-slider-track]');
  const slides = Array.from(track.children);
  const prevBtn = sliderEl.querySelector('[data-slider-prev]');
  const nextBtn = sliderEl.querySelector('[data-slider-next]');
  const dotsWrapper = sliderEl.querySelector('[data-slider-dots]');
  const thumbs = Array.from(document.querySelectorAll('[data-slider-goto]'));

  let currentIndex = 0;

  // ---------- Генерация точек-индикаторов на основе количества слайдов ----------
  slides.forEach((_, index) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.setAttribute('role', 'tab');
    dot.setAttribute('aria-label', `Перейти до зображення ${index + 1}`);
    if (index === 0) dot.classList.add('is-active');
    dot.addEventListener('click', () => goToSlide(index));
    dotsWrapper.appendChild(dot);
  });

  const dots = Array.from(dotsWrapper.children);

  // ---------- Обновление позиции трека и активных состояний ----------
  function updateSlider() {
    track.style.transform = `translateX(-${currentIndex * 100}%)`;

    dots.forEach((dot, index) => {
      dot.classList.toggle('is-active', index === currentIndex);
    });

    thumbs.forEach((thumb) => {
      const thumbIndex = Number(thumb.dataset.sliderGoto);
      thumb.classList.toggle('is-active', thumbIndex === currentIndex);
    });
  }

  function goToSlide(index) {
    currentIndex = (index + slides.length) % slides.length;
    updateSlider();
  }

  // ---------- Навигация стрелками ----------
  prevBtn.addEventListener('click', () => goToSlide(currentIndex - 1));
  nextBtn.addEventListener('click', () => goToSlide(currentIndex + 1));

  // ---------- Клик по миниатюре ----------
  thumbs.forEach((thumb) => {
    thumb.addEventListener('click', () => {
      goToSlide(Number(thumb.dataset.sliderGoto));
    });
  });

  // ---------- Поддержка свайпа на touch-устройствах ----------
  let touchStartX = 0;

  track.addEventListener('touchstart', (event) => {
    touchStartX = event.touches[0].clientX;
  }, { passive: true });

  track.addEventListener('touchend', (event) => {
    const touchEndX = event.changedTouches[0].clientX;
    const deltaX = touchEndX - touchStartX;
    const SWIPE_THRESHOLD = 40;

    if (deltaX > SWIPE_THRESHOLD) goToSlide(currentIndex - 1);
    if (deltaX < -SWIPE_THRESHOLD) goToSlide(currentIndex + 1);
  }, { passive: true });

  updateSlider();
})();
