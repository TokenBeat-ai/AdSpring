(function () {
  const wall = document.querySelector('.as-spy-wall');
  const references = Array.from(wall.querySelectorAll('[data-ref]'));
  references.forEach((button) => {
    button.addEventListener('click', () => {
      const alreadySelected = button.getAttribute('aria-pressed') === 'true';
      const shouldPause = !alreadySelected || !wall.classList.contains('as-paused');

      references.forEach((other) => {
        other.setAttribute('aria-pressed', String(other.dataset.ref === button.dataset.ref));
      });
      wall.classList.toggle('as-paused', shouldPause);
    });
  });

  const choices = Array.from(document.querySelectorAll('[data-variant-choice]'));
  const count = document.querySelector('[data-variant-count]');
  function updateBatch() {
    count.textContent = String(choices.filter((choice) => choice.checked).length);
  }
  choices.forEach((choice) => choice.addEventListener('change', updateBatch));
  updateBatch();

  document.querySelectorAll('[data-start], [data-plan]').forEach((link) => {
    link.addEventListener('click', () => {
      if (typeof window.gtag !== 'function') return;
      const plan = link.dataset.plan;
      window.gtag('event', plan ? 'view_plan_click' : 'start_creating_clicked', {
        section: link.closest('section')?.id || 'hero',
        ...(plan ? { plan } : {}),
        page_path: window.location.pathname,
      });
    });
  });
})();
