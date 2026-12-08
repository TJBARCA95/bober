/* =========================================================
   Bober – polnische Gestaltung: Maskottchen, Wycinanki,
   Skyline, Pasiaki, Ciekawostki
   ========================================================= */

/* ---------- Bober, das Maskottchen ---------- */
function boberSvg(size = 64, mood = 'happy') {
  const sad = mood === 'sad';
  const mouth = sad
    ? '<path d="M50 70 Q58 64 66 70" stroke="#3b2314" stroke-width="2.5" fill="none" stroke-linecap="round"/>'
    : '<path d="M48 64 Q58 71 68 64" stroke="#3b2314" stroke-width="2.5" fill="none" stroke-linecap="round"/>';
  const brows = sad
    ? '<path d="M40 31 L50 34" stroke="#3b2314" stroke-width="2.5" stroke-linecap="round"/><path d="M76 31 L66 34" stroke="#3b2314" stroke-width="2.5" stroke-linecap="round"/>'
    : '';
  const teeth = sad ? '' : '<rect x="53" y="66" width="10" height="11" rx="2" fill="#fff" stroke="#d8c9b3" stroke-width="1"/><line x1="58" y1="66" x2="58" y2="77" stroke="#d8c9b3" stroke-width="1"/>';
  return `<svg class="bober" width="${size}" height="${size}" viewBox="0 0 116 120" aria-hidden="true">
    <g transform="rotate(-22 92 100)">
      <ellipse cx="92" cy="104" rx="24" ry="10" fill="#5c381f"/>
      <path d="M74 100 H110 M76 105 H108 M84 96 V112 M92 94 V114 M100 96 V112" stroke="#4a2d18" stroke-width="1.5"/>
    </g>
    <ellipse cx="58" cy="88" rx="33" ry="28" fill="#9a6236"/>
    <ellipse cx="58" cy="94" rx="19" ry="17" fill="#d9a877"/>
    <ellipse cx="38" cy="108" rx="9" ry="5" fill="#5c381f"/><ellipse cx="78" cy="108" rx="9" ry="5" fill="#5c381f"/>
    <circle cx="34" cy="22" r="8" fill="#7f4f2b"/><circle cx="34" cy="22" r="4" fill="#d9a877"/>
    <circle cx="82" cy="22" r="8" fill="#7f4f2b"/><circle cx="82" cy="22" r="4" fill="#d9a877"/>
    <circle cx="58" cy="46" r="30" fill="#9a6236"/>
    <path d="M27 76 Q58 90 89 76 L89 84 Q58 98 27 84 Z" fill="#d7263d"/>
    <path d="M27 76 Q58 90 89 76 L89 80 Q58 94 27 80 Z" fill="#ffffff"/>
    <path d="M74 84 L82 104 L72 104 L67 86 Z" fill="#d7263d"/><path d="M74 84 L78 94 L70 94 L67 86 Z" fill="#ffffff"/>
    <ellipse cx="58" cy="60" rx="17" ry="13" fill="#d9a877"/>
    <circle cx="40" cy="58" r="5" fill="#f08a8a" opacity=".45"/><circle cx="76" cy="58" r="5" fill="#f08a8a" opacity=".45"/>
    <circle cx="46" cy="41" r="5" fill="#2b1a10"/><circle cx="70" cy="41" r="5" fill="#2b1a10"/>
    <circle cx="47.6" cy="39.2" r="1.7" fill="#fff"/><circle cx="71.6" cy="39.2" r="1.7" fill="#fff"/>
    ${brows}
    <ellipse cx="58" cy="53" rx="7" ry="5" fill="#3b2314"/>
    ${mouth}${teeth}
  </svg>`;
}

