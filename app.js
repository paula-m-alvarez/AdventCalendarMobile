const STORAGE_KEY = 'advent_movies_calendar_v2';
const DAY_MS = 24 * 60 * 60 * 1000;

// EDITÁ ESTA LISTA CON TUS 14 PELÍCULAS, SUS PÓSTERS Y LAS IMÁGENES DE CADA CAJA
const MOVIES = [
  // --- SEMANA 1: NAVIDAD (Días 1 al 7) ---
  {
    day: 1,
    phase: 'Navidad',
    boxColor: 'box-yellow',
    cover: 'assets/covers/caja-01.png',
    fallbackSvg: 'cocoa',
    titleEs: 'Mi Pobre Angelito',
    titleEn: 'Home Alone',
    poster: 'assets/posters/dia-01.jpg'
  },
  {
    day: 2,
    phase: 'Navidad',
    boxColor: 'box-green',
    cover: 'assets/covers/caja-02.png',
    fallbackSvg: 'sweater',
    titleEs: 'El Descanso',
    titleEn: 'The Holiday',
    poster: 'assets/posters/dia-02.jpg'
  },
  {
    day: 3,
    phase: 'Navidad',
    boxColor: 'box-pink',
    cover: 'assets/covers/caja-03.png',
    fallbackSvg: 'snowman',
    titleEs: 'Klaus',
    titleEn: 'Klaus',
    poster: 'assets/posters/dia-03.jpg'
  },
  {
    day: 4,
    phase: 'Navidad',
    boxColor: 'box-red',
    cover: 'assets/covers/caja-04.png',
    fallbackSvg: 'carTree',
    titleEs: 'El Grinch',
    titleEn: 'How the Grinch Stole Christmas',
    poster: 'assets/posters/dia-04.jpg'
  },
  {
    day: 5,
    phase: 'Navidad',
    boxColor: 'box-yellow',
    cover: 'assets/covers/caja-05.png',
    fallbackSvg: 'reindeer',
    titleEs: 'Realmente Amor',
    titleEn: 'Love Actually',
    poster: 'assets/posters/dia-05.jpg'
  },
  {
    day: 6,
    phase: 'Navidad',
    boxColor: 'box-green',
    cover: 'assets/covers/caja-06.png',
    fallbackSvg: 'mittens',
    titleEs: 'El Expreso Polar',
    titleEn: 'The Polar Express',
    poster: 'assets/posters/dia-06.jpg'
  },
  {
    day: 7,
    phase: 'Navidad',
    boxColor: 'box-red',
    cover: 'assets/covers/caja-07.png',
    fallbackSvg: 'santa',
    titleEs: 'Crónicas de Navidad',
    titleEn: 'The Christmas Chronicles',
    poster: 'assets/posters/dia-07.jpg'
  },

  // --- SEMANA 2: AÑO NUEVO (Días 8 al 14) ---
  {
    day: 8,
    phase: 'Año Nuevo',
    boxColor: 'box-red',
    cover: 'assets/covers/caja-08.png',
    fallbackSvg: 'champagne',
    titleEs: 'Año Nuevo',
    titleEn: "New Year's Eve",
    poster: 'assets/posters/dia-08.jpg'
  },
  {
    day: 9,
    phase: 'Año Nuevo',
    boxColor: 'box-yellow',
    cover: 'assets/covers/caja-09.png',
    fallbackSvg: 'clock',
    titleEs: 'Cuando Harry Conoció a Sally',
    titleEn: 'When Harry Met Sally...',
    poster: 'assets/posters/dia-09.jpg'
  },
  {
    day: 10,
    phase: 'Año Nuevo',
    boxColor: 'box-green',
    cover: 'assets/covers/caja-10.png',
    fallbackSvg: 'gift',
    titleEs: 'El Diario de Bridget Jones',
    titleEn: "Bridget Jones's Diary",
    poster: 'assets/posters/dia-10.jpg'
  },
  {
    day: 11,
    phase: 'Año Nuevo',
    boxColor: 'box-pink',
    cover: 'assets/covers/caja-11.png',
    fallbackSvg: 'gingerbread',
    titleEs: 'Cuestión de Tiempo',
    titleEn: 'About Time',
    poster: 'assets/posters/dia-11.jpg'
  },
  {
    day: 12,
    phase: 'Año Nuevo',
    boxColor: 'box-yellow',
    cover: 'assets/covers/caja-12.png',
    fallbackSvg: 'fireworks',
    titleEs: 'El Gran Gatsby',
    titleEn: 'The Great Gatsby',
    poster: 'assets/posters/dia-12.jpg'
  },
  {
    day: 13,
    phase: 'Año Nuevo',
    boxColor: 'box-red',
    cover: 'assets/covers/caja-13.png',
    fallbackSvg: 'candyCane',
    titleEs: 'Forrest Gump',
    titleEn: 'Forrest Gump',
    poster: 'assets/posters/dia-13.jpg'
  },
  {
    day: 14,
    phase: 'Año Nuevo',
    boxColor: 'box-green',
    cover: 'assets/covers/caja-14.png',
    fallbackSvg: 'starSparkle',
    titleEs: 'La La Land',
    titleEn: 'La La Land',
    poster: 'assets/posters/dia-14.jpg'
  }
];

