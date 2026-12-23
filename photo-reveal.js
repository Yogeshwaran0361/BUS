function initializePhotoReveals() {
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const frames = new Map();
  const visibleFrames = new Set();
  const animatingFrames = new Set();
  const threshold = 0.22;

  function reveal(frame) {
    const photo = frames.get(frame);
    if (!visibleFrames.has(frame) || animatingFrames.has(frame) || !photo?.complete || !photo.naturalWidth) return;

    animatingFrames.add(frame);
    frame.classList.remove('is-revealing');
    void photo.offsetWidth;

    function finish(event) {
      if (!event.animationName.startsWith('arrive-')) return;
      frame.classList.remove('is-revealing');
      animatingFrames.delete(frame);
      photo.removeEventListener('animationend', finish);
      photo.removeEventListener('animationcancel', finish);
    }

    photo.addEventListener('animationend', finish);
    photo.addEventListener('animationcancel', finish);
    frame.classList.add('is-revealing');
  }

  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting && entry.intersectionRatio >= threshold) {
        visibleFrames.add(entry.target);
        reveal(entry.target);
      } else {
        visibleFrames.delete(entry.target);
      }
    }
  }, { threshold });

  for (const frame of document.querySelectorAll('[data-reveal]')) {
    const photo = frame.querySelector('img');
    if (!photo) continue;

    frames.set(frame, photo);
    photo.addEventListener('load', () => reveal(frame), { once: true });
    observer.observe(frame);
  }
}

initializePhotoReveals();