/* ---------- Wycinanki (Scherenschnitt-Rosette) ---------- */
function wycinankaSvg(size = 160, palette) {
  const c = palette || ['#2f9e44', '#d7263d', '#f2a900', '#2f7fd1', '#8b5cf6'];
  let g = '';
  for (let i = 0; i < 12; i++) g += `<ellipse cx="100" cy="30" rx="13" ry="30" fill="${c[0]}" transform="rotate(${i * 30} 100 100)"/>`;
  for (let i = 0; i < 12; i++) g += `<circle cx="100" cy="8" r="6" fill="${c[2]}" transform="rotate(${i * 30 + 15} 100 100)"/>`;
  for (let i = 0; i < 8; i++) g += `<ellipse cx="100" cy="48" rx="14" ry="26" fill="${c[1]}" transform="rotate(${i * 45 + 22.5} 100 100)"/>`;
  for (let i = 0; i < 8; i++) g += `<ellipse cx="100" cy="62" rx="8" ry="15" fill="${c[2]}" transform="rotate(${i * 45 + 22.5} 100 100)"/>`;
  g += `<circle cx="100" cy="100" r="30" fill="${c[3]}"/><circle cx="100" cy="100" r="21" fill="${c[4]}"/><circle cx="100" cy="100" r="12" fill="${c[1]}"/><circle cx="100" cy="100" r="5" fill="${c[2]}"/>`;
  for (let i = 0; i < 10; i++) g += `<circle cx="100" cy="74" r="2.6" fill="#fff" transform="rotate(${i * 36} 100 100)"/>`;
  return `<svg class="wycinanka" width="${size}" height="${size}" viewBox="0 0 200 200" aria-hidden="true">${g}</svg>`;
}
/* Einfarbiges Muster als Hintergrund (für Banner) */
function wycinankaPattern(color = '#ffffff', opacity = 0.14) {
  let g = '';
  for (let i = 0; i < 8; i++) g += `<ellipse cx="60" cy="30" rx="7" ry="18" transform="rotate(${i * 45} 60 60)"/>`;
  g += '<circle cx="60" cy="60" r="10"/>';
  for (let i = 0; i < 4; i++) g += `<path d="M0 0 L12 0 L0 12 Z" transform="rotate(${i * 90} 60 60) translate(0 0)"/>`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120"><g fill="${color}" fill-opacity="${opacity}">${g}<circle cx="0" cy="0" r="6"/><circle cx="120" cy="0" r="6"/><circle cx="0" cy="120" r="6"/><circle cx="120" cy="120" r="6"/></g></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

/* ---------- Skyline: Warschau, Krakau, Danzig, Breslau ---------- */
function skylineSvg() {
  return `<svg class="skyline" viewBox="0 0 640 110" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><g fill="currentColor">
    <!-- Pałac Kultury i Nauki -->
    <rect x="38" y="78" width="84" height="32"/><rect x="52" y="58" width="56" height="22"/><rect x="62" y="38" width="36" height="22"/>
    <rect x="70" y="22" width="20" height="18"/><polygon points="72,22 80,12 88,22"/><rect x="79" y="0" width="2" height="14"/>
    <rect x="30" y="88" width="10" height="22"/><rect x="120" y="88" width="10" height="22"/>
    <!-- Kościół Mariacki -->
    <rect x="160" y="70" width="88" height="40"/><polygon points="160,70 204,52 248,70"/>
    <rect x="166" y="26" width="20" height="50"/><polygon points="163,28 176,2 189,28"/><circle cx="176" cy="18" r="5"/>
    <rect x="222" y="40" width="18" height="36"/><polygon points="220,42 231,24 242,42"/>
    <!-- Żuraw Gdańsk -->
    <rect x="290" y="56" width="26" height="54"/><rect x="350" y="56" width="26" height="54"/>
    <rect x="306" y="34" width="54" height="40"/><polygon points="300,36 333,10 366,36"/>
    <!-- Kamienice -->
    <rect x="396" y="62" width="30" height="48"/><polygon points="396,62 411,44 426,62"/>
    <rect x="428" y="54" width="28" height="56"/><path d="M428 54 h28 v-6 h-6 v-6 h-6 v-6 h-4 v6 h-6 v6 h-6z"/>
    <rect x="458" y="66" width="30" height="44"/><polygon points="458,66 473,50 488,66"/>
    <!-- Ratusz Wrocław -->
    <rect x="502" y="64" width="72" height="46"/><polygon points="502,64 520,46 556,46 574,64"/>
    <rect x="528" y="22" width="16" height="30"/><polygon points="526,24 536,6 546,24"/>
    <polygon points="506,64 512,52 518,64"/><polygon points="558,64 564,52 570,64"/>
    <rect x="584" y="78" width="22" height="32"/><polygon points="584,78 595,66 606,78"/>
    <rect x="608" y="70" width="32" height="40"/>
    <rect x="0" y="104" width="640" height="6"/>
  </g></svg>`;
}

/* Abschnitte = polnische Städte */
const SECTION_CITIES = [
  { city: 'Warszawa', de: 'Warschau', icon: '🏙️' },
  { city: 'Kraków', de: 'Krakau', icon: '🐉' },
  { city: 'Gdańsk', de: 'Danzig', icon: '⚓' },
  { city: 'Wrocław', de: 'Breslau', icon: '🧚' }
];

/* Begrüßungen des Bibers */
const BOBER_GREETINGS = [
  ['Cześć! Gotowy na naukę?', 'Hallo! Bereit zum Lernen?'],
  ['Dzień dobry! Do dzieła!', 'Guten Tag! An die Arbeit!'],
  ['Hej! Uczymy się polskiego!', 'Hey! Wir lernen Polnisch!'],
  ['Witaj z powrotem!', 'Willkommen zurück!'],
  ['Krok po kroku!', 'Schritt für Schritt!'],
  ['Dasz radę!', 'Du schaffst das!'],
  ['Bober wierzy w ciebie!', 'Bober glaubt an dich!']
];

/* Ciekawostki – Wissenswertes über Polen */
const CIEKAWOSTKI = [
  'Der Biber (polnisch <b>bóbr</b>) lebt in fast allen polnischen Flüssen – „Bober" ist seine witzige Internet-Schreibweise.',
  'Die <b>Weichsel</b> (Wisła) ist mit gut 1000 km der längste Fluss Polens und fließt durch Krakau und Warschau.',
  'Der <b>Hejnał</b> wird jede volle Stunde vom Turm der Marienkirche in Krakau geblasen – und bricht mitten in der Melodie ab.',
  'Marie Curie hieß eigentlich <b>Maria Skłodowska</b> und wurde in Warschau geboren.',
  'In Polen feiert man neben dem Geburtstag auch den <b>Namenstag</b> (imieniny) – oft sogar größer!',
  'Der <b>Białowieża-Urwald</b> ist einer der letzten Urwälder Europas und Heimat der Wisente.',
  'Die Altstadt von Warschau wurde nach dem Zweiten Weltkrieg nach alten Gemälden von <b>Canaletto</b> wieder aufgebaut.',
  'In Breslau (Wrocław) verstecken sich über 600 kleine Bronze-Zwerge – die <b>krasnale</b>.',
  'Die polnische Flagge ist <b>weiß-rot</b>: Weiß steht oben, Rot unten.',
  'Am <b>Tłusty Czwartek</b> (Fetter Donnerstag) essen die Polen Millionen von Pączki – gefüllten Krapfen.',
  'Polnisch hat <b>7 Fälle</b>: Nominativ, Genitiv, Dativ, Akkusativ, Instrumental, Lokativ und Vokativ.',
  'Das Wort <b>„Szczebrzeszyn"</b> ist ein echter Ort – und berühmt durch den Zungenbrecher mit dem Käfer.',
  'Die <b>Wieliczka</b>-Salzmine bei Krakau hat eine ganze Kapelle aus Salz – samt Kronleuchtern.',
  'Der Drache <b>Smok Wawelski</b> wohnte der Legende nach unter dem Wawel-Hügel in Krakau.',
  'Am <b>Śmigus-dyngus</b> (Ostermontag) bespritzen sich die Polen gegenseitig mit Wasser.',
  'Die Bernsteinküste an der <b>Ostsee</b> war schon in der Antike Teil der Bernsteinstraße.'
];