// Ilustraciones SVG de respaldo estilo vintage (se muestran hasta que agregues tus imágenes en assets/covers/)
const FALLBACK_SVGS = {
  cocoa: `<svg viewBox="0 0 80 80"><rect x="20" y="32" width="36" height="32" rx="6" fill="#1b6b63"/><path d="M56 38h7a6 6 0 0 1 0 12h-7" fill="none" stroke="#1b6b63" stroke-width="5"/><ellipse cx="38" cy="32" rx="18" ry="5" fill="#fff"/><circle cx="38" cy="48" r="7" fill="none" stroke="#fff" stroke-width="1.8" stroke-dasharray="3 2"/></svg>`,
  sweater: `<svg viewBox="0 0 80 80"><path d="M24 22l16-6 16 6 12 16-8 7-6-8v27H26V37l-6 8-8-7z" fill="#c81d37"/><path d="M26 42h28M26 50h28" stroke="#fbe69e" stroke-width="3" stroke-dasharray="4 3"/></svg>`,
  snowman: `<svg viewBox="0 0 80 80"><circle cx="40" cy="54" r="15" fill="#fff"/><circle cx="40" cy="33" r="11" fill="#fff"/><path d="M30 24h20l-4-10H34z" fill="#c81d37"/><circle cx="37" cy="31" r="1.5" fill="#222"/><circle cx="43" cy="31" r="1.5" fill="#222"/><polygon points="40,33 48,35 40,37" fill="#f97316"/><rect x="31" y="41" width="18" height="4" rx="2" fill="#1b6b63"/></svg>`,
  carTree: `<svg viewBox="0 0 80 80"><polygon points="40,14 24,34 56,34" fill="#2f6f3e"/><polygon points="40,22 20,42 60,42" fill="#2f6f3e"/><rect x="16" y="44" width="48" height="14" rx="6" fill="#fbe69e"/><circle cx="26" cy="60" r="6" fill="#1e293b"/><circle cx="54" cy="60" r="6" fill="#1e293b"/></svg>`,
  reindeer: `<svg viewBox="0 0 80 80"><path d="M28 24l-6-12M25 18l-6 2M52 24l6-12M55 18l6 2" stroke="#7c4a27" stroke-width="3" stroke-linecap="round"/><circle cx="40" cy="44" r="17" fill="#b47849"/><circle cx="34" cy="41" r="2" fill="#222"/><circle cx="46" cy="41" r="2" fill="#222"/><circle cx="40" cy="48" r="4" fill="#c81d37"/></svg>`,
  mittens: `<svg viewBox="0 0 80 80"><path d="M22 18L40 30L58 18" fill="none" stroke="#fbe69e" stroke-width="2"/><rect x="16" y="32" width="18" height="28" rx="9" fill="#c81d37"/><rect x="46" y="32" width="18" height="28" rx="9" fill="#c81d37"/><rect x="16" y="32" width="18" height="6" rx="2" fill="#fff"/><rect x="46" y="32" width="18" height="6" rx="2" fill="#fff"/></svg>`,
  santa: `<svg viewBox="0 0 80 80"><circle cx="40" cy="42" r="16" fill="#fed7aa"/><path d="M24 44c0 12 32 12 32 0 0 18-32 18-32 0z" fill="#fff"/><polygon points="24,34 40,12 56,34" fill="#c81d37"/><circle cx="40" cy="12" r="4" fill="#fff"/><circle cx="35" cy="39" r="1.8" fill="#222"/><circle cx="45" cy="39" r="1.8" fill="#222"/></svg>`,
  champagne: `<svg viewBox="0 0 80 80"><polygon points="24,20 36,20 33,42 27,42" fill="#fbe69e"/><line x1="30" y1="42" x2="30" y2="60" stroke="#fbe69e" stroke-width="3"/><line x1="23" y1="60" x2="37" y2="60" stroke="#fbe69e" stroke-width="3"/><polygon points="44,20 56,20 53,42 47,42" fill="#fbe69e"/><line x1="50" y1="42" x2="50" y2="60" stroke="#fbe69e" stroke-width="3"/><line x1="43" y1="60" x2="57" y2="60" stroke="#fbe69e" stroke-width="3"/></svg>`,
  clock: `<svg viewBox="0 0 80 80"><circle cx="40" cy="40" r="22" fill="#fff" stroke="#9e1f32" stroke-width="4"/><line x1="40" y1="40" x2="40" y2="26" stroke="#222" stroke-width="3" stroke-linecap="round"/><line x1="40" y1="40" x2="50" y2="40" stroke="#9e1f32" stroke-width="3" stroke-linecap="round"/></svg>`,
  gift: `<svg viewBox="0 0 80 80"><rect x="20" y="30" width="40" height="32" rx="4" fill="#c81d37"/><rect x="17" y="24" width="46" height="8" rx="3" fill="#e11d48"/><rect x="37" y="24" width="6" height="38" fill="#fbe69e"/><path d="M40 24c-8-10-16-2-8 0M40 24c8-10 16-2 8 0" fill="none" stroke="#fbe69e" stroke-width="3"/></svg>`,
  gingerbread: `<svg viewBox="0 0 80 80"><circle cx="40" cy="24" r="10" fill="#b4652f"/><path d="M22 38h36v8H48v18h-6V52h-4v12h-6V46H22z" fill="#b4652f"/><circle cx="40" cy="41" r="2" fill="#fff"/><circle cx="40" cy="47" r="2" fill="#fff"/></svg>`,
  fireworks: `<svg viewBox="0 0 80 80"><g stroke="#9e1f32" stroke-width="3" stroke-linecap="round"><line x1="40" y1="16" x2="40" y2="64"/><line x1="16" y1="40" x2="64" y2="40"/><line x1="23" y1="23" x2="57" y2="57"/><line x1="57" y1="23" x2="23" y2="57"/></g><circle cx="40" cy="40" r="6" fill="#fbe69e"/></svg>`,
  candyCane: `<svg viewBox="0 0 80 80"><path d="M46 60V30a10 10 0 0 0-20 0v4" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/><path d="M46 60V30a10 10 0 0 0-20 0v4" fill="none" stroke="#fbe69e" stroke-width="8" stroke-dasharray="6 6" stroke-linecap="round"/></svg>`,
  starSparkle: `<svg viewBox="0 0 80 80"><polygon points="40,14 47,32 66,34 51,46 56,64 40,54 24,64 29,46 14,34 33,32" fill="#fbe69e"/></svg>`
};

