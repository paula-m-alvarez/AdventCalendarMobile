const STORAGE_KEY = 'advent_movies_calendar_v3';
const DAY_MS = 24 * 60 * 60 * 1000;

const MOVIES = [
  // --- SEMANA 1: NAVIDAD (18 al 24 de Diciembre) ---
  {
    day: 1,
    dateNum: '18',
    month: 'DIC',
    phase: 'Navidad',
    boxColor: 'box-yellow',
    cover: 'assets/covers/caja-01.png',
    fallbackSvg: 'mug',
    titleEs: 'Algo de Tiffany',
    titleEn: 'Something from Tiffanys',
    poster: 'assets/posters/dia-01.jpg'
  },
  {
    day: 2,
    dateNum: '19',
    month: 'DIC',
    phase: 'Navidad',
    boxColor: 'box-green',
    cover: 'assets/covers/caja-02.png',
    fallbackSvg: 'mistletoe',
    titleEs: 'Que duro es el amor',
    titleEn: 'Love Hard',
    poster: 'assets/posters/dia-02.jpg'
  },
  {
    day: 3,
    dateNum: '20',
    month: 'DIC',
    phase: 'Navidad',
    boxColor: 'box-pink',
    cover: 'assets/covers/caja-03.png',
    fallbackSvg: 'snowman',
    titleEs: 'Atrapada en las vacacione',
    titleEn: 'In a Holidaze',
    poster: 'assets/posters/dia-03.jpg'
  },
  {
    day: 4,
    dateNum: '21',
    month: 'DIC',
    phase: 'Navidad',
    boxColor: 'box-red',
    cover: 'assets/covers/caja-04.png',
    fallbackSvg: 'carTree',
    titleEs: '(Re)Cambio de Princesas',
    titleEn: 'The Princess Switch',
    poster: 'assets/posters/dia-04.jpg'
  },
  {
    day: 5,
    dateNum: '22',
    month: 'DIC',
    phase: 'Navidad',
    boxColor: 'box-yellow',
    cover: 'assets/covers/caja-05.png',
    fallbackSvg: 'reindeer',
    titleEs: 'Navidad de Golpe',
    titleEn: 'Falling for Christmas',
    poster: 'assets/posters/dia-05.jpg'
  },
  {
    day: 6,
    dateNum: '23',
    month: 'DIC',
    phase: 'Navidad',
    boxColor: 'box-green',
    cover: 'assets/covers/caja-06.png',
    fallbackSvg: 'mittens',
    titleEs: 'El Descanso',
    titleEn: 'The Holiday',
    poster: 'assets/posters/dia-06.jpg'
  },
  {
    day: 7,
    dateNum: '24',
    month: 'DIC',
    phase: 'Navidad',
    boxColor: 'box-gold-glitter',
    cover: 'assets/covers/caja-07.png',
    fallbackSvg: 'santa',
    titleEs: 'Realmenteamor',
    titleEn: 'Love Actually',
    poster: 'assets/posters/dia-07.jpg'
  },

  // --- SEMANA 2: AÑO NUEVO (25 al 31 de Diciembre) ---
  {
    day: 8,
    dateNum: '25',
    month: 'DIC',
    phase: 'Año Nuevo',
    boxColor: 'box-red',
    cover: 'assets/covers/caja-08.png',
    fallbackSvg: 'kittens',
    titleEs: 'Nuestro Secreto',
    titleEn: "Our Little Secret",
    poster: 'assets/posters/dia-08.jpg'
  },
  {
    day: 9,
    dateNum: '26',
    month: 'DIC',
    phase: 'Año Nuevo',
    boxColor: 'box-yellow',
    cover: 'assets/covers/caja-09.png',
    fallbackSvg: 'gingerbread',
    titleEs: 'La Estacion de la Felicidad',
    titleEn: 'Happiest Season',
    poster: 'assets/posters/dia-09.jpg'
  },
  {
    day: 10,
    dateNum: '27',
    month: 'DIC',
    phase: 'Año Nuevo',
    boxColor: 'box-green',
    cover: 'assets/covers/caja-10.png',
    fallbackSvg: 'pandulce',
    titleEs: 'Como en Casa en Ningun Sitio',
    titleEn: "Four Christmases",
    poster: 'assets/posters/dia-10.jpg'
  },
  {
    day: 11,
    dateNum: '28',
    month: 'DIC',
    phase: 'Año Nuevo',
    boxColor: 'box-pink',
    cover: 'assets/covers/caja-11.png',
    fallbackSvg: 'bell', 
    titleEs: 'Noelle',
    titleEn: 'Noelle',
    poster: 'assets/posters/dia-11.jpeg'
  },
  {
    day: 12,
    dateNum: '29',
    month: 'DIC',
    phase: 'Año Nuevo',
    boxColor: 'box-blue',
    cover: 'assets/covers/caja-12.png',
    fallbackSvg: 'champagne',
    titleEs: 'El diario de Bridget Jones',
    titleEn: 'The Diary of Bridget Jones',
    poster: 'assets/posters/dia-12.jpg'
  },
  {
    day: 13,
    dateNum: '30',
    month: 'DIC',
    phase: 'Año Nuevo',
    boxColor: 'box-red',
    cover: 'assets/covers/caja-13.png',
    fallbackSvg: 'candyCane',
    titleEs: 'Amor de Calendario',
    titleEn: 'Holidate',
    poster: 'assets/posters/dia-13.jpg'
  },
  {
    day: 14,
    dateNum: '31',
    month: 'DIC',
    phase: 'Año Nuevo',
    boxColor: 'box-fireworks',
    cover: 'assets/covers/caja-14.png',
    fallbackSvg: 'starSparkle',
    titleEs: 'Palm Springs',
    titleEn: 'Palm Springs',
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
  candyCane: `<svg viewBox="0 0 80 80"><path d="M46 60V30a10 10 0 0 0-20 0v4" fill="none" stroke="#ffffff" stroke-width="8" stroke-linecap="round"/><path d="M46 60V30a10 10 0 0 0-20 0v4" fill="none" stroke="#4f7d42" stroke-width="8" stroke-dasharray="5 6" stroke-dashoffset="-3" stroke-linecap="butt"/></svg>`,  
  mug: `<svg viewBox="0 0 80 80"><path d="M56 32 H62.5 C66.5 32 68.5 35.5 68.5 41 V47 C68.5 52.5 66.5 56 62.5 56 H56" fill="none" stroke="#e83828" stroke-width="5" stroke-linecap="round"/><path d="M18 26 H58 V55 C58 62 49.5 66 38 66 C26.5 66 18 62 18 55 Z" fill="#ef3c2b"/><path d="M23.5 36 V52 C23.5 55 25.5 57.5 28.5 58.8" fill="none" stroke="#ff7a6b" stroke-width="2.6" stroke-linecap="round"/><ellipse cx="38" cy="26" rx="20" ry="9.5" fill="#7ec2d4"/><ellipse cx="38" cy="26.8" rx="16.5" ry="7.2" fill="#853d1e"/><ellipse cx="38" cy="27.3" rx="13.5" ry="5.4" fill="#9e4d29"/><rect x="26.5" y="21.5" width="6.8" height="5.2" rx="1.7" transform="rotate(-12 30 24)" fill="#fffaf3" stroke="#d9bea3" stroke-width="0.7"/><rect x="42.5" y="21.2" width="6.8" height="5.2" rx="1.7" transform="rotate(12 46 23.8)" fill="#fdf3e7" stroke="#d9bea3" stroke-width="0.7"/><rect x="30" y="26.5" width="7" height="5.2" rx="1.7" transform="rotate(6 33.5 29)" fill="#ffffff" stroke="#d9bea3" stroke-width="0.7"/><rect x="39.5" y="26.8" width="7" height="5.2" rx="1.7" transform="rotate(-8 43 29.4)" fill="#fffaf3" stroke="#d9bea3" stroke-width="0.7"/><path d="M18.2 26.5 A20 9.5 0 0 0 57.8 26.5" fill="none" stroke="#7ec2d4" stroke-width="2.6" stroke-linecap="round"/></svg>`,
  mistletoe: `<svg viewBox="0 0 80 80"><g transform="rotate(0 40 42)"><path d="M40 42 C34 37 29 33 29 29 C32 26 32 22 30 18 C34 17 37 14 40 9 C43 14 46 17 50 18 C48 22 48 26 51 29 C51 33 46 37 40 42 Z" fill="#8fd494"/><line x1="40" y1="33" x2="40" y2="18" stroke="#c3efc6" stroke-width="2.2" stroke-linecap="round"/></g><g transform="rotate(-118 40 42)"><path d="M40 42 C34 37 29 33 29 29 C32 26 32 22 30 18 C34 17 37 14 40 9 C43 14 46 17 50 18 C48 22 48 26 51 29 C51 33 46 37 40 42 Z" fill="#7ec483"/><line x1="40" y1="33" x2="40" y2="18" stroke="#b6e6b9" stroke-width="2.2" stroke-linecap="round"/></g><g transform="rotate(118 40 42)"><path d="M40 42 C34 37 29 33 29 29 C32 26 32 22 30 18 C34 17 37 14 40 9 C43 14 46 17 50 18 C48 22 48 26 51 29 C51 33 46 37 40 42 Z" fill="#8fd494"/><line x1="40" y1="33" x2="40" y2="18" stroke="#c3efc6" stroke-width="2.2" stroke-linecap="round"/></g><circle cx="44.6" cy="41.2" r="5" fill="#b82535"/><circle cx="43.2" cy="39.6" r="1.2" fill="#fff9e2"/><circle cx="36.2" cy="38.6" r="5" fill="#d93242"/><circle cx="34.7" cy="37.1" r="1.2" fill="#fff9e2"/><circle cx="38.5" cy="46.6" r="5.2" fill="#eb4b5a"/><circle cx="37" cy="45" r="1.2" fill="#fff9e2"/></svg>`,  bell: `<svg viewBox="0 0 80 80"><circle cx="40" cy="16.5" r="3.2" fill="none" stroke="#e5b342" stroke-width="2.4"/><path d="M40 22 C28 22 24 31 23 43 C22 49 18 52.5 16 54.5 H64 C62 52.5 58 49 57 43 C56 31 52 22 40 22 Z" fill="#f6d379"/><path d="M47 29 C50 32 51 37 51.5 43" fill="none" stroke="#fff9e2" stroke-width="3" stroke-linecap="round"/><circle cx="40" cy="61" r="4.5" fill="#d97a2b"/><rect x="16" y="53" width="48" height="4" rx="2" fill="#e5b342"/><path d="M38 22 L27 33 L32 34 L39 24 Z" fill="#b82535"/><path d="M42 22 L53 33 L48 34 L41 24 Z" fill="#b82535"/><path d="M39 21 L26 14 C24 13 23 15 23 18 C23 21 24 23 26 22 Z" fill="#e03c4b"/><path d="M41 21 L54 14 C56 13 57 15 57 18 C57 21 56 23 54 22 Z" fill="#e03c4b"/><rect x="37" y="18" width="6" height="6" rx="2" fill="#b82535"/></svg>`,
  pandulce: `<svg viewBox="0 0 80 80"><path d="M20 37 H56 V56 C56 60 48 62 38 62 C28 62 20 60 20 56 Z" fill="#9c501c"/><path d="M18 36 C18 25 26 21 38 21 C50 21 58 25 58 36 C58 39 50 40.5 38 40.5 C26 40.5 18 39 18 36 Z" fill="#c97232"/><circle cx="24" cy="31" r="1.1" fill="#fff9eb"/><circle cx="27.5" cy="27.5" r="1.1" fill="#fff9eb"/><circle cx="26" cy="34.5" r="1" fill="#fff9eb"/><circle cx="31" cy="25" r="1.1" fill="#fff9eb"/><circle cx="30" cy="30.5" r="1" fill="#fff9eb"/><circle cx="45" cy="25" r="1.1" fill="#fff9eb"/><circle cx="49" cy="27.5" r="1.1" fill="#fff9eb"/><circle cx="52" cy="31" r="1.1" fill="#fff9eb"/><circle cx="47" cy="31" r="1" fill="#fff9eb"/><circle cx="50.5" cy="34.5" r="1" fill="#fff9eb"/><path d="M38 24 L27 31 V58 C31 59.5 34.5 60 38 60 Z" fill="#fbe69e"/><path d="M38 24 L49 31 V58 C45 59.5 41.5 60 38 60 Z" fill="#f2cf6d"/><circle cx="32.5" cy="35" r="1.8" fill="#5c3317"/><circle cx="35" cy="42" r="1.7" fill="#d93848"/><circle cx="31.5" cy="48.5" r="1.7" fill="#68b870"/><circle cx="35" cy="54" r="1.8" fill="#5c3317"/><circle cx="43.5" cy="34.5" r="1.7" fill="#68b870"/><circle cx="41.5" cy="41.5" r="1.8" fill="#5c3317"/><circle cx="45" cy="47.5" r="1.7" fill="#d93848"/><circle cx="42" cy="53.5" r="1.7" fill="#68b870"/><path d="M38 19 C35.5 16.5 34.5 14 36 12 C37 10.5 37.5 9 38 7.5 C38.5 9 39 10.5 40 12 C41.5 14 40.5 16.5 38 19 Z" fill="#8fd494"/><path d="M37 19.5 C33.5 20.5 30 20 28 18 C26.5 17 25 16.5 23.5 16 C25 15 26.5 14.5 28.5 14.5 C31.5 14.5 34.5 16.5 37 19.5 Z" fill="#7ec483"/><path d="M39 19.5 C42.5 20.5 46 20 48 18 C49.5 17 51 16.5 52.5 16 C51 15 49.5 14.5 47.5 14.5 C44.5 14.5 41.5 16.5 39 19.5 Z" fill="#8fd494"/><circle cx="38" cy="15.5" r="2.7" fill="#d93242"/><circle cx="37.2" cy="14.7" r="0.7" fill="#fff9e2"/><circle cx="35.3" cy="19.5" r="2.7" fill="#eb4b5a"/><circle cx="34.5" cy="18.7" r="0.7" fill="#fff9e2"/><circle cx="40.7" cy="19.5" r="2.7" fill="#b82535"/><circle cx="39.9" cy="18.7" r="0.7" fill="#fff9e2"/><polygon points="39,51 55,51 57,64 36,64" fill="#fbe69e"/><path d="M55 51 C60 51 63 54 63 59 C63 62.5 60 64 57 64 Z" fill="#c97232"/><path d="M36 64 H57 C57 66.2 54 67 46.5 67 C39 67 36 66.2 36 64 Z" fill="#9c501c"/><circle cx="42" cy="55.5" r="1.5" fill="#5c3317"/><circle cx="48.5" cy="55" r="1.5" fill="#d93848"/><circle cx="45" cy="60" r="1.5" fill="#68b870"/><circle cx="52" cy="59.5" r="1.5" fill="#5c3317"/></svg>`,
  starSparkle: `<svg viewBox="0 0 80 80"><polygon points="40,14 47,32 66,34 51,46 56,64 40,54 24,64 29,46 14,34 33,32" fill="#fbe69e"/></svg>`,
  kittens: `<svg viewBox="0 0 80 80"><g transform="translate(0 -1.5)"><path d="M18 22 Q36 16 53 14" fill="none" stroke="#e88d2a" stroke-width="2.2" stroke-linecap="round"/><path d="M25 24 Q39 19 52 17" fill="none" stroke="#7a828e" stroke-width="1" stroke-linecap="round" opacity="0.55"/><polygon points="58,7.5 59.8,11.5 64.2,12 60.8,14.8 61.8,19 58,16.8 54.2,19 55.2,14.8 51.8,12 56.2,11.5" fill="#f59e2d" stroke="#7a828e" stroke-width="1.2" stroke-linejoin="round"/></g><g transform="translate(40 68) scale(1.18) translate(-40 -65)"><path d="M14 63 Q8 60 10 53" fill="none" stroke="#7a828e" stroke-width="3.8" stroke-linecap="round"/><path d="M14 63 Q8 60 10 53" fill="none" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round"/><path d="M12.5 65 C12.5 55.5 14.8 49.5 19 49.5 C23.2 49.5 25.5 55.5 25.5 65 Z" fill="#ffffff" stroke="#7a828e" stroke-width="1.15" stroke-linejoin="round"/><polygon points="13,40 14,33 18,37.5" fill="#ffffff" stroke="#7a828e" stroke-width="1.15" stroke-linejoin="round"/><polygon points="25,40 24,33 20,37.5" fill="#ffffff" stroke="#7a828e" stroke-width="1.15" stroke-linejoin="round"/><circle cx="19" cy="43.5" r="7" fill="#ffffff" stroke="#7a828e" stroke-width="1.15"/><path d="M34 63 Q29 59 30 54" fill="none" stroke="#6e7682" stroke-width="3.8" stroke-linecap="round"/><path d="M34 63 Q29 59 30 54" fill="none" stroke="#9aa3b0" stroke-width="1.8" stroke-linecap="round"/><path d="M33 65 C33 55 35.5 48.5 40 48.5 C44.5 48.5 47 55 47 65 Z" fill="#9aa3b0" stroke="#6e7682" stroke-width="1.15" stroke-linejoin="round"/><polygon points="33.5,39 34.5,31.5 39,36.5" fill="#9aa3b0" stroke="#6e7682" stroke-width="1.15" stroke-linejoin="round"/><polygon points="46.5,39 45.5,31.5 41,36.5" fill="#9aa3b0" stroke="#6e7682" stroke-width="1.15" stroke-linejoin="round"/><circle cx="40" cy="42.5" r="7.3" fill="#9aa3b0" stroke="#6e7682" stroke-width="1.15"/><path d="M66 63 Q72 60 70 53" fill="none" stroke="#7a828e" stroke-width="3.8" stroke-linecap="round"/><path d="M66 63 Q72 60 70 53" fill="none" stroke="#363942" stroke-width="1.8" stroke-linecap="round"/><path d="M54.5 65 C54.5 55.5 56.8 49.5 61 49.5 C65.2 49.5 67.5 55.5 67.5 65 Z" fill="#ffffff"/><path d="M54.8 64.5 C54.8 59.5 56.2 57 58.5 58 C60.2 58.8 60 62.5 58 64.5 Z" fill="#ee8434"/><path d="M63 50.8 C65.2 51.8 66.8 55 67.2 59 C64.8 59.5 62.5 57.5 62.5 54.5 Z" fill="#363942"/><path d="M54.5 65 C54.5 55.5 56.8 49.5 61 49.5 C65.2 49.5 67.5 55.5 67.5 65 Z" fill="none" stroke="#7a828e" stroke-width="1.15" stroke-linejoin="round"/><polygon points="55,40 56,33 60,37.5" fill="#ee8434" stroke="#7a828e" stroke-width="1.15" stroke-linejoin="round"/><polygon points="67,40 66,33 62,37.5" fill="#363942" stroke="#7a828e" stroke-width="1.15" stroke-linejoin="round"/><circle cx="61" cy="43.5" r="7" fill="#ffffff"/><path d="M54.2 42 A7 7 0 0 1 60.5 36.6 Q58.5 41 54.2 42 Z" fill="#ee8434"/><path d="M63 36.9 A7 7 0 0 1 67.8 45 Q63.5 42.5 63 36.9 Z" fill="#363942"/><circle cx="61" cy="43.5" r="7" fill="none" stroke="#7a828e" stroke-width="1.15"/></g></svg>`,
  cheers: `<svg viewBox="0 0 80 80"><line x1="40" y1="13" x2="40" y2="8.5" stroke="#e66835" stroke-width="2" stroke-linecap="round"/><line x1="34.5" y1="14.5" x2="31.5" y2="11" stroke="#e66835" stroke-width="2" stroke-linecap="round"/><line x1="45.5" y1="14.5" x2="48.5" y2="11" stroke="#e66835" stroke-width="2" stroke-linecap="round"/><g transform="rotate(11 31 42)"><path d="M25 18 H37 L35.6 38 C35.6 42.5 33.6 44.5 31 44.5 C28.4 44.5 26.4 42.5 26.4 38 Z" fill="#f4f9fc"/><path d="M25.7 25.5 H36.3 L35.3 38 C35.3 42 33.5 43.8 31 43.8 C28.5 43.8 26.7 42 26.7 38 Z" fill="#e87a38"/><circle cx="29.5" cy="36" r="1.1" fill="#ffffff"/><circle cx="32.5" cy="31" r="1.2" fill="#ffffff"/><circle cx="30" cy="28" r="0.9" fill="#ffffff"/><path d="M25 18 H37 L35.6 38 C35.6 42.5 33.6 44.5 31 44.5 C28.4 44.5 26.4 42.5 26.4 38 Z" fill="none" stroke="#7a828e" stroke-width="1.3" stroke-linejoin="round"/><rect x="29.8" y="44.5" width="2.4" height="17" fill="#f4f9fc" stroke="#7a828e" stroke-width="1.2"/><path d="M24 63.5 C24 61.3 27 60.8 31 60.8 C35 60.8 38 61.3 38 63.5 Z" fill="#f4f9fc" stroke="#7a828e" stroke-width="1.3" stroke-linejoin="round"/></g><g transform="rotate(-11 49 42)"><path d="M43 18 H55 L53.6 38 C53.6 42.5 51.6 44.5 49 44.5 C46.4 44.5 44.4 42.5 44.4 38 Z" fill="#f4f9fc"/><path d="M43.7 25.5 H54.3 L53.3 38 C53.3 42 51.5 43.8 49 43.8 C46.5 43.8 44.7 42 44.7 38 Z" fill="#e87a38"/><circle cx="47.5" cy="34" r="1.1" fill="#ffffff"/><circle cx="50.5" cy="30" r="1.2" fill="#ffffff"/><circle cx="48" cy="27.5" r="0.9" fill="#ffffff"/><path d="M43 18 H55 L53.6 38 C53.6 42.5 51.6 44.5 49 44.5 C46.4 44.5 44.4 42.5 44.4 38 Z" fill="none" stroke="#7a828e" stroke-width="1.3" stroke-linejoin="round"/><rect x="47.8" y="44.5" width="2.4" height="17" fill="#f4f9fc" stroke="#7a828e" stroke-width="1.2"/><path d="M42 63.5 C42 61.3 45 60.8 49 60.8 C53 60.8 56 61.3 56 63.5 Z" fill="#f4f9fc" stroke="#7a828e" stroke-width="1.3" stroke-linejoin="round"/></g></svg>`,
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
    metaTheme.setAttribute('content', '#2e2320');
  } else {
    badge.textContent = '🎄 Especial Navidad';
    metaTheme.setAttribute('content', '#faf0e1');
  }
}

