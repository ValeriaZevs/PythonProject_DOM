document.addEventListener('DOMContentLoaded', () => {
  const blocks = document.querySelectorAll('.reveal');

  function inViewport(el) {
    const { top, bottom } = el.getBoundingClientRect();
    const vh = window.innerHeight || document.documentElement.clientHeight;
    // блок виден, если он пересекается с окном
    return top < vh && bottom > 0;
  }

  function onScroll() {
    blocks.forEach(el => {
      el.classList.toggle('reveal_active', inViewport(el));
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); 
});
