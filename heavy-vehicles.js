(() => {
  const cards = [...document.querySelectorAll('.heavy-vehicle-card')];
  const dialog = document.querySelector('.heavy-detail-dialog');
  if (!cards.length || !dialog) return;
  const title = dialog.querySelector('#heavy-detail-title');
  const copy = dialog.querySelector('.heavy-typewriter');
  const image = dialog.querySelector('.heavy-detail-image');
  const close = dialog.querySelector('.heavy-detail-close');
  const track = document.querySelector('.heavy-catalogue-grid');
  const prev = document.querySelector('.heavy-slide-prev');
  const next = document.querySelector('.heavy-slide-next');
  let timer;
  let slideIndex = 0;
  let slideDirection = 1;

  function visibleSlides() {
    return 1;
  }
  function moveSlides(nextIndex) {
    const visible = visibleSlides();
    const max = Math.max(0, cards.length - visible);
    slideIndex = Math.min(Math.max(nextIndex, 0), max);
    const gap = 16;
    const cardWidth = (track.parentElement.clientWidth - gap * (visible - 1)) / visible;
    track.style.transform = `translateX(-${slideIndex * (cardWidth + gap)}px)`;
  }
  prev?.addEventListener('click', () => moveSlides(slideIndex - 1));
  next?.addEventListener('click', () => moveSlides(slideIndex + 1));
  window.addEventListener('resize', () => moveSlides(slideIndex));
  // Keep the motion gentle and continuous: travel forward to the last view,
  // reverse back to the first, then repeat instead of jumping around.
  window.setInterval(() => {
    const max = Math.max(0, cards.length - visibleSlides());
    if (slideIndex >= max) slideDirection = -1;
    if (slideIndex <= 0) slideDirection = 1;
    moveSlides(slideIndex + slideDirection);
  }, 6200);
  moveSlides(0);

  function typeCopy(text) {
    clearInterval(timer);
    copy.textContent = '';
    let index = 0;
    timer = window.setInterval(() => {
      copy.textContent += text[index++] || '';
      if (index > text.length) clearInterval(timer);
    }, 22);
  }

  cards.forEach((card) => card.addEventListener('click', () => {
    title.textContent = card.dataset.heavyTitle;
    image.src = card.dataset.heavyImage;
    image.alt = card.querySelector('img')?.alt || card.dataset.heavyTitle;
    dialog.showModal();
    typeCopy(card.dataset.heavyCopy || 'Tell us about your site and we will match the right vehicle.');
  }));
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
})();