function loadState() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw) return JSON.parse(raw);
  const initialState = { startTime: Date.now(), openedDays: [] };
  saveState(initialState);
  return initialState;
}

function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

let state = loadState();

function getUnlockedCount() {
  const elapsed = Math.max(0, Date.now() - state.startTime);
  return Math.min(14, Math.floor(elapsed / DAY_MS) + 1);
}

function updateTheme(unlockedCount) {
  const isNewYear = unlockedCount >= 8;
  document.body.classList.toggle('theme-newyear', isNewYear);
  document.body.classList.toggle('theme-christmas', !isNewYear);

  const badge = document.getElementById('phase-badge');
  const metaTheme = document.getElementById('theme-color-meta');

  if (isNewYear) {
    badge.textContent = '✨ Especial Año Nuevo';
    metaTheme.setAttribute('content', '#121524');
  } else {
    badge.textContent = '🎄 Especial Navidad';
    metaTheme.setAttribute('content', '#faf0e1');
  }
}

function renderCalendar() {
  const unlockedCount = getUnlockedCount();
  updateTheme(unlockedCount);

  const gridChristmas = document.getElementById('grid-christmas');
  const gridNewYear = document.getElementById('grid-newyear');
  gridChristmas.innerHTML = '';
  gridNewYear.innerHTML = '';

  MOVIES.forEach((movie) => {
    const isUnlocked = movie.day <= unlockedCount;
    const isOpened = state.openedDays.includes(movie.day);

    const card = document.createElement('button');
    card.type = 'button';
    card.className = `day-card ${movie.boxColor}`;

    let badgeHtml = '';

    if (!isUnlocked) {
      card.classList.add('locked');
      badgeHtml = `<span class="status-badge">🔒</span>`;
    } else if (isOpened) {
      card.classList.add('opened');
      badgeHtml = `<span class="status-badge">🎬 Vista</span>`;
    } else {
      card.classList.add('ready');
      badgeHtml = `<span class="status-badge">✨ ¡Abrir!</span>`;
    }

    card.innerHTML = `
      <span class="day-number">${movie.day}</span>
      <div class="box-art">
        <img src="${movie.cover}" alt="Día ${movie.day}" />
      </div>
      ${badgeHtml}
    `;

    // Si todavía no cargaste la imagen de la caja en assets/covers/, muestra la ilustración SVG
    const imgEl = card.querySelector('img');
    imgEl.onerror = () => {
      const artContainer = card.querySelector('.box-art');
      artContainer.innerHTML = FALLBACK_SVGS[movie.fallbackSvg] || FALLBACK_SVGS.gift;
    };

    if (isUnlocked) {
      card.addEventListener('click', () => openGift(movie, !isOpened));
    }

    if (movie.day <= 7) {
      gridChristmas.appendChild(card);
    } else {
      gridNewYear.appendChild(card);
    }
  });
}