let currentModalMovie = null;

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
      <div class="day-date">
        <span class="date-num">${movie.dateNum}</span>
        <span class="date-month">${movie.month}</span>
      </div>
      <div class="box-art">
        <img src="${movie.cover}" alt="${movie.dateNum} ${movie.month}" />
      </div>
      ${badgeHtml}
    `;

    const imgEl = card.querySelector('img');
    imgEl.onerror = () => {
      const artContainer = card.querySelector('.box-art');
      artContainer.innerHTML = FALLBACK_SVGS[movie.fallbackSvg] || FALLBACK_SVGS.gift;
    };

    if (isUnlocked) {
      card.addEventListener('click', () => openGiftModal(movie, !isOpened));
    }

    if (movie.day <= 7) {
      gridChristmas.appendChild(card);
    } else {
      gridNewYear.appendChild(card);
    }
  });
}

function openGiftModal(movie, showGiftFirst) {
  currentModalMovie = movie;

  const modal = document.getElementById('movie-modal');
  const tag = document.getElementById('modal-tag');
  const giftStage = document.getElementById('gift-stage');
  const giftBoxBtn = document.getElementById('gift-box-btn');
  const giftDateTag = document.getElementById('gift-date-tag');
  const revealStage = document.getElementById('reveal-stage');

  const posterWrapper = document.getElementById('poster-wrapper');
  const posterImg = document.getElementById('modal-poster');
  const fallbackPath = document.getElementById('fallback-path');
  const titleEs = document.getElementById('modal-title-es');
  const titleEn = document.getElementById('modal-title-en');

  // Precargamos los datos de la película
  tag.textContent = `${movie.dateNum} DE DICIEMBRE • ${movie.phase.toUpperCase()}`;
  giftDateTag.textContent = `${movie.dateNum} ${movie.month}`;
  titleEs.textContent = movie.titleEs;
  titleEn.textContent = movie.titleEn;
  fallbackPath.textContent = movie.poster;

  posterWrapper.classList.remove('no-image');
  posterImg.onerror = () => posterWrapper.classList.add('no-image');
  posterImg.src = movie.poster;

// Reseteamos estado y aplicamos el color de la caja del día
  giftBoxBtn.className = `gift-box-btn ${movie.boxColor}`;
  giftBoxBtn.disabled = false;

  if (showGiftFirst) {
    giftStage.hidden = false;
    revealStage.hidden = true;
  } else {
    giftStage.hidden = true;
    revealStage.hidden = false;
  }

  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
}

// Al tocar el paquete de regalo dentro del modal
document.getElementById('gift-box-btn').addEventListener('click', () => {
  if (!currentModalMovie) return;

  const giftBoxBtn = document.getElementById('gift-box-btn');
  const giftStage = document.getElementById('gift-stage');
  const revealStage = document.getElementById('reveal-stage');

  if (giftBoxBtn.disabled) return;
  giftBoxBtn.disabled = true;
  giftBoxBtn.classList.add('unwrapping');

  if (!state.openedDays.includes(currentModalMovie.day)) {
    state.openedDays.push(currentModalMovie.day);
    saveState(state);
    renderCalendar();
  }

  // Espera a que salte la tapa, dispara fuegos artificiales y muestra el póster
  setTimeout(() => {
    giftStage.hidden = true;
    revealStage.hidden = false;
    launchConfetti(currentModalMovie.day);
  }, 560);
});

// Botón para volver a ver la animación del regalo si ya estaba abierto
document.getElementById('replay-gift-btn').addEventListener('click', () => {
  if (currentModalMovie) {
    openGiftModal(currentModalMovie, true);
  }
});

function closeModal() {
  const modal = document.getElementById('movie-modal');
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  currentModalMovie = null;
}

function launchConfetti(day) {
  if (typeof confetti !== 'function') return;

  // Fuegos artificiales (estallidos circulares de chispas) para el 31 de diciembre
  if (day === 14) {
    const fireworkDefaults = {
      spread: 360,
      ticks: 70,
      gravity: 0.85,
      decay: 0.91,
      startVelocity: 32,
      shapes: ['circle'],
      scalar: 0.8,
      zIndex: 999
    };

    const launchBurst = (x, y, colors) => {
      confetti({
        ...fireworkDefaults,
        particleCount: 65,
        origin: { x, y },
        colors
      });
    };

    launchBurst(0.25, 0.32, ['#ffd166', '#ffffff', '#ff9f1c']);
    setTimeout(() => launchBurst(0.75, 0.28, ['#ff6b6b', '#ffd166', '#ffffff']), 250);
    setTimeout(() => launchBurst(0.5, 0.22, ['#ffd166', '#4ecdc4', '#ffffff']), 520);
    setTimeout(() => launchBurst(0.32, 0.42, ['#ff8fa3', '#ffe066', '#ffffff']), 800);
    setTimeout(() => launchBurst(0.7, 0.4, ['#ffd166', '#ffffff', '#f4a261']), 1050);
    return;
  }

  const isNewYear = day >= 8;
  const colors = isNewYear
    ? ['#ffd166', '#ffffff', '#f4a261']
    : ['#9e1f32', '#536b33', '#fbe69e', '#f5b4b0'];

  confetti({
    particleCount: 85,
    spread: 70,
    origin: { y: 0.62 },
    colors,
    zIndex: 999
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

  const nextMovie = MOVIES[unlockedCount];
  labelEl.textContent = `${nextMovie.dateNum} ${nextMovie.month} en:`;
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

function createSnowflakes() {
  const container = document.getElementById('snow-container');
  if (!container) return;

  const symbols = ['❄', '❅', '•', '•'];
  const count = 32;

  for (let i = 0; i < count; i++) {
    const flake = document.createElement('span');
    flake.className = 'snowflake';
    flake.textContent = symbols[Math.floor(Math.random() * symbols.length)];

    const size = (Math.random() * 0.65 + 0.55).toFixed(2);
    const left = (Math.random() * 100).toFixed(2);
    const duration = (Math.random() * 7 + 7).toFixed(2);
    const delay = (Math.random() * -14).toFixed(2);
    const sway = ((Math.random() - 0.5) * 70).toFixed(0);

    flake.style.left = `${left}%`;
    flake.style.fontSize = `${size}rem`;
    flake.style.opacity = (Math.random() * 0.45 + 0.5).toFixed(2);
    flake.style.animationDuration = `${duration}s`;
    flake.style.animationDelay = `${delay}s`;
    flake.style.setProperty('--sway', `${sway}px`);

    container.appendChild(flake);
  }
}

createSnowflakes();