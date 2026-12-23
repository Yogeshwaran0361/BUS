function initializeHeroCarousel(carousel) {
  const slides = Array.from(carousel.querySelectorAll('.hero-slide'));
  const stage = carousel.querySelector('[data-hero-stage]');
  const previous = carousel.querySelector('[data-hero-prev]');
  const next = carousel.querySelector('[data-hero-next]');
  const play = carousel.querySelector('[data-hero-play]');
  const playLabel = play?.querySelector('[data-hero-play-label]');
  const choices = Array.from(carousel.querySelectorAll('button[data-hero-select]'));
  const currentTitle = carousel.querySelector('[data-hero-current-title]');
  const currentCaption = carousel.querySelector('[data-hero-current-caption]');
  const currentCount = carousel.querySelector('[data-hero-current-count]');
  const status = carousel.querySelector('[data-hero-status]');

  if (slides.length < 2 || !stage || !previous || !next || !play || !playLabel) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const controls = [previous, next, play, ...choices];
  const interval = 2000;
  let currentIndex = 0;
  let playing = !reducedMotion.matches;
  let isInView = typeof IntersectionObserver === 'undefined';
  let timer;
  let swipeStart;

  function showSlide(index, announce = false) {
    currentIndex = (index + slides.length) % slides.length;
    const slide = slides[currentIndex];
    const title = slide.dataset.heroTitle || '';

    for (const item of slides) {
      item.classList.toggle('is-current', item === slide);
      item.setAttribute('aria-hidden', String(item !== slide));
    }
    for (const choice of choices) {
      choice.setAttribute('aria-pressed', String(Number(choice.dataset.heroSelect) === currentIndex));
    }

    if (currentTitle) currentTitle.textContent = title;
    if (currentCaption) currentCaption.textContent = slide.dataset.heroCaption || '';
    if (currentCount) {
      const ordinal = String(currentIndex + 1).padStart(2, '0');
      const total = String(slides.length).padStart(2, '0');
      currentCount.textContent = `${ordinal} / ${total}`;
    }
    if (announce && status) status.textContent = `Photo ${currentIndex + 1} of ${slides.length}. ${title}`;
  }

  function scheduleRotation() {
    window.clearTimeout(timer);
    if (!playing || !isInView || document.hidden) return;

    timer = window.setTimeout(() => {
      showSlide(currentIndex + 1);
      scheduleRotation();
    }, interval);
  }

  function setPlaying(value) {
    playing = value;
    carousel.dataset.heroPlaying = String(value);
    const label = value ? 'Pause photo rotation' : 'Play photo rotation';
    play.setAttribute('aria-label', label);
    playLabel.textContent = label;
    scheduleRotation();
  }

  function navigate(index) {
    setPlaying(false);
    showSlide(index, true);
  }

  previous.addEventListener('click', () => navigate(currentIndex - 1));
  next.addEventListener('click', () => navigate(currentIndex + 1));
  play.addEventListener('click', () => setPlaying(!playing));

  for (const choice of choices) {
    choice.addEventListener('click', () => {
      const index = Number(choice.dataset.heroSelect);
      if (Number.isInteger(index) && index >= 0 && index < slides.length) navigate(index);
    });
  }

  carousel.addEventListener('keydown', (event) => {
    if (!controls.includes(event.target) || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;

    event.preventDefault();
    navigate(currentIndex + (event.key === 'ArrowLeft' ? -1 : 1));
  });

  stage.addEventListener('pointerdown', (event) => {
    if (event.isPrimary && event.pointerType === 'touch') {
      swipeStart = { x: event.clientX, y: event.clientY, id: event.pointerId };
    }
  }, { passive: true });

  stage.addEventListener('pointerup', (event) => {
    if (!swipeStart || swipeStart.id !== event.pointerId) return;

    const horizontal = event.clientX - swipeStart.x;
    const vertical = event.clientY - swipeStart.y;
    swipeStart = undefined;
    if (Math.abs(horizontal) >= 42 && Math.abs(horizontal) > Math.abs(vertical) * 1.25) {
      navigate(currentIndex + (horizontal < 0 ? 1 : -1));
    }
  }, { passive: true });

  stage.addEventListener('pointercancel', () => { swipeStart = undefined; }, { passive: true });

  if (typeof IntersectionObserver !== 'undefined') {
    const observer = new IntersectionObserver(([entry]) => {
      isInView = entry.isIntersecting && entry.intersectionRatio >= .25;
      scheduleRotation();
    }, { threshold: .25 });
    observer.observe(carousel);
  }

  document.addEventListener('visibilitychange', scheduleRotation);
  reducedMotion.addEventListener('change', (event) => {
    if (event.matches) setPlaying(false);
  });

  showSlide(0);
  setPlaying(playing);
  carousel.classList.add('hero-carousel-ready');
}

const heroCarousel = document.querySelector('[data-hero-carousel]');
if (heroCarousel) initializeHeroCarousel(heroCarousel);
