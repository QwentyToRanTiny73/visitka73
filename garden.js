(() => {
  const garden = document.querySelector('.garden');
  const slides = [...garden.querySelectorAll('.garden-slide')];
  const controls = garden.querySelector('.garden-controls');
  const toggle = controls.querySelector('[data-autoplay]');
  const counter = controls.querySelector('[data-counter]');
  const announcement = controls.querySelector('[role="status"]');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let current = 0;
  let playing = !motion.matches;
  let visible = !('IntersectionObserver' in window);
  let timer;

  function schedule() {
    clearTimeout(timer);
    toggle.textContent = playing ? 'Пауза' : 'Автопоказ';
    if (playing && visible && !document.hidden) {
      timer = setTimeout(() => show(1), 8000);
    }
  }

  function show(direction, manual = false) {
    current = (current + direction + slides.length) % slides.length;
    slides.forEach((slide, index) => {
      slide.setAttribute('aria-hidden', String(index !== current));
    });
    counter.textContent = `${current + 1} / ${slides.length}`;
    if (manual) {
      announcement.textContent = `${counter.textContent}. ${slides[current].querySelector('h3').textContent}`;
    }
    schedule();
  }

  controls.querySelectorAll('[data-direction]').forEach(button => {
    button.addEventListener('click', () => {
      playing = false;
      show(Number(button.dataset.direction), true);
    });
  });
  toggle.addEventListener('click', () => {
    playing = !playing;
    schedule();
  });
  garden.addEventListener('pointerenter', event => {
    if (event.pointerType === 'mouse') clearTimeout(timer);
  });
  garden.addEventListener('pointerleave', schedule);
  motion.addEventListener('change', () => {
    if (motion.matches) playing = false;
    schedule();
  });
  document.addEventListener('visibilitychange', schedule);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    }).observe(garden.querySelector('.garden-grid'));
  }
  garden.classList.add('is-enhanced');
  controls.hidden = false;
  show(0);
})();
