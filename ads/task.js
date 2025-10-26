document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.rotator').forEach((rotator) => {
    const slides = Array.from(rotator.querySelectorAll('.rotator__case'));
    if (!slides.length) return;

    let i = slides.findIndex(s => s.classList.contains('rotator__case_active'));
    if (i === -1) {
      i = 0;
      slides[0].classList.add('rotator__case_active');
    }

    applyColor(slides[i]);
    (function tick() {
      const current = slides[i];
      const delay = 1000;

      setTimeout(() => {
        current.classList.remove('rotator__case_active');
        i = (i + 1) % slides.length;

        const next = slides[i];
        next.classList.add('rotator__case_active');
        applyColor(next);

        tick();
      }, delay);
    })();

    function applyColor(el) {
      if (el.dataset.color) el.style.color = el.dataset.color;
      else el.style.removeProperty('color');
    }
  });
});
