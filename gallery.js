function initializeGalleryLightbox(gallery, tiles, getMatches) {
  const dialog = document.querySelector('#gallery-dialog');
  const image = dialog?.querySelector('#gallery-full-image');
  const title = dialog?.querySelector('#gallery-dialog-title');
  const position = dialog?.querySelector('#gallery-dialog-position');
  const closeButton = dialog?.querySelector('[data-gallery-close]');
  const previousButton = dialog?.querySelector('[data-gallery-prev]');
  const nextButton = dialog?.querySelector('[data-gallery-next]');
  const slideshowButton = gallery.querySelector('[data-gallery-slideshow]');
  const autoplayButton = dialog?.querySelector('[data-gallery-autoplay]');
  const autoplayLabel = autoplayButton?.querySelector('[data-gallery-autoplay-label]');

  if (!dialog?.showModal || !image || !title || !position || !closeButton || !previousButton || !nextButton) return;

  const photos = tiles.flatMap((tile) => {
    const link = tile.querySelector('.gallery-photo');
    const thumbnail = link?.querySelector('img');
    if (!link || !thumbnail) return [];

    const caption = tile.querySelector('.gallery-caption')?.textContent.trim() || thumbnail.alt;
    return [{ tile, link, thumbnail, caption }];
  });

  let visiblePhotos = [];
  let currentIndex = 0;
  let opener;
  let playing = false;
  let timer;
  const announcement = document.createElement('span');
  announcement.className = 'sr-only';
  announcement.setAttribute('role', 'status');
  position.setAttribute('aria-live', 'off');
  dialog.append(announcement);

  function showPhoto(index, announce = false) {
    currentIndex = (index + visiblePhotos.length) % visiblePhotos.length;
    const photo = visiblePhotos[currentIndex];

    image.alt = photo.thumbnail.alt;
    image.src = photo.link.href;
    title.textContent = photo.caption;
    position.textContent = `${currentIndex + 1} of ${visiblePhotos.length}`;
    if (announce) announcement.textContent = `Photo ${position.textContent}. ${photo.caption}.`;
  }

  function resetTimer() {
    window.clearInterval(timer);
    if (!playing) return;

    timer = window.setInterval(() => {
      if (dialog.open && !document.hidden) showPhoto(currentIndex + 1);
      else setPlaying(false);
    }, 4500);
  }

  function setPlaying(enabled) {
    playing = enabled && visiblePhotos.length > 1 && !document.hidden;
    autoplayButton?.setAttribute('aria-pressed', String(playing));
    if (autoplayLabel) autoplayLabel.textContent = playing ? 'Pause slideshow' : 'Play slideshow';
    resetTimer();
  }

  function openPhotos(photosToShow, startIndex, trigger, startPlaying = false) {
    if (startIndex < 0 || photosToShow.length === 0 || dialog.open) return false;

    visiblePhotos = photosToShow;
    opener = trigger;
    const singlePhoto = visiblePhotos.length < 2;
    previousButton.disabled = singlePhoto;
    nextButton.disabled = singlePhoto;
    if (autoplayButton) autoplayButton.disabled = singlePhoto;
    announcement.textContent = '';
    showPhoto(startIndex);
    dialog.showModal();
    closeButton.focus();
    setPlaying(startPlaying);
    return true;
  }

  function step(direction) {
    if (visiblePhotos.length < 2) return;

    showPhoto(currentIndex + direction, true);
    resetTimer();
  }

  for (const photo of photos) {
    photo.link.setAttribute('aria-haspopup', 'dialog');
    photo.link.addEventListener('click', (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;

      const shown = photos.filter(({ tile }) => !tile.hidden);
      if (openPhotos(shown, shown.indexOf(photo), photo.link)) event.preventDefault();
    });
  }

  if (autoplayButton && autoplayLabel) {
    autoplayButton.addEventListener('click', () => setPlaying(!playing));
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && playing) setPlaying(false);
    });

    if (slideshowButton && photos.length > 0) {
      gallery.classList.add('gallery-slideshow-ready');
      slideshowButton.addEventListener('click', () => {
        const matches = new Set(getMatches());
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        openPhotos(photos.filter(({ tile }) => matches.has(tile)), 0, slideshowButton, !prefersReducedMotion);
      });
    }
  }

  closeButton.addEventListener('click', () => dialog.close());
  previousButton.addEventListener('click', () => step(-1));
  nextButton.addEventListener('click', () => step(1));

  dialog.addEventListener('keydown', (event) => {
    if (visiblePhotos.length < 2) return;

    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      step(event.key === 'ArrowLeft' ? -1 : 1);
    }
  });

  dialog.addEventListener('close', () => {
    setPlaying(false);
    if (opener?.isConnected) opener.focus();
  });
}

function initializeGallery(gallery) {
  const tiles = [...gallery.querySelectorAll('.gallery-tile')];
  if (tiles.length === 0) return;

  const filters = [...gallery.querySelectorAll('[data-gallery-filter]')];
  const slideshowButton = gallery.querySelector('[data-gallery-slideshow]');
  const results = gallery.querySelector('#gallery-results');
  let activeFilter = 'all';

  function getMatches() {
    return activeFilter === 'all'
      ? tiles
      : tiles.filter((tile) => tile.dataset.galleryCategory === activeFilter);
  }

  function updateGallery() {
    const matches = getMatches();
    const visible = new Set(matches);

    for (const tile of tiles) tile.hidden = !visible.has(tile);
    for (const control of filters) control.setAttribute('aria-pressed', String(control.dataset.galleryFilter === activeFilter));

    if (slideshowButton) slideshowButton.disabled = matches.length === 0;
    if (results) {
      const noun = matches.length === 1 ? 'photo' : 'photos';
      results.textContent = `Showing ${matches.length} ${noun}.`;
    }
  }

  for (const control of filters) {
    control.addEventListener('click', () => {
      activeFilter = control.dataset.galleryFilter;
      updateGallery();
    });
  }

  initializeGalleryLightbox(gallery, tiles, getMatches);
  updateGallery();
  gallery.classList.add('gallery-enhanced');
}

const showcaseGallery = document.querySelector('[data-gallery]');
if (showcaseGallery) initializeGallery(showcaseGallery);

const serviceVideos = document.querySelectorAll('video.service-video');
for (const video of serviceVideos) {
  video.addEventListener('play', () => {
    for (const otherVideo of serviceVideos) {
      if (otherVideo !== video && !otherVideo.paused) otherVideo.pause();
    }
  });
}