function openGift(movie, isFirstOpen) {
  if (isFirstOpen) {
    state.openedDays.push(movie.day);
    saveState(state);
    renderCalendar();
    launchConfetti(movie.day >= 8);
  }

  const modal = document.getElementById('movie-modal');
  const tag = document.getElementById('modal-tag');
  const posterWrapper = document.getElementById('poster-wrapper');
  const posterImg = document.getElementById('modal-poster');
  const fallbackPath = document.getElementById('fallback-path');
  const titleEs = document.getElementById('modal-title-es');
  const titleEn = document.getElementById('modal-title-en');

  tag.textContent = `DÍA ${movie.day} • ${movie.phase.toUpperCase()}`;
  titleEs.textContent = movie.titleEs;
  titleEn.textContent = movie.titleEn;
  fallbackPath.textContent = movie.poster;

  posterWrapper.classList.remove('no-image');
  posterImg.onerror = () => posterWrapper.classList.add('no-image');
  posterImg.src = movie.poster;

  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
}

function closeModal() {
  const modal = document.getElementById('movie-modal');
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
}

function launchConfetti(isNewYear) {
  if (typeof confetti !== 'function') return;
  const colors = isNewYear
    ? ['#ffd166', '#ffffff', '#f4a261']
    : ['#9e1f32', '#536b33', '#fbe69e', '#f5b4b0'];

  confetti({
    particleCount: 80,
    spread: 65,
    origin: { y: 0.65 },
    colors
  });
}

function updateCountdown() {
  const unlockedCount = getUnlockedCount();
  const timerEl = document.getElementById('countdown-timer');
  const labelEl = document.getElementById('countdown-label');

  if (unlockedCount >= 14) {
    labelEl.textContent = '🎉 ¡Desbloqueaste las 14 películas!';
    timerEl.textContent = '';
    return;
  }

  const nextUnlockTime = state.startTime + unlockedCount * DAY_MS;
  const remaining = Math.max(0, nextUnlockTime - Date.now());

  if (remaining === 0) {
    renderCalendar();
    return;
  }

  const hours = String(Math.floor(remaining / (1000 * 60 * 60))).padStart(2, '0');
  const minutes = String(Math.floor((remaining / (1000 * 60)) % 60)).padStart(2, '0');
  const seconds = String(Math.floor((remaining / 1000) % 60)).padStart(2, '0');

  labelEl.textContent = `Día ${unlockedCount + 1} en:`;
  timerEl.textContent = `${hours}h ${minutes}m ${seconds}s`;
}

document.getElementById('modal-close').addEventListener('click', closeModal);
document.getElementById('movie-modal').addEventListener('click', (e) => {
  if (e.target.id === 'movie-modal') closeModal();
});

const params = new URLSearchParams(window.location.search);
if (params.get('test') === 'true') {
  const testBar = document.getElementById('test-bar');
  testBar.hidden = false;

  document.getElementById('btn-add-day').addEventListener('click', () => {
    state.startTime -= DAY_MS;
    saveState(state);
    renderCalendar();
    updateCountdown();
  });

  document.getElementById('btn-reset').addEventListener('click', () => {
    localStorage.removeItem(STORAGE_KEY);
    state = loadState();
    renderCalendar();
    updateCountdown();
  });
}

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

renderCalendar();
updateCountdown();
setInterval(updateCountdown, 1000);