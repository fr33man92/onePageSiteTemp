/* =========================================================================
   REVEAL.JS
   Плавное появление блоков при прокрутке (scroll-reveal) и лёгкий
   параллакс-эффект для изображения в Hero. Используется IntersectionObserver
   вместо scroll-листенеров — это дешевле для производительности.

   Как это работает:
     - Любой элемент с атрибутом [data-reveal] появляется (fade + translateY),
       когда попадает во вьюпорт (см. CSS-класс .is-visible в style.css).
     - Группы элементов (data-reveal-group) получают "стаггер" — каждый
       следующий элемент группы появляется с небольшой задержкой,
       что создаёт ощущение плавной, "живой" анимации.
   ========================================================================= */

(() => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- Расстановка задержек для сгруппированных элементов ----------
  const groups = document.querySelectorAll('[data-reveal-group]');
  groups.forEach((group) => {
    const items = group.querySelectorAll('[data-reveal]');
    items.forEach((item, index) => {
      item.style.transitionDelay = `${Math.min(index * 90, 450)}ms`;
    });
  });

  if (prefersReducedMotion) return; // элементы уже видимы благодаря CSS-правилу

  // ---------- Появление элементов при попадании во вьюпорт ----------
  const revealTargets = document.querySelectorAll('[data-reveal]');

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }
  );

  revealTargets.forEach((target) => observer.observe(target));

  // ---------- Лёгкий параллакс для изображения слайдера в Hero ----------
  const parallaxEl = document.querySelector('[data-parallax]');
  if (!parallaxEl) return;

  let ticking = false;

  function updateParallax() {
    const rect = parallaxEl.getBoundingClientRect();
    const viewportHeight = window.innerHeight;

    // Двигаем изображение только пока Hero виден на экране
    if (rect.bottom > 0 && rect.top < viewportHeight) {
      const progress = (rect.top / viewportHeight); // от ~1 (вверху) до ~-1 (внизу)
      const offset = progress * -24; // амплитуда сдвига в пикселях — сдержанная, не отвлекает
      parallaxEl.style.transform = `translateY(${offset}px) scale(1.08)`;
    }

    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(updateParallax);
      ticking = true;
    }
  }, { passive: true });

  updateParallax();
})();
