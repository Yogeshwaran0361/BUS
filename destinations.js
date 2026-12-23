(() => {
  const districtStyles = document.createElement('link');
  districtStyles.rel = 'stylesheet';
  districtStyles.href = 'district.css';
  document.head.appendChild(districtStyles);
  const cards = [...document.querySelectorAll('[data-destination]')];
  const filters = [...document.querySelectorAll('[data-destination-filter]')];
  const search = document.querySelector('#destination-search');
  const result = document.querySelector('#destination-results');
  const empty = document.querySelector('.destination-empty');
  if (!cards.length) return;

  const localImages = { madurai: 'assets/destinations/madurai.jpg', kanyakumari: 'assets/destinations/kanyakumari.jpg', yercaud: 'assets/destinations/yercaud.jpg', hogenakkal: 'assets/destinations/hogenakkal.jpg', coonoor: 'assets/destinations/coonoor.jpg', chidambaram: 'assets/destinations/chidambaram.jpg' };
  Object.entries(localImages).forEach(([id, src]) => document.querySelector(`#${id} img`)?.setAttribute('src', src));

  const districtDestinations = [
    ['Ariyalur', 'Gangaikonda Cholapuram', 'temples'], ['Chengalpattu', 'Mamallapuram & Vedanthangal', 'coast'], ['Chennai', 'Marina Beach & Mylapore', 'coast'], ['Coimbatore', 'Adiyogi & Valparai', 'nature'], ['Cuddalore', 'Chidambaram & Pichavaram', 'temples'], ['Dharmapuri', 'Hogenakkal Falls', 'nature'], ['Dindigul', 'Kodaikanal & Palani', 'hills'], ['Erode', 'Sathyamangalam & Bhavanisagar', 'nature'], ['Kallakurichi', 'Kalvarayan Hills', 'hills'], ['Kancheepuram', 'Kamakshi & Ekambareswarar temples', 'temples'], ['Karur', 'Mayanur & Amaravathi', 'nature'], ['Krishnagiri', 'Krishnagiri Dam', 'nature'], ['Madurai', 'Meenakshi Amman Temple', 'temples'], ['Mayiladuthurai', 'Poompuhar & temple towns', 'coast'], ['Nagapattinam', 'Velankanni & Kodiakkarai', 'coast'], ['Kanniyakumari', 'Vivekananda Rock & sunset coast', 'coast'], ['Namakkal', 'Kolli Hills & Namakkal Fort', 'hills'], ['Perambalur', 'Ranjankudi Fort', 'temples'], ['Pudukkottai', 'Sittanavasal & Chettinad edge', 'temples'], ['Ramanathapuram', 'Rameswaram & Dhanushkodi', 'coast'], ['Ranipet', 'Arcot heritage', 'temples'], ['Salem', 'Yercaud Lake', 'hills'], ['Sivaganga', 'Karaikudi Chettinad', 'temples'], ['Tenkasi', 'Courtallam Falls', 'nature'], ['Thanjavur', 'Brihadisvara Temple', 'temples'], ['Theni', 'Megamalai & Vaigai Dam', 'hills'], ['Thoothukudi', 'Tiruchendur coast', 'coast'], ['Tiruchirappalli', 'Rockfort & Srirangam', 'temples'], ['Tirunelveli', 'Nellaiappar & Manimuthar', 'temples'], ['Tirupathur', 'Yelagiri Hills', 'hills'], ['Tiruppur', 'Avinashi & Amaravathi', 'nature'], ['Tiruvallur', 'Pulicat Lake', 'coast'], ['Tiruvannamalai', 'Arunachaleswarar Temple', 'temples'], ['Tiruvarur', 'Thyagaraja Temple', 'temples'], ['Vellore', 'Vellore Fort & Golden Temple', 'temples'], ['Viluppuram', 'Gingee Fort', 'temples'], ['Virudhunagar', 'Srivilliputhur & Grizzled Squirrel Sanctuary', 'nature'], ['The Nilgiris', 'Ooty, Coonoor & Avalanche', 'hills'],
  ];
  const alignedCoordinates = {
    Ariyalur: [44.7, 49.3], Chengalpattu: [67.6, 33.2], Chennai: [73.8, 20.5], Coimbatore: [19.6, 68.3], Cuddalore: [59.2, 41.9],
    Dharmapuri: [39.1, 30.7], Dindigul: [39.0, 78.6], Erode: [27.9, 47.7], Kallakurichi: [53.5, 51.9], Kancheepuram: [60.6, 26.9],
    Karur: [33.5, 60.7], Krishnagiri: [31.0, 20.6], Madurai: [42.5, 84.0], Mayiladuthurai: [63.4, 47.0], Nagapattinam: [69.0, 58.3],
    Kanniyakumari: [42.0, 99.0], Namakkal: [34.0, 45.6], Perambalur: [42.9, 55.8], Pudukkottai: [52.0, 80.8], Ramanathapuram: [58.0, 91.0],
    Ranipet: [58.0, 15.7], Salem: [37.1, 37.0], Sivaganga: [48.0, 90.8], Tenkasi: [28.0, 95.0], Thanjavur: [54.4, 63.3],
    Theni: [33.5, 94.7], Thoothukudi: [58.0, 96.0], Tiruchirappalli: [42.1, 64.5], Tirunelveli: [41.0, 98.0], Tirupathur: [45.0, 9.3],
    Tiruppur: [25.1, 58.4], Tiruvallur: [71.5, 9.3], Tiruvannamalai: [47.5, 38.1], Tiruvarur: [60.2, 54.9], Vellore: [51.7, 15.7],
    Viluppuram: [55.1, 36.9], Virudhunagar: [40.0, 90.0], 'The Nilgiris': [11.2, 30.7]
  };
  const directory = document.querySelector('.destination-directory');
  if (directory && !document.querySelector('.district-directory')) {
    const section = document.createElement('section');
    section.className = 'district-directory';
    section.innerHTML = `<div class="container"><div class="district-directory-head"><p class="eyebrow">Tamil Nadu, district by district</p><h2>Every district.<br><em>Your own route.</em></h2><p class="district-disclaimer">The places shown here are reference ideas only. You can ask us to build a package to any place you choose, with a vehicle, stay and meals arranged around your plan.</p></div><div class="district-grid">${districtDestinations.map(([district, place, type]) => `<article class="district-card"><span>${district}</span><strong>${place}</strong><small>${type}</small></article>`).join('')}</div></div>`;
    directory.after(section);
  }

  const mapPoints = [
    ['Ariyalur', 'Gangaikonda Cholapuram', 'temples', 48, 40], ['Chengalpattu', 'Mamallapuram & Vedanthangal', 'coast', 74, 27], ['Chennai', 'Marina Beach & Mylapore', 'coast', 79, 17], ['Coimbatore', 'Adiyogi & Valparai', 'nature', 22, 55], ['Cuddalore', 'Chidambaram & Pichavaram', 'temples', 64, 34], ['Dharmapuri', 'Hogenakkal Falls', 'nature', 43, 25], ['Dindigul', 'Kodaikanal & Palani', 'hills', 42, 63], ['Erode', 'Sathyamangalam & Bhavanisagar', 'nature', 29, 39], ['Kallakurichi', 'Kalvarayan Hills', 'hills', 57, 42], ['Kancheepuram', 'Kamakshi & Ekambareswarar temples', 'temples', 67, 22], ['Karur', 'Mayanur & Amaravathi', 'nature', 35, 49], ['Krishnagiri', 'Krishnagiri Dam', 'nature', 34, 17], ['Madurai', 'Meenakshi Amman Temple', 'temples', 48, 72], ['Mayiladuthurai', 'Poompuhar & temple towns', 'coast', 70, 38], ['Nagapattinam', 'Velankanni & Kodiakkarai', 'coast', 76, 47], ['Kanniyakumari', 'Vivekananda Rock & sunset coast', 'coast', 46, 96], ['Namakkal', 'Kolli Hills & Namakkal Fort', 'hills', 37, 37], ['Perambalur', 'Ranjankudi Fort', 'temples', 47, 45], ['Pudukkottai', 'Sittanavasal & Chettinad edge', 'temples', 57, 65], ['Ramanathapuram', 'Rameswaram & Dhanushkodi', 'coast', 67, 82], ['Ranipet', 'Arcot heritage', 'temples', 61, 13], ['Salem', 'Yercaud Lake', 'hills', 39, 30], ['Sivaganga', 'Karaikudi Chettinad', 'temples', 52, 73], ['Tenkasi', 'Courtallam Falls', 'nature', 26, 82], ['Thanjavur', 'Brihadisvara Temple', 'temples', 59, 51], ['Theni', 'Megamalai & Vaigai Dam', 'hills', 35, 76], ['Thoothukudi', 'Tiruchendur coast', 'coast', 64, 75], ['Tiruchirappalli', 'Rockfort & Srirangam', 'temples', 47, 52], ['Tirunelveli', 'Nellaiappar & Manimuthar', 'temples', 39, 87], ['Tirupathur', 'Yelagiri Hills', 'hills', 49, 8], ['Tiruppur', 'Avinashi & Amaravathi', 'nature', 27, 47], ['Tiruvallur', 'Pulicat Lake', 'coast', 77, 8], ['Tiruvannamalai', 'Arunachaleswarar Temple', 'temples', 53, 31], ['Tiruvarur', 'Thyagaraja Temple', 'temples', 65, 44], ['Vellore', 'Vellore Fort & Golden Temple', 'temples', 55, 13], ['Viluppuram', 'Gingee Fort', 'temples', 60, 30], ['Virudhunagar', 'Srivilliputhur & Grizzled Squirrel Sanctuary', 'nature', 37, 82], ['The Nilgiris', 'Ooty, Coonoor & Avalanche', 'hills', 13, 25]
  ];
  const alignedMapPoints = mapPoints;
  const districtDirectory = document.querySelector('.district-directory');
  if (districtDirectory && !document.querySelector('.tamil-map-section')) {
    const mapSection = document.createElement('section');
    mapSection.className = 'tamil-map-section';
    mapSection.id = 'tamil-map';
    mapSection.innerHTML = '<div class="container"><div class="tamil-map-heading"><div><p class="eyebrow">Interactive travel map</p><h2>Tamil Nadu, <em>marked for you.</em></h2><p>Touch any district marker to see the signature place, a route idea and the arrangements we can build around it.</p></div><div class="tamil-map-legend"><span><i class="map-dot hills"></i>Hills</span><span><i class="map-dot coast"></i>Coast</span><span><i class="map-dot temples"></i>Temple</span><span><i class="map-dot nature"></i>Nature</span></div></div><div class="tamil-map-layout"><div class="tamil-map-stage" aria-label="Interactive Tamil Nadu destination map"><img class="tamil-map-reference" src="https://www.bragitoff.com/wp-content/uploads/2015/12/tamil-nadu.png" alt="Tamil Nadu district map with district names"><svg viewBox="0 0 420 650" role="img" aria-label="Stylised map of Tamil Nadu"><defs><linearGradient id="map-land" x1="0" x2="1" y1="0" y2="1"><stop stop-color="#f3cc7b"/><stop offset="1" stop-color="#d98250"/></linearGradient><filter id="map-shadow"><feDropShadow dx="0" dy="8" stdDeviation="7" flood-opacity=".22"/></filter></defs><path class="tamil-map-land" filter="url(#map-shadow)" d="M175 18 238 29 285 64 332 89 359 130 350 170 374 216 361 263 386 312 365 351 369 399 340 448 314 497 291 553 254 626 219 603 201 552 181 517 166 476 143 444 130 402 111 365 89 327 75 281 54 240 65 200 82 158 100 119 126 83 144 45Z"/></svg>' + mapPoints.map(([district, place, type, x, y]) => '<button class="tamil-map-pin ' + type + '" type="button" style="--x:' + x + '%;--y:' + y + '%" data-map-district="' + district + '" data-map-place="' + place + '" data-map-type="' + type + '" aria-label="' + district + ' district"><span class="map-pin-dot"></span><span class="map-pin-label">' + district + '</span></button>').join('') + '</div><aside class="tamil-map-info"><p class="eyebrow">Selected district</p><h3 class="tamil-map-info-title">Choose a marker</h3><p class="tamil-map-info-place">Explore the map to begin.</p><p class="tamil-map-info-copy">Every marker is a reference idea. We can build a custom package to any place you choose with vehicle, stay, meals and local transfers.</p><button class="button button-gold tamil-map-info-action" type="button" disabled>View full details</button></aside></div></div>';
    [...mapSection.querySelectorAll('.tamil-map-pin')].forEach((pin, index) => {
      const point = alignedMapPoints[index];
      if (point) {
        pin.style.setProperty('--x', point[3] + '%');
        pin.style.setProperty('--y', point[4] + '%');
      }
    });
    districtDirectory.after(mapSection);
    const mapInfoTitle = mapSection.querySelector('.tamil-map-info-title');
    const mapInfoPlace = mapSection.querySelector('.tamil-map-info-place');
    const mapInfoCopy = mapSection.querySelector('.tamil-map-info-copy');
    const mapInfoAction = mapSection.querySelector('.tamil-map-info-action');
    const mapPins = [...mapSection.querySelectorAll('.tamil-map-pin')];
    let selectedPin;
    const mapImage = { hills: 'assets/destinations/ooty.webp', coast: 'assets/destinations/mamallapuram.webp', temples: 'assets/destinations/tiruvannamalai.webp', nature: 'assets/destinations/adiyogi.webp' };
    const mapImageByDistrict = { Ariyalur: 'assets/destinations/thanjavur.webp', Chengalpattu: 'assets/destinations/mamallapuram.webp', Chennai: 'assets/destinations/chennai.webp', Coimbatore: 'assets/destinations/adiyogi.webp', Cuddalore: 'assets/destinations/chidambaram.jpg', Dharmapuri: 'assets/destinations/hogenakkal.jpg', Dindigul: 'assets/destinations/kodaikanal.webp', Erode: 'assets/destinations/yercaud.jpg', Kallakurichi: 'assets/destinations/tiruvannamalai.webp', Kancheepuram: 'assets/destinations/tiruvannamalai.webp', Karur: 'assets/destinations/thanjavur.webp', Krishnagiri: 'assets/destinations/yercaud.jpg', Madurai: 'assets/destinations/madurai.jpg', Mayiladuthurai: 'assets/destinations/chidambaram.jpg', Nagapattinam: 'assets/destinations/tiruchendur.webp', Kanniyakumari: 'assets/destinations/kanyakumari.jpg', Namakkal: 'assets/destinations/yercaud.jpg', Perambalur: 'assets/destinations/thanjavur.webp', Pudukkottai: 'assets/destinations/thanjavur.webp', Ramanathapuram: 'assets/destinations/rameswaram.webp', Ranipet: 'assets/destinations/chennai.webp', Salem: 'assets/destinations/yercaud.jpg', Sivaganga: 'assets/destinations/madurai.jpg', Tenkasi: 'assets/destinations/hogenakkal.jpg', Thanjavur: 'assets/destinations/thanjavur.webp', Theni: 'assets/destinations/kodaikanal.webp', Thoothukudi: 'assets/destinations/tiruchendur.webp', Tiruchirappalli: 'assets/destinations/thanjavur.webp', Tirunelveli: 'assets/destinations/tiruchendur.webp', Tirupathur: 'assets/destinations/yercaud.jpg', Tiruppur: 'assets/destinations/adiyogi.webp', Tiruvallur: 'assets/destinations/chennai.webp', Tiruvannamalai: 'assets/destinations/tiruvannamalai.webp', Tiruvarur: 'assets/destinations/thiruvarur.webp', Vellore: 'assets/destinations/chennai.webp', Viluppuram: 'assets/destinations/tiruvannamalai.webp', Virudhunagar: 'assets/destinations/madurai.jpg', 'The Nilgiris': 'assets/destinations/ooty.webp' };
    const mapCardIds = { Chennai: 'chennai', Coimbatore: 'adiyogi', Cuddalore: 'chidambaram', Dharmapuri: 'hogenakkal', Dindigul: 'kodaikanal', Kancheepuram: 'tiruvannamalai', Madurai: 'madurai', Nagapattinam: 'tiruchendur', Ramanathapuram: 'rameswaram', Salem: 'yercaud', Thanjavur: 'thanjavur', Thoothukudi: 'tiruchendur', Tiruvannamalai: 'tiruvannamalai', Tiruvarur: 'thiruvarur', 'The Nilgiris': 'ooty', Kanniyakumari: 'kanyakumari' };
    const mapCopy = (district, place, type) => 'Best known for: ' + place + '.\\\\nTravel style: a ' + type + ' route designed around your group and available time.\\\\nWe arrange: vehicle, stay, meals, local transfers and a flexible sightseeing plan.';
    const showMapDetails = pin => {
      selectedPin?.classList.remove('is-selected');
      selectedPin = pin;
      pin.classList.add('is-selected');
      mapInfoTitle.textContent = pin.dataset.mapDistrict;
      mapInfoPlace.textContent = pin.dataset.mapPlace;
      mapInfoCopy.textContent = 'A highlighted ' + pin.dataset.mapType + ' stop. Tap “View full details” for the photo, route notes and arrangements.';
      mapInfoAction.disabled = false;
      mapInfoAction.onclick = () => {
        if (!detailDialog) return;
        const sourceCard = cards.find(card => card.id === mapCardIds[pin.dataset.mapDistrict]);
        detailTitle.textContent = sourceCard?.querySelector('h3')?.textContent.trim() || pin.dataset.mapDistrict;
        detailLocation.textContent = pin.dataset.mapType + ' · Tamil Nadu';
        detailImage.src = sourceCard?.querySelector('img')?.currentSrc || sourceCard?.querySelector('img')?.src || mapImageByDistrict[pin.dataset.mapDistrict] || mapImage[pin.dataset.mapType];
        detailImage.alt = pin.dataset.mapPlace;
        detailCopy.textContent = '';
        clearInterval(detailTimer);
        detailDialog.showModal();
        const text = (sourceCard ? destinationDetails[sourceCard.id] : mapCopy(pin.dataset.mapDistrict, pin.dataset.mapPlace, pin.dataset.mapType)).replace(/\\\\n/g, '\\n');
        let index = 0;
        detailTimer = window.setInterval(() => { detailCopy.textContent += text[index++] || ''; if (index > text.length) clearInterval(detailTimer); }, 18);
      };
    };
    mapPins.forEach(pin => pin.addEventListener('click', () => showMapDetails(pin)));
  }

  const mapHost = document.querySelector('.tamil-map-section');
  if (mapHost && !document.querySelector('.grand-route-section')) {
    const routeSection = document.createElement('section');
    routeSection.className = 'grand-route-section';
    routeSection.innerHTML = '<div class="container"><div class="grand-route-head"><div><p class="eyebrow">The Tamil Nadu grand route</p><h2>Chennai to Kanyakumari.<br><em>One moving story.</em></h2><p>Our coach traces the full state from the capital to the southern tip, passing every district in sequence. Tap a stop to highlight it on the route.</p></div><div class="grand-route-badge"><span class="grand-route-live"></span>Route in motion</div></div><div class="grand-route-track"><div class="grand-route-road"></div><div class="grand-route-progress"></div><img class="grand-route-bus" src="assets/coach.webp" alt="Varman Creations tour coach travelling across Tamil Nadu"><div class="grand-route-start">Chennai</div><div class="grand-route-end">Kanyakumari</div></div><div class="grand-route-stops"></div></div>';
    const routeOrder = ['Chennai', 'Chengalpattu', 'Kancheepuram', 'Tiruvallur', 'Ranipet', 'Vellore', 'Tirupathur', 'Krishnagiri', 'Dharmapuri', 'Salem', 'Erode', 'Namakkal', 'Karur', 'Tiruppur', 'Coimbatore', 'The Nilgiris', 'Dindigul', 'Theni', 'Madurai', 'Sivaganga', 'Pudukkottai', 'Tiruchirappalli', 'Perambalur', 'Ariyalur', 'Thanjavur', 'Tiruvarur', 'Nagapattinam', 'Mayiladuthurai', 'Cuddalore', 'Viluppuram', 'Kallakurichi', 'Tiruvannamalai', 'Tenkasi', 'Virudhunagar', 'Tirunelveli', 'Thoothukudi', 'Ramanathapuram', 'Kanniyakumari'];
    const orderedPoints = routeOrder.map(name => mapPoints.find(point => point[0] === name)).filter(Boolean);
    const stops = routeSection.querySelector('.grand-route-stops');
    stops.innerHTML = orderedPoints.map(([district, place, type], index) => '<button class="grand-route-stop ' + type + '" type="button" data-route-index="' + index + '" data-route-district="' + district + '"><span class="grand-route-stop-dot"></span><span>' + district + '</span><small>' + place + '</small></button>').join('');
    mapHost.after(routeSection);
    const routeStops = [...routeSection.querySelectorAll('.grand-route-stop')];
    routeStops.forEach(stop => stop.addEventListener('click', () => {
      routeStops.forEach(item => item.classList.remove('is-current'));
      stop.classList.add('is-current');
      const mapPin = document.querySelector('.tamil-map-pin[data-map-district="' + stop.dataset.routeDistrict + '"]');
      mapPin?.click();
      mapHost.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }));
  }

  const detailDialog = document.querySelector('.destination-detail-dialog');
  const detailImage = detailDialog?.querySelector('.destination-detail-image');
  const detailTitle = detailDialog?.querySelector('#destination-detail-title');
  const detailLocation = detailDialog?.querySelector('.destination-detail-location span');
  const detailCopy = detailDialog?.querySelector('.destination-detail-typewriter');
  const detailClose = detailDialog?.querySelector('.destination-detail-close');
  let detailTimer;
  const destinationDetails = {
    ooty: 'Best for: tea gardens, Botanical Garden, Ooty Lake and cool-weather family time.\\nRoute plan: combine Coonoor or Avalanche for a relaxed Nilgiris circuit.\\nWe arrange: cars, Tempo Travellers, sightseeing transfers, resort stays and meal stops.',
    kodaikanal: 'Best for: Kodai Lake, Coakers Walk, Bryant Park and misty viewpoints.\\nRoute plan: a gentle two-night hill escape with local sightseeing.\\nWe arrange: hill-safe vehicles, hotels or resorts, and planned food breaks.',
    chennai: 'Best for: Marina Beach, Mylapore heritage, museums and city shopping.\\nRoute plan: pair Chennai with Mamallapuram for an East Coast weekend.\\nWe arrange: pick-ups, family cars, group transfers and restaurants.',
    mamallapuram: 'Best for: Shore Temple, Pancha Rathas, sculpture streets and the ECR coastline.\\nRoute plan: a sunrise-to-sunset day trip from Chennai or a coastal stay.\\nWe arrange: ECR transfers, local sightseeing, beachside stays and meals.',
    tiruvannamalai: 'Best for: Arunachaleswarar Temple, Girivalam and a peaceful temple-town stay.\\nRoute plan: add Gingee or Kanchipuram for a heritage circuit.\\nWe arrange: temple transport, stays and vegetarian meal stops.',
    palani: 'Best for: Dhandayuthapani Swamy hill shrine and a focused pilgrimage plan.\\nRoute plan: connect Palani with Kodaikanal or Madurai.\\nWe arrange: cars, vans or coaches with stays and meals.',
    tiruchendur: 'Best for: seashore Murugan temple, sunrise coast and a calm pilgrimage rhythm.\\nRoute plan: pair with Rameswaram or Tirunelveli.\\nWe arrange: long-distance vehicles, accommodation and route meals.',
    thiruvarur: 'Best for: Thyagaraja Temple, delta heritage and an unhurried cultural journey.\\nRoute plan: combine with Thanjavur, Chidambaram or Velankanni.\\nWe arrange: group transport, hotels and regional food breaks.',
    adiyogi: 'Best for: Adiyogi, Isha Yoga Center and the Velliangiri foothills near Coimbatore.\\nRoute plan: pair with Valparai or a Nilgiris transfer.\\nWe arrange: Coimbatore pick-ups, cars or vans, stays and meals.',
    rameswaram: 'Best for: Ramanathaswamy Temple, Pamban, Dhanushkodi and island coast views.\\nRoute plan: build a two- or three-day southern pilgrimage circuit.\\nWe arrange: coaches, hotels, temple transfers and meals.',
    thanjavur: 'Best for: Brihadisvara Temple, Chola history, museums and delta culture.\\nRoute plan: connect Thanjavur with Thiruvarur and Chidambaram.\\nWe arrange: heritage sightseeing, stays and group meals.',
    madurai: 'Best for: Meenakshi Amman Temple, old-city lanes, markets and local food.\\nRoute plan: use Madurai as the gateway to Palani, Rameswaram or Kanyakumari.\\nWe arrange: transfers, city sightseeing, hotels and meals.',
    kanyakumari: 'Best for: sunrise, sunset, Vivekananda Rock and the southern coastline.\\nRoute plan: make it the finale of a Madurai–Rameswaram–Kanyakumari circuit.\\nWe arrange: coaches, stays, sightseeing and planned breaks.',
    yercaud: 'Best for: Yercaud Lake, coffee country, Pagoda Point and quiet forest roads.\\nRoute plan: an easy two-day escape from Salem.\\nWe arrange: cars, vans, resort stays and a flexible sightseeing loop.',
    hogenakkal: 'Best for: Cauvery river scenery, seasonal falls and a refreshing nature day.\\nRoute plan: combine with Dharmapuri, Yercaud or a Bengaluru pick-up.\\nWe arrange: family vehicles, food stops and return transfers.',
    coonoor: 'Best for: tea estates, Sim’s Park, Lamb’s Rock and a quieter Nilgiris mood.\\nRoute plan: pair with Ooty for a complete hill-station experience.\\nWe arrange: hill-safe vehicles, transfers, resort stays and meals.',
    chidambaram: 'Best for: Nataraja Temple, Chidambaram heritage and Pichavaram mangroves.\\nRoute plan: combine temple history with a backwater boat outing.\\nWe arrange: temple circuits, local transfers, stays and group meals.'
  };
  function openDestination(card) {
    if (!detailDialog) return;
    const image = card.querySelector('img');
    detailTitle.textContent = card.querySelector('h3')?.textContent.trim() || card.id;
    detailLocation.textContent = card.querySelector('.destination-card-kicker')?.textContent.trim() || 'Tamil Nadu';
    detailImage.src = image?.currentSrc || image?.src || '';
    detailImage.alt = image?.alt || detailTitle.textContent;
    detailCopy.textContent = '';
    clearInterval(detailTimer);
    detailDialog.showModal();
    const text = destinationDetails[card.id] || 'Best for: a memorable Tamil Nadu day trip or multi-day circuit.\\nRoute plan: tell us your dates and group size and we will shape the route around you.\\nWe arrange: vehicles, stays, meals and local transfers.';
    const readableText = text.replace(/\\n/g, '\n');
    let index = 0;
    detailTimer = window.setInterval(() => {
      detailCopy.textContent += readableText[index++] || '';
      if (index > readableText.length) clearInterval(detailTimer);
    }, 18);
  }
  cards.forEach((card, index) => {
    card.tabIndex = 0;
    card.setAttribute('role', 'button');
    card.style.setProperty('--card-delay', `${Math.min(index * 45, 540)}ms`);
    card.addEventListener('click', () => openDestination(card));
    card.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); openDestination(card); }
    });
  });
  detailClose?.addEventListener('click', () => detailDialog.close());
  detailDialog?.addEventListener('click', event => { if (event.target === detailDialog) detailDialog.close(); });
  let active = 'all';
  const apply = () => {
    const query = (search?.value || '').trim().toLowerCase();
    let visible = 0;
    cards.forEach(card => {
      const matchesFilter = active === 'all' || card.dataset.destination === active;
      const haystack = `${card.id} ${card.dataset.destinationKeywords || ''} ${card.textContent}`.toLowerCase();
      const matchesSearch = !query || haystack.includes(query);
      const show = matchesFilter && matchesSearch;
      card.hidden = !show;
      if (show) visible += 1;
    });
    if (result) result.textContent = `${visible} ${visible === 1 ? 'place' : 'places'} in the guide`;
    if (empty) empty.hidden = visible !== 0;
  };
  filters.forEach(button => button.addEventListener('click', () => {
    active = button.dataset.destinationFilter;
    filters.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    apply();
  }));
  search?.addEventListener('input', apply);
  apply();
})();
