/* =========================================================================
   FAQ.JS
   Универсальная логика аккордеона.
   Используется и для блока "Питання і відповіді" (FAQ), и для блока
   "Доставка і оплата" на мобильных экранах.
   Работает через атрибут aria-expanded — это одновременно и состояние,
   и доступность для скринридеров.
   ========================================================================= */

(() => {
  const accordions = document.querySelectorAll('[data-accordion]');
  if (!accordions.length) return;

  accordions.forEach((accordion) => {
    const triggers = accordion.querySelectorAll('.accordion__trigger');

    triggers.forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const isExpanded = trigger.getAttribute('aria-expanded') === 'true';

        // Открытие одного пункта закрывает остальные в пределах этого аккордеона
        triggers.forEach((otherTrigger) => {
          otherTrigger.setAttribute('aria-expanded', 'false');
        });

        trigger.setAttribute('aria-expanded', String(!isExpanded));
      });
    });
  });
})();
