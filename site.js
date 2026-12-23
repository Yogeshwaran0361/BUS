const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#primary-nav');

if (menuToggle && navigation) {
  const desktop = window.matchMedia('(min-width: 1025px)');

  function setMenuOpen(open) {
    menuToggle.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('menu-open', open);
  }

  menuToggle.addEventListener('click', () => {
    const open = menuToggle.getAttribute('aria-expanded') !== 'true';
    setMenuOpen(open);
    if (open) navigation.querySelector('a')?.focus();
  });

// The hero CTA opens the film section and starts the full video immediately.
document.addEventListener('DOMContentLoaded', () => {
  const watch = document.querySelector('#watch-film');
  const film = document.querySelector('.home-film-player');
  if (!watch || !film) return;
  watch.addEventListener('click', () => {
    window.requestAnimationFrame(() => {
      film.scrollIntoView({ behavior: 'smooth', block: 'center' });
      const play = film.play();
      if (play && typeof play.catch === 'function') play.catch(() => {});
    });
  });
});

  navigation.addEventListener('click', (event) => {
    if (event.target.closest('a[href^="#"]')) setMenuOpen(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
      setMenuOpen(false);
      menuToggle.focus();
    }
  });

  desktop.addEventListener('change', (event) => {
    if (event.matches) setMenuOpen(false);
  });
}

const filterButtons = document.querySelectorAll('.fleet-filters button[data-filter]');
const fleetCards = document.querySelectorAll('#fleet-grid .fleet-card');
const fleetStatus = document.querySelector('#fleet-status');

for (const button of filterButtons) {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;

    for (const control of filterButtons) {
      control.setAttribute('aria-pressed', String(control === button));
    }

    let shown = 0;
    for (const card of fleetCards) {
      const visible = filter === 'all' || card.dataset.category === filter;
      card.hidden = !visible;
      if (visible) shown += 1;
    }

    if (fleetStatus) {
      const label = shown === 1 ? 'vehicle category' : 'vehicle categories';
      const count = filter === 'all' ? `All ${shown}` : String(shown);
      fleetStatus.textContent = `${count} ${label} shown.`;
    }
  });
}

const coverage = document.querySelector('[data-coverage]');

if (coverage) {
  const coverageButtons = coverage.querySelectorAll('[data-coverage-select]');
  const coveragePanels = coverage.querySelectorAll('[data-coverage-panel]');

  function selectCoverage(selected) {
    for (const button of coverageButtons) {
      button.setAttribute('aria-pressed', String(button === selected));
    }
    for (const panel of coveragePanels) {
      panel.hidden = panel.dataset.coveragePanel !== selected.dataset.coverageSelect;
    }
  }

  for (const button of coverageButtons) {
    button.addEventListener('click', () => selectCoverage(button));
  }
  if (coverageButtons.length > 0) selectCoverage(coverageButtons[0]);
}

const passengerCount = document.querySelector('#passenger-count');
const passengerValue = document.querySelector('#passenger-value');
const seatRecommendation = document.querySelector('#seat-recommendation');

if (passengerCount && passengerValue && seatRecommendation) {
  const vehicleOptions = Array.from(document.querySelectorAll('[data-seat-options]')).flatMap((card) => {
    const name = card.querySelector('h3').textContent.trim();
    return card.dataset.seatOptions.split(' ').map((capacity) => ({ capacity: Number(capacity), name }));
  });
  vehicleOptions.sort((first, second) => first.capacity - second.capacity);

  function suggestSeating() {
    const passengers = passengerCount.valueAsNumber;
    const option = vehicleOptions.find(({ capacity }) => capacity >= passengers);
    passengerValue.textContent = passengers;
    seatRecommendation.value = option ? `${option.capacity} seats · ${option.name}` : 'Ask about arranging multiple vehicles';

    fleetCards.forEach((card) => {
      card.classList.remove('seat-match');
      card.removeAttribute('aria-current');
    });
    if (option) {
      const matchingCard = Array.from(document.querySelectorAll('#fleet-grid [data-seat-options]')).find((card) =>
        card.dataset.seatOptions.split(' ').map(Number).includes(option.capacity),
      );
      if (matchingCard) {
        matchingCard.classList.add('seat-match');
        matchingCard.setAttribute('aria-current', 'true');
        seatRecommendation.dataset.matchId = matchingCard.id || '';
      }
    }
  }

  passengerCount.addEventListener('input', suggestSeating);
  passengerCount.addEventListener('change', () => {
    const matchingCard = document.querySelector('#fleet-grid .seat-match');
    if (matchingCard) matchingCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
  suggestSeating();
}

document.documentElement.classList.add('has-js');
