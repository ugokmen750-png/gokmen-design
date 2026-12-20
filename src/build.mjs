// Gökmen Design — statik site üretici (2026-12-18). Çalıştır: node src/build.mjs → public/
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join, dirname } from 'node:path';
import { site, projects, masters, steps, film, cafe } from './veri.mjs';
import { architects } from './mimarlar.mjs';

const OUT = fileURLToPath(new URL('../public/', import.meta.url));
const IMG = join(OUT, 'assets/img');
const V = '22'; // önbellek kırıcı (css/js değişince artır)
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// ---------- Logo: gokmen-design-logo SVG'sinden okunur, renkler CSS'e bırakılır ----------
const logoSrc = readFileSync(join(IMG, 'logo/gokmen-design-logo.svg'), 'utf8');
const vb = logoSrc.match(/viewBox="([^"]+)"/)[1];
const paths = [...logoSrc.matchAll(/<path fill="[^"]+" d="([^"]+)"\/>/g)].map((m) => m[1]);
const rect = logoSrc.match(/<rect ([^>]+)\/>/)[1].replace(/ fill="none" stroke="[^"]+"/, '');
const [wordD, designD, cursorD] = paths;
// Yazıyı harflere ayır: alt yolları sınır kutusuna göre grupla (harf içindeki boşluklar dış konturuna katılır)
const letters = (d) => {
  const subs = d.split(/(?=M)/).map((s) => {
    const n = s.match(/-?\d+(?:\.\d+)?/g).map(Number);
    const xs = n.filter((_, k) => k % 2 === 0), ys = n.filter((_, k) => k % 2 === 1);
    return { s, x1: Math.min(...xs), x2: Math.max(...xs), y1: Math.min(...ys), y2: Math.max(...ys) };
  }).sort((a, b) => (b.x2 - b.x1) * (b.y2 - b.y1) - (a.x2 - a.x1) * (a.y2 - a.y1));
  const groups = [];
  subs.forEach((p) => {
    const g = groups.find((o) => p.x1 >= o.x1 - 0.5 && p.x2 <= o.x2 + 0.5 && p.y1 >= o.y1 - 0.5 && p.y2 <= o.y2 + 0.5);
    if (g) g.d += p.s; else groups.push({ ...p, d: p.s });
  });
  return groups.sort((a, b) => a.x1 - b.x1).map((g) => g.d);
};
const wordL = letters(wordD), designL = letters(designD);
const logo = (cls = '') => `<svg class="logo ${cls}" viewBox="${vb}" aria-hidden="true" focusable="false"><g class="lg-word">${wordL.map((d, i) => `<path style="--li:${i}" d="${d}"/>`).join('')}</g><g class="lg-design">${designL.map((d, i) => `<path style="--li:${i}" d="${d}"/>`).join('')}</g><path class="lg-cur" d="${cursorD}"/><rect class="lg-hnd" ${rect}/></svg>`;
const brand = (cls = '') => `<a class="brand ${cls}" href="/" aria-label="Gökmen Design — ana sayfa">${logo()}</a>`;

// ---------- Görseller: webp boyutunu dosyadan oku ----------
const dims = (file) => {
  const b = readFileSync(file);
  const t = b.toString('ascii', 12, 16);
  if (t === 'VP8X') return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)];
  if (t === 'VP8 ') return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
  if (t === 'VP8L') { const n = b.readUInt32LE(21); return [(n & 0x3fff) + 1, ((n >> 14) & 0x3fff) + 1]; }
  throw new Error('webp okunamadı: ' + file);
};
const img = (dir, name, { alt = '', sizes = '(max-width: 760px) 94vw, 60vw', eager = false, cls = '' } = {}) => {
  const base = `/assets/img/${dir}/${name}`;
  const [w, h] = dims(join(IMG, dir, name + '.webp'));
  const small = existsSync(join(IMG, dir, name + '-820.webp'));
  return `<img${cls ? ` class="${cls}"` : ''} src="${base}.webp"${small ? ` srcset="${base}-820.webp 820w, ${base}.webp ${w}w" sizes="${sizes}"` : ''} width="${w}" height="${h}" alt="${esc(alt)}"${eager ? ' fetchpriority="high" decoding="async"' : ' loading="lazy" decoding="async"'}>`;
};
const pimg = (p, name, opts) => img(p.dir, name, opts);

const ic = {
  arrow: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  close: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
  up: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  pause: '<svg class="i i-pause" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14M16 5v14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
  play: '<svg class="i i-play" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg>',
  prev: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  next: '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
};
const btn = (href, text, cls = '') => `<a class="btn ${cls}" href="${href}"><span>${text}</span>${ic.arrow}</a>`;

// ---------- Ortak parçalar ----------
const NAV = [['/', 'Ana sayfa', 'home'], ['/projeler/', 'Projeler', 'projeler'], ['/italyan-ustalar/', 'İtalyan ustalar', 'ustalar'], ['/blog/', 'Mimarlığın akışı', 'blog']];

// Sayfa anahtarından adres: canonical + sitemap
const pathOf = (key) => key === 'home' ? '/' : key === 'projeler' ? '/projeler/' : key === 'ustalar' ? '/italyan-ustalar/' : key === 'blog' ? '/blog/'
  : key.startsWith('p-') ? `/projeler/${key.slice(2)}/` : key.startsWith('b-') ? `/blog/${key.slice(2)}/` : null;
const OG_OWN = ['doner-tabla-evi', 'caydanlik-evi', 'serander-evi', 'sepet-evi'];
const ogImg = (key) => `/assets/img/og/${key.startsWith('p-') && OG_OWN.includes(key.slice(2)) ? key.slice(2) : 'gokmen-design'}.jpg`;
const PAGES = [];
function head({ title, description, key = 'home' }) {
  const path = pathOf(key);
  if (path && !PAGES.includes(path)) PAGES.push(path);
  return `<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="theme-color" content="#f4ece0">
${path ? `<link rel="canonical" href="${site.url}${path}">\n<meta property="og:url" content="${site.url}${path}">` : '<meta name="robots" content="noindex">'}
<meta property="og:type" content="${key.startsWith('b-') ? 'article' : 'website'}">
<meta property="og:image" content="${site.url}${ogImg(key)}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${key === 'p-doner-tabla-evi' ? 'Döner Tabla Evi, ormanın içinde dairesel ev' : 'Güneş Saati Evi, havadan görünüm'}">
<meta name="twitter:card" content="summary_large_image">
<meta property="og:locale" content="tr_TR">
<meta property="og:site_name" content="${site.name}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Goldman:wght@400;700&family=Jost:wght@300;400;500;600&display=swap">
<script src="/assets/js/boot.js?v=${V}"></script>
<link rel="stylesheet" href="/assets/css/site.css?v=${V}">
</head>`;
}

function header(active) {
  const cur = (k) => (k === active || (k === 'projeler' && active.startsWith('p-')) || (k === 'blog' && active.startsWith('b-')) ? ' aria-current="page"' : '');
  return `<header class="hdr" data-header>
  <div class="wrap hdr__in">
    ${brand('hdr__brand')}
    <nav class="nav" aria-label="Ana menü">
      <ul>${NAV.map(([h, t, k]) => `<li><a href="${h}"${cur(k)}>${t}</a></li>`).join('')}</ul>
    </nav>
    <button class="burger" type="button" aria-expanded="false" aria-controls="mobil-menu" aria-label="Menüyü aç"><span></span><span></span></button>
  </div>
  <div class="mnav" id="mobil-menu" hidden>
    <div class="mnav__panel" role="dialog" aria-modal="true" aria-label="Menü">
      <div class="mnav__top">${brand()}<button class="mnav__close" type="button" aria-label="Menüyü kapat">${ic.close}</button></div>
      <ul class="mnav__list">
        ${NAV.map(([h, t, k], i) => `<li style="--i:${i}"><a href="${h}"${cur(k)}>${t}${ic.arrow}</a></li>`).join('')}
        ${projects.map((p, i) => `<li class="mnav__sub" style="--i:${i + NAV.length}"><a href="/projeler/${p.slug}/"${active === 'p-' + p.slug ? ' aria-current="page"' : ''}>${p.name}${ic.arrow}</a></li>`).join('')}
        <li class="mnav__sub" style="--i:${projects.length + NAV.length}"><a href="/projeler/#kafe">${cafe.name}${ic.arrow}</a></li>
      </ul>
    </div>
  </div>
</header>`;
}

function footer() {
  return `<footer class="ftr">
  <div class="wrap">
    <div class="ftr__top">
      <p class="ftr__say">Her ev <em>tek bir fikirden</em> başlar.</p>
      ${btn('/projeler/', 'Projeleri gör', 'btn--light')}
    </div>
    <div class="ftr__in">
      <div class="ftr__brand">${brand()}<p>Her evi tek bir fikirden kuran iç mimarlık ve mekân tasarımı stüdyosu.</p></div>
      <nav class="ftr__nav" aria-label="Alt menü">
        <p class="ftr__h">Sayfalar</p>
        <ul>${NAV.map(([h, t]) => `<li><a href="${h}">${t}</a></li>`).join('')}</ul>
      </nav>
      <nav class="ftr__nav" aria-label="Projeler">
        <p class="ftr__h">Projeler</p>
        <ul>${projects.map((p) => `<li><a href="/projeler/${p.slug}/">${p.name}</a></li>`).join('')}<li><a href="/projeler/#kafe">${cafe.name}</a></li></ul>
      </nav>
    </div>
    <div class="ftr__bottom"><p>© ${site.year} ${site.name}</p><p>Tüm görseller ve videolar stüdyonun kendi proje çalışmalarıdır.</p></div>
  </div>
</footer>`;
}

const extras = () => `<button class="totop" type="button" aria-label="Sayfanın başına dön">${ic.up}</button>
<dialog class="lightbox" aria-label="Görsel görüntüleyici">
  <button class="lightbox__close" type="button" aria-label="Kapat">${ic.close}</button>
  <figure><img alt=""><figcaption></figcaption></figure>
</dialog>`;

// Açılış (oturumdaki ilk sayfa) ve site içi geçiş perdesi; boot.js hangisinin görüneceğine karar verir
const curtains = `<div class="splash" aria-hidden="true">${logo('splash__logo')}</div>
<div class="pt" aria-hidden="true">${logo('pt__logo')}</div>`;

function layout({ key, title, description, body }) {
  return `<!doctype html>
<html lang="tr" class="no-js">
${head({ title, description, key })}
<body class="pg-${key.replace(/^p-.*/, 'proje')}">
<div class="bg" aria-hidden="true"><i class="bg__a"></i><i class="bg__b"></i><i class="bg__c"></i></div>
${curtains}
${skDefs}
<a class="skip" href="#icerik">İçeriğe geç</a>
${header(key)}
<main id="icerik">
${body}
</main>
${footer()}
${extras()}
<script src="/assets/js/site.js?v=${V}" defer></script>
</body>
</html>
`;
}

const pband = ({ h1, lead = '', trail = '', sk = 'plan' }) => `<section class="pband">
  <div class="wrap">
    ${sk ? sheet(sk) : ''}
    ${trail ? `<nav class="crumbs" aria-label="Sayfa yolu">${trail}</nav>` : ''}
    <h1>${h1}</h1>
    ${lead ? `<p class="pband__lead">${lead}</p>` : ''}
  </div>
</section>`;

// Proje kartı (ana sayfa + projeler sayfası): büyük görsel + metin, sıra dönüşümlü
const projectRow = (p, i) => `<article class="prow${i % 2 ? ' prow--flip' : ''}">
  <a class="prow__img" href="/projeler/${p.slug}/" tabindex="-1" aria-hidden="true">${pimg(p, p.card, { alt: '', sizes: '(max-width: 900px) 94vw, 58vw' })}</a>
  <div class="prow__txt">
    <p class="prow__tone">${p.tone}</p>
    <h2><a href="/projeler/${p.slug}/">${p.name}</a></h2>
    <p>${p.short}</p>
    <ul class="prow__facts">${p.facts.slice(0, 3).map(([n, t]) => `<li><b>${n}</b><span>${t}</span></li>`).join('')}</ul>
    ${btn(`/projeler/${p.slug}/`, 'Projeyi incele', 'btn--line')}
  </div>
</article>`;

// Yapılış filmi: tek <video>, JS aşama adını ve ilerlemeyi gösterir; birden çok projede bitince sıradakine geçer
const filmList = (list) => list.map((p) => ({ name: p.name, href: `/projeler/${p.slug}/`, src: `/assets/video/${film.videos[p.slug]}.mp4?v=${V}`, poster: `/assets/video/${film.videos[p.slug]}-poster.webp?v=${V}`, stages: film.stages[p.slug] }));
const filmUi = (list, tabs) => `<div class="film__ui">
      <ol class="film__bar" aria-hidden="true">${list[0].stages.map(() => '<li><i></i></li>').join('')}</ol>
      ${tabs ? `<div class="film__tabs" role="group" aria-label="Proje videosu seç">${list.map((p, i) => `<button type="button" data-film-go="${i}" aria-pressed="${i ? 'false' : 'true'}">${p.name}</button>`).join('')}</div>` : ''}
      <button class="film__pp" type="button" aria-label="Videoyu durdur">${ic.pause}${ic.play}</button>
    </div>`;
const filmVideo = (list, label) => `<video class="film__v" muted playsinline preload="metadata" poster="${list[0].poster}" src="${list[0].src}" aria-label="${esc(label)}" data-film-list='${JSON.stringify(list).replace(/'/g, '&#39;')}' data-film-stages='${JSON.stringify(list[0].stages)}'></video>`;

// Kayan şerit: proje adları (dekoratif, ekran okuyucudan gizli)
const marquee = () => {
  const names = [...projects.map((p) => p.name), cafe.name, 'Kavramı olan evler'];
  const row = [...names, ...names].map((n) => `<span>${n}</span><i></i>`).join('');
  return `<div class="marq" aria-hidden="true"><div class="marq__track">${row}${row}</div></div>`;
};

// Kafe: bordo panel, solda metin, altta yatay kayan dikey görseller
const cafeSection = () => `<section class="sec cafe" id="kafe" aria-labelledby="kafe-h">
  <div class="cafe__panel">
    <div class="wrap cafe__grid">
      <div class="cafe__txt">
        <p class="eyebrow">Mekân tasarımı</p>
        <h2 id="kafe-h">${cafe.name}</h2>
        <p class="cafe__short">${cafe.short}</p>
        <p>${cafe.lead}</p>
        <ul class="cafe__facts">${cafe.facts.map(([n, t]) => `<li><b>${n}</b><span>${t}</span></li>`).join('')}</ul>
      </div>
      <ol class="cafe__ideas">${cafe.ideas.map(([h, t]) => `<li><h3>${h}</h3><p>${t}</p></li>`).join('')}</ol>
    </div>
    <div class="cafe__rail" tabindex="0" role="region" aria-label="Kafe görselleri, yatay kaydırılabilir">
      <ul>${cafe.gallery.map(([n, cap]) => `<li><figure><button class="zoom" type="button" data-full="/assets/img/kafe/${n}.webp" data-cap="${esc(cap)}" aria-label="Büyüt: ${esc(cap)}">${img('kafe', n, { alt: cap, sizes: '(max-width: 700px) 72vw, 340px' })}</button><figcaption>${cap}</figcaption></figure></li>`).join('')}</ul>
    </div>
    <div class="wrap cafe__nav"><button type="button" class="cafe__btn" data-rail="-1" aria-label="Önceki görseller">${ic.prev}</button><button type="button" class="cafe__btn" data-rail="1" aria-label="Sonraki görseller">${ic.next}</button></div>
  </div>
</section>`;



// ---------- Eskizler: boş alanlara kurşun kalem çizimleri, kâğıt ve kalem ----------
// Çizgiler pathLength=1 ile kaydırınca kendini çizer; #sk-el filtresi el titremesi verir. Dekoratif: ekran okuyucudan gizli.
const draw = (svg) => svg.replace(/<(path|rect|circle|line)(?![^>]*pathLength)/g, '<$1 pathLength="1"');
const ticks = (x0, x1, y, step, h) => { let d = ''; for (let x = x0, k = 0; x <= x1; x += step, k++) d += `M${x} ${y}v${k % 5 ? -h : -h * 2}`; return d; };
const SK = {
  plan: `<svg class="sk__svg" viewBox="0 0 300 220"><path d="M20 30H282M20 190H282M30 20V200M272 20V200"/><path d="M150 30V118M150 146V190M30 110H112M190 110H272"/><path class="c" d="M150 118A26 26 0 0 0 124 144M112 110H124"/><path d="M60 27H100M60 33H100M200 187H240M200 193H240M269 60V96M275 60V96"/><rect x="48" y="132" width="52" height="40"/><path d="M48 142H100"/><circle cx="222" cy="152" r="17"/><circle cx="222" cy="152" r="6" class="c"/><path class="c" d="M30 10H272M30 6V14M272 6V14M150 6V14"/><path d="M246 70 252 52 258 70M252 52V78"/><path class="h" d="M150 40l8-8M150 52l8-8M150 64l8-8M150 76l8-8M150 88l8-8M150 100l8-8"/><text x="84" y="22">6,10</text><text x="200" y="22">6,10</text><text x="248" y="92">K</text><text x="58" y="72">salon</text><text x="186" y="72">mutfak</text><text x="50" y="186">yatak</text></svg>`,
  house: `<svg class="sk__svg" viewBox="0 0 360 230"><path class="c" d="M0 122H360M170 70 -40 118M170 190 -40 125M170 70 400 120M170 190 400 125"/><path d="M170 62V196M60 92V176M320 96V172M170 70 56 96M170 190 56 172M170 70 326 100M170 190 326 168"/><path d="M44 92 170 58 340 94"/><path d="M196 92 236 99V160L196 165ZM254 102 296 108V156L254 160Z"/><path class="c" d="M216 95V163M275 105V158"/><path d="M106 178V128L134 122V182"/><path class="h" d="M64 150l12-10M64 162l18-15M66 172l22-18M80 174l20-16"/><path d="M338 172C326 166 324 150 334 144 330 132 342 122 352 128 362 122 372 136 366 146 374 156 364 170 352 168 348 172 342 173 338 172ZM350 168V196"/><path d="M20 198C80 196 140 200 200 197S300 199 352 197"/></svg>`,
  street: `<svg class="sk__svg" viewBox="0 0 1200 130" preserveAspectRatio="xMidYMax meet"><path d="M0 118C200 116 400 120 600 117S1000 119 1200 117"/><path d="M70 118V66L122 34 174 66V118M90 118V92H108V118M138 80H158V98H138Z"/><path d="M290 118V78H430V118M300 78A60 46 0 0 1 420 78M330 54A30 24 0 0 1 390 54M360 30V18M452 118V24M447 34 452 10 457 34M268 118V60M263 68 268 46 273 68"/><path class="c" d="M300 98H420M300 104H420"/><path d="M548 74H712V40H548ZM568 74V118M628 74V118M688 74V118M560 52H700"/><path d="M770 118V84A20 20 0 0 1 810 84V118M810 84A20 20 0 0 1 850 84V118M850 84A20 20 0 0 1 890 84V118M770 84V62H890V84"/><path d="M950 118C980 44 1052 34 1100 80L1126 118M968 118C996 66 1046 58 1086 92"/><path d="M220 118V96M210 98C200 80 214 66 220 72 228 62 242 80 232 96 230 102 214 102 210 98ZM516 118V92M506 94C496 74 512 62 518 68 528 58 540 78 528 92 524 98 510 98 506 94ZM1160 118V90M1150 92C1140 72 1156 60 1162 66 1172 56 1184 76 1172 90 1168 96 1154 96 1150 92Z"/><path class="c" d="M70 126H174M66 122V130M178 122V130M548 30H712M544 26V34M716 26V34"/><text x="104" y="128">8,00</text><text x="612" y="24">16,40</text></svg>`,
  compass: `<svg class="sk__svg" viewBox="0 0 220 230"><circle cx="108" cy="26" r="7"/><path d="M108 19V4M103 32 68 196M113 32 152 196M68 196 66 206M152 196 154 206M90 104H128"/><path class="c" d="M28 214A132 132 0 0 1 154 206M22 214H210"/><path class="c" d="M66 206 160 206" stroke-dasharray=".02 .02"/></svg>`,
  square: `<svg class="sk__svg" viewBox="0 0 240 200"><path d="M20 186V26L180 186ZM46 160V90L116 160Z"/><path class="c" d="${ticks(30, 170, 186, 7, 5)}"/><path class="c" d="${ticks(20, 20, 0, 1, 0)}M20 40h5M20 54h5M20 68h9M20 82h5M20 96h5M20 110h9M20 124h5M20 138h5M20 152h9M20 166h5"/></svg>`,
  arches: `<svg class="sk__svg" viewBox="0 0 320 150"><path d="M10 140H310M20 140V70A30 30 0 0 1 80 70V140M80 70A30 30 0 0 1 140 70V140M140 70A30 30 0 0 1 200 70V140M200 70A30 30 0 0 1 260 70V140M260 70A25 25 0 0 1 300 70V140M20 70V40H300V70M16 40H304M24 32H296"/><path class="c" d="M50 70V140M110 70V140M170 70V140M230 70V140"/><path class="h" d="M24 44l6-6M36 44l6-6M48 44l6-6M60 44l6-6M72 44l6-6M84 44l6-6"/><text x="138" y="26">kemer dizisi</text></svg>`,
};
const pencil = `<svg class="sk__pencil" viewBox="0 0 300 40"><path d="M42 12 14 20 42 28Z" fill="#ead6b8"/><path d="M14 20 23 17.4V22.6Z" fill="#2b3140"/><rect x="42" y="12" width="210" height="16" fill="#c49c74"/><rect x="42" y="17.5" width="210" height="5" fill="#d6b48f"/><rect x="252" y="11" width="18" height="18" fill="#bdb5a8"/><path d="M257 11V29M262 11V29M267 11V29" stroke="#8f877b" stroke-width="1"/><rect x="270" y="12" width="20" height="16" rx="4" fill="#a8505d"/></svg>`;
const sketch = (k, cls = '') => `<div class="sk sk--${cls || k}" aria-hidden="true">${draw(SK[k])}</div>`;
const sheet = (k = 'plan', cls = 'sheet') => `<div class="sk sk--${cls}" aria-hidden="true"><div class="sk__paper">${draw(SK[k])}</div>${pencil}</div>`;
const skDefs = `<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><filter id="sk-el" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="7"/><feDisplacementMap in="SourceGraphic" scale="2.6"/></filter></svg>`;

// ---------- Blog: mimarlığın akışı ----------
// Kapak çizimleri: her mimarın fikrini anlatan tek çizgi diyagram (fotoğraf değil, telif yok)
const motifs = {
  kubbe: '<path d="M120 175A80 80 0 0 1 280 175M80 205A50 50 0 0 1 120 175M280 175A50 50 0 0 1 320 205M80 205V250H320V205M200 95V78M55 250V92M345 250V92M49 94 55 58 61 94M339 94 345 58 351 94M120 250V215M160 250V215M240 250V215M280 250V215"/>',
  kemer: '<path d="M60 255Q200-35 340 255M105 255Q200 45 295 255M150 255Q200 125 250 255M40 255H360"/>',
  konsol: '<rect x="60" y="112" width="210" height="14"/><rect x="140" y="162" width="220" height="14"/><rect x="90" y="212" width="180" height="14"/><rect x="182" y="58" width="26" height="196"/><path d="M300 232v40M316 236v36M332 233v39M40 272H370"/>',
  bauhaus: '<rect x="62" y="92" width="122" height="122"/><circle cx="242" cy="153" r="62"/><path d="M290 216 335 120 380 216Z"/>',
  pilotis: '<rect x="80" y="88" width="240" height="82"/><rect x="100" y="112" width="200" height="24"/><path d="M110 170v76M170 170v76M230 170v76M290 170v76M50 246H350M140 88Q180 58 220 88"/>',
  izgara: '<rect x="48" y="90" width="304" height="10"/><path d="M120 100V240M280 100V240M70 165H185M205 132V240M228 200H340"/><rect x="38" y="240" width="324" height="8"/>',
  dalga: '<path d="M40 110C95 45 140 175 200 110S305 45 360 110M40 160C95 95 140 225 200 160S305 95 360 160M40 210C95 145 140 275 200 210S305 145 360 210"/>',
  daire: '<rect x="100" y="50" width="200" height="200"/><circle cx="200" cy="150" r="72"/><path d="M200 92 252 182H148Z"/>',
  egri: '<path d="M50 200H350M92 200A50 32 0 0 1 192 200M222 170A55 36 0 0 0 332 170M222 170H332M48 245Q200 285 352 245"/><rect x="186" y="58" width="14" height="142"/><rect x="204" y="58" width="14" height="142"/>',
  cikma: '<path d="M55 95H345L300 58H100ZM85 170 112 200M315 170 288 200"/><rect x="80" y="95" width="240" height="75"/><rect x="112" y="170" width="176" height="80"/><path d="M60 250H340"/><rect x="100" y="110" width="18" height="44"/><rect x="136" y="110" width="18" height="44"/><rect x="172" y="110" width="18" height="44"/><rect x="210" y="110" width="18" height="44"/><rect x="246" y="110" width="18" height="44"/><rect x="282" y="110" width="18" height="44"/>',
  hac: '<rect x="110" y="40" width="180" height="220"/><rect class="m-fill" x="196" y="72" width="8" height="160"/><rect class="m-fill" x="150" y="122" width="100" height="8"/><path class="m-soft" d="M200 232 140 260M200 232 260 260M200 232V260"/>',
  akis: '<path d="M30 230C120 230 140 80 240 92S340 170 372 120M30 200C110 200 150 60 250 70S350 140 372 92M30 260C130 262 170 118 262 124S352 196 372 168M30 170C100 168 160 40 258 48"/>',
};
const motif = (a, cls = '') => `<svg class="motif ${cls}" viewBox="0 0 400 300" aria-hidden="true" focusable="false">${motifs[a.motif].replace(/<(path|rect|circle)/g, '<$1 pathLength="1"')}</svg>`;
const firstYear = (a) => (a.life.match(/\d{4}/) || [''])[0];
const readMin = (a) => Math.max(1, Math.ceil([a.idea, ...a.paras, a.lesson, ...a.works.flat()].join(' ').split(/\s+/).length / 150)); // Türkçe ~150 kelime/dk
const acard = (a, i, tag = 'li') => `<${tag} class="acard acard--${a.tone}">
  <a class="acard__cov" href="/blog/${a.slug}/" tabindex="-1" aria-hidden="true"><span class="acard__no">${String(i + 1).padStart(2, '0')}</span><span class="acard__yr">${a.life}</span>${motif(a)}</a>
  <div class="acard__txt"><p class="acard__meta">${a.era} · ${readMin(a)} dk</p><h3><a href="/blog/${a.slug}/">${a.name}</a></h3><p>${a.idea}</p></div>
</${tag}>`;
const crumbs = (...items) => items.map(([h, t]) => (h ? `<a href="${h}">${t}</a>` : `<span aria-current="page">${t}</span>`)).join('<span aria-hidden="true">/</span>');

function blogPage() {
  const [f, ...rest] = architects;
  const body = `${pband({ h1: 'Mimarlığın akışı', lead: 'Mimar Sinan\'ın kubbesinden Zaha Hadid\'in akan yüzeylerine, mimarlığın yönünü değiştiren on iki mimar. Her yazıda ne değiştirdiklerini, üç yapılarını ve bizim masamıza ne bıraktıklarını anlatıyoruz.', trail: crumbs(['/', 'Ana sayfa'], [null, 'Mimarlığın akışı']) })}
<section class="tline-sec" aria-label="Zaman çizelgesi">
  <div class="wrap"><ol class="tline">${architects.map((a) => `<li><a href="/blog/${a.slug}/"><b>${firstYear(a)}</b><span>${a.name}</span></a></li>`).join('')}</ol></div>
</section>
<section class="sec blog">
  <div class="wrap">
    <article class="afeat acard--${f.tone}">
      <a class="afeat__cov" href="/blog/${f.slug}/" tabindex="-1" aria-hidden="true"><span class="acard__yr">${f.life}</span>${motif(f)}</a>
      <div class="afeat__txt">
        <p class="eyebrow">Öne çıkan · ${f.era}</p>
        <h2><a href="/blog/${f.slug}/">${f.name}</a></h2>
        <p class="afeat__idea">${f.idea}</p>
        <p>${f.paras[0]}</p>
        ${btn(`/blog/${f.slug}/`, 'Yazıyı oku', 'btn--line')}
      </div>
    </article>
    <ol class="agrid" start="2">${rest.map((a, k) => acard(a, k + 1)).join('')}</ol>
  </div>
</section>`;
  return layout({ key: 'blog', title: 'Mimarlığın akışı — Blog — Gökmen Design', description: 'Mimarlığın yönünü değiştiren on iki mimar: Mimar Sinan, Gaudí, Wright, Gropius, Le Corbusier, Mies van der Rohe, Aalto, Kahn, Niemeyer, Sedad Hakkı Eldem, Tadao Ando ve Zaha Hadid.', body });
}

function blogPost(a, i) {
  const prev = architects[i - 1], next = architects[i + 1] || architects[0];
  const body = `${pband({ h1: a.name, lead: a.idea, trail: crumbs(['/', 'Ana sayfa'], ['/blog/', 'Mimarlığın akışı'], [null, a.name]), sk: 'square' })}
<section class="post-cov">
  <div class="wrap"><div class="post__cov acard--${a.tone}"><span class="post__yr">${a.life}</span><span class="post__no">${String(i + 1).padStart(2, '0')} / ${architects.length}</span>${motif(a)}</div></div>
</section>
<section class="sec post">
  <div class="wrap post__grid">
    <aside class="post__meta" aria-label="Künye">
      <dl>
        <div><dt>Yaşam</dt><dd>${a.life}</dd></div>
        <div><dt>Köken</dt><dd>${a.origin}</dd></div>
        <div><dt>Akım</dt><dd>${a.era}</dd></div>
        <div><dt>Okuma</dt><dd>${readMin(a)} dakika</dd></div>
      </dl>
      <p class="post__h">Üç yapı</p>
      <ol class="post__works">${a.works.map(([n, w, y]) => `<li><b>${n}</b><span>${w} · ${y}</span></li>`).join('')}</ol>
    </aside>
    <article class="post__body">
      <h2>Ne değiştirdi?</h2>
      ${a.paras.map((t, k) => `<p${k ? '' : ' class="post__first"'}>${t}</p>`).join('\n      ')}
      <div class="post__lesson"><p class="post__h">Bizim masamızda</p><p>${a.lesson}</p></div>
    </article>
  </div>
</section>
<section class="sec pnav-sec">
  <div class="wrap pnav">
    ${prev ? `<a class="pnav__a" href="/blog/${prev.slug}/"><small>${ic.prev} Önceki</small><b>${prev.name}</b><span>${prev.life}</span></a>` : '<span></span>'}
    <a class="pnav__a pnav__a--next acard--${next.tone}" href="/blog/${next.slug}/"><small>${i + 1 < architects.length ? 'Sıradaki' : 'Baştan başla'} ${ic.next}</small><b>${next.name}</b><span>${next.life}</span></a>
  </div>
</section>`;
  return layout({ key: 'b-' + a.slug, title: `${a.name} — Mimarlığın akışı — Gökmen Design`, description: `${a.name} (${a.life}): ${a.idea}`, body });
}

// ---------- Sayfalar ----------
function homePage() {
  const list = filmList(projects.filter((p) => film.videos[p.slug]));
  const body = `<section class="hero hero--film">
  <div class="hero__frame" data-film>
    ${filmVideo(list, 'Evlerin plandan bitmiş hale yapılış aşamaları')}
    <div class="hero__shade" aria-hidden="true"></div>
    <div class="hero__content">
      <h1 class="hero__h">Kavramı olan evler</h1>
      <p>Gökmen Design her evi tek bir fikirden kurar: bir nesne, bir hareket, bir alışkanlık. Plandan çatıya, o fikir her aşamada kendini gösterir.</p>
      ${btn('/projeler/', 'Projeleri gör', 'btn--light')}
    </div>
    ${filmUi(list, true)}
  </div>
</section>

${marquee()}

<section class="sec intro">
  ${sheet('plan', 'sheet sk--intro')}
  ${sketch('street')}
  <div class="wrap intro__grid">
    <div><p class="eyebrow">Stüdyo</p><h2>Bir ev, içinde yaşayacak insanların ortak noktasından başlar.</h2></div>
    <div class="intro__txt">
      <p>Bir astronomla bir saat ustasının ortak noktası zamanı ölçmek; bir tercümanla bir restoran sahibininki ise ortadaki bir masa. Biz bu kesişimi bulup somut bir nesneye çeviriyoruz: bir güneş saati, dönen bir tabla.</p>
      <p>Sonra o nesnenin kuralını plana koyuyoruz. Duvarlar, odaların sırası, ışığın nereden geldiği, mobilyanın ölçüsü hep bu kuraldan çıkıyor. Kavramı evden çıkardığınızda ev de değişiyorsa, doğru yoldayız.</p>
    </div>
  </div>
  <div class="wrap"><ul class="stats">${[[projects.length, 'ev, her biri tek bir kavramla'], [1, 'kafe, sökmeden yeniden yorumlandı'], [steps.length, 'adımlık süreç, ilk görüşmeden teslime'], [architects.length, 'mimar, blogda mimarlığın akışı']].map(([n, t]) => `<li><b>${String(n).padStart(2, '0')}</b><span>${t}</span></li>`).join('')}</ul></div>
</section>

<section class="sec works">
  ${sketch('house')}
  ${sketch('square', 'square sk--sq1')}
  <div class="wrap">
    <header class="ttl ttl--split"><div><p class="eyebrow">Projeler</p><h2>Seçili projeler</h2></div><div><p>Beş ev, bir kafe. Güneş Saati bir astronom ile bir saat ustası için; diğer dördü, ortak hobisi çay olan bir tercüman ile bir restoran sahibi için aynı arsada denenmiş dört ayrı fikir.</p>${btn('/projeler/', 'Tüm projeler', 'btn--line')}</div></header>
    <div class="pbento">
      ${projects.map((p, i) => `<a class="pcard pcard--${i}" href="/projeler/${p.slug}/">${pimg(p, p.card, { alt: '', sizes: i === 0 ? '(max-width: 900px) 94vw, 58vw' : i < 3 ? '(max-width: 900px) 94vw, 42vw' : '(max-width: 900px) 94vw, 34vw' })}<div class="pcard__txt"><span class="pcard__no">${String(i + 1).padStart(2, '0')}</span><p class="pcard__tone">${p.tone}</p><h3>${p.name}</h3><p class="pcard__short">${p.short}</p><span class="pcard__go">Projeyi incele ${ic.arrow}</span></div></a>`).join('\n      ')}
      <a class="pcard pcard--cafe" href="#kafe">${img('kafe', cafe.gallery[0][0], { alt: '', sizes: '(max-width: 900px) 94vw, 42vw' })}<div class="pcard__txt"><span class="pcard__no">${String(projects.length + 1).padStart(2, '0')}</span><p class="pcard__tone">Mekân tasarımı</p><h3>${cafe.name}</h3><p class="pcard__short">${cafe.short}</p><span class="pcard__go">Kafeye in ${ic.arrow}</span></div></a>
    </div>
  </div>
</section>

<section class="sec method">
  <div class="wrap method__grid">
    <header class="ttl method__head"><p class="eyebrow">Süreç</p><h2>Nasıl çalışıyoruz</h2>
      <div class="method__txt">
        <p class="method__lead">İlk tanışmadan anahtar teslimine yedi adım. Hepsinin ortak kuralı tek: kavram evden çıkarıldığında ev de değişmeli.</p>
        <p>Süreç bir şablon değil. Her evde aynı yedi adımı izliyoruz ama her adımın ağırlığı o evde yaşayacak insanlara göre değişiyor: bazen arsanın eğimi bütün planı belirliyor, bazen bir mesleğin küçük bir alışkanlığı.</p>
        <p>Bir adımı sizinle birlikte onaylamadan sonrakine geçmiyoruz. Böylece şantiyede sürpriz değil, önceden konuşulmuş kararlar oluyor; değiştirmek istediğiniz şeyi kâğıt üzerindeyken, en ucuz hâlindeyken değiştiriyoruz.</p>
        <p>Her adımın sonunda elinizde somut bir şey kalıyor:</p>
        <ul class="method__out">${['Dinleme notları', 'Güneş ve rüzgâr haritası', 'Kavram özeti', 'Plan çizimleri', 'Malzeme panosu', 'Render ve yapılış filmi', 'Uygulama projesi'].map((t) => `<li>${t}</li>`).join('')}</ul>
      </div>
    </header>
    <ol class="steps">${steps.map((s, i) => `<li class="step"><span class="step__n" aria-hidden="true">0${i + 1}</span><div><h3>${s.h}</h3><p>${s.p}</p></div></li>`).join('')}</ol>
  </div>
</section>

${cafeSection()}

<section class="sec bteaser" aria-labelledby="blog-h">
  ${sketch('compass')}
  ${sketch('house', 'house sk--h2')}
  <div class="wrap">
    <header class="ttl ttl--split"><div><p class="eyebrow">Blog</p><h2 id="blog-h">Mimarlığın akışı</h2></div><div><p>Sinan'dan Hadid'e, mimarlığın yönünü değiştiren on iki mimar ve onlardan masamıza kalanlar.</p>${btn('/blog/', 'Bütün yazılar', 'btn--line')}</div></header>
  </div>
  <div class="brail" tabindex="0" role="region" aria-label="Blog yazıları, yatay kaydırılabilir"><ol>${architects.map((a, i) => acard(a, i)).join('')}</ol></div>
  <div class="wrap brail__nav"><button type="button" class="brail__btn" data-brail="-1" aria-label="Önceki yazılar">${ic.prev}</button><button type="button" class="brail__btn" data-brail="1" aria-label="Sonraki yazılar">${ic.next}</button></div>
</section>

<section class="sec masters-teaser">
  ${sketch('arches')}
  <div class="wrap mt__grid">
    <div class="mt__txt">
      <p class="eyebrow">İlham</p>
      <h2>Baktığımız ustalar</h2>
      <p>Mobilyayı mekândan ayırmayan, malzemenin birleştiği yeri bile tasarlayan İtalyan iç mimarlar bizim için sürekli bir kaynak. Ponti'den Scarpa'ya, Aulenti'den Sottsass'a altı usta ve onlardan öğrendiklerimiz.</p>
      ${btn('/italyan-ustalar/', 'İtalyan ustalar', 'btn--line')}
    </div>
    <ul class="mt__names">${masters.map((m) => `<li><a href="/italyan-ustalar/#${slug(m.name)}"><b>${m.name}</b><span>${m.work}</span></a></li>`).join('')}</ul>
  </div>
</section>`;
  return layout({ key: 'home', title: 'Gökmen Design — kavramı olan evler', description: site.description, body });
}

function slug(s) {
  return s.toLocaleLowerCase('tr').replace(/ı/g, 'i').replace(/ğ/g, 'g').replace(/ü/g, 'u').replace(/ş/g, 's').replace(/ö/g, 'o').replace(/ç/g, 'c').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function projectsPage() {
  const body = `${pband({ h1: 'Projeler', lead: 'Her proje bir çiftle, onların meslekleriyle ve günlerinin nasıl geçtiğiyle başladı. Beş ev, beş ayrı kavram: biri zamanı anlatıyor; dördü aynı çiftin ortak tutkusundan, çaydan çıkıyor: bir sofra, bir çaydanlık, bir serander ve bir sepet.', sk: 'house' })}
<section class="sec works works--page">
  <div class="wrap">${projects.map(projectRow).join('\n')}</div>
</section>

${cafeSection()}`;
  return layout({ key: 'projeler', title: 'Projeler — Gökmen Design', description: 'Güneş Saati, Döner Tabla, Çaydanlık, Serander ve Sepet evleri ile kafe tasarımı: Gökmen Design projeleri.', body });
}

function projectPage(p, i) {
  const next = projects[(i + 1) % projects.length];
  const body = `<section class="pband pband--proje">
  <div class="wrap">
    <nav class="crumbs" aria-label="Sayfa yolu"><a href="/projeler/">Projeler</a><span aria-hidden="true">/</span><span>${p.name}</span></nav>
    <h1>${p.name}</h1>
    <p class="pband__lead">${p.short}</p>
  </div>
  <div class="wrap">${film.videos[p.slug] ? `<div class="cover cover--film" data-film>${filmVideo(filmList([p]), `${p.name}: plandan bitmiş eve yapılış aşamaları`)}${filmUi(filmList([p]), false)}</div>` : `<div class="cover">${pimg(p, p.cover, { alt: `${p.name}: dışarıdan görünüş`, sizes: '(max-width: 1240px) 94vw, 1200px', eager: true })}</div>`}</div>
</section>

<section class="sec idea">
  <div class="wrap idea__grid">
    <div>
      <p class="eyebrow">Kavram</p>
      <h2>Fikir</h2>
      <p class="idea__lead">${p.lead}</p>
      <p class="idea__tone"><span>Malzeme</span>${p.tone}</p>
    </div>
    <ul class="facts">${p.facts.map(([n, t]) => `<li><b>${n}</b><span>${t}</span></li>`).join('')}</ul>
  </div>
</section>

<section class="sec thoughts">
  <div class="wrap">
    <header class="ttl"><p class="eyebrow">Tasarım kararları</p><h2>Bu ev şunlar düşünülerek tasarlandı</h2></header>
    ${p.thoughts.map((t, k) => `<article class="thought${k % 2 ? ' thought--flip' : ''}">
      <figure class="thought__img"><button class="zoom" type="button" data-full="/assets/img/${p.dir}/${t.img}.webp" data-cap="${esc(t.alt)}" aria-label="Büyüt: ${esc(t.alt)}">${pimg(p, t.img, { alt: t.alt, sizes: '(max-width: 900px) 94vw, 54vw' })}</button></figure>
      <div class="thought__txt"><h3>${t.h}</h3><p>${t.p}</p></div>
    </article>`).join('\n')}
  </div>
</section>

<section class="sec gallery-sec">
  <div class="wrap">
    <header class="ttl"><p class="eyebrow">Galeri</p><h2>Mekânlar</h2></header>
    <ul class="gallery">${p.gallery.map(([n, cap]) => `<li><figure><button class="zoom" type="button" data-full="/assets/img/${p.dir}/${n}.webp" data-cap="${esc(cap)}" aria-label="Büyüt: ${esc(cap)}">${pimg(p, n, { alt: cap, sizes: '(max-width: 700px) 94vw, 46vw' })}</button><figcaption>${cap}</figcaption></figure></li>`).join('')}</ul>
  </div>
</section>

<section class="sec plan-sec">
  <div class="wrap plan__grid">
    <div class="plan__txt"><p class="eyebrow">Çizim</p><h2>Plan</h2><p>${p.plan[1]}.</p><p class="plan__hint">Büyütmek için çizime dokunun.</p></div>
    <figure class="plan__img"><button class="zoom" type="button" data-full="/assets/img/${p.dir}/${p.plan[0]}.webp" data-cap="${esc(p.plan[1])}" aria-label="Planı büyüt">${pimg(p, p.plan[0], { alt: p.plan[1], sizes: '(max-width: 900px) 94vw, 60vw' })}</button></figure>
  </div>
</section>

<section class="sec nextp">
  <div class="wrap">
    <a class="nextp__card" href="/projeler/${next.slug}/">
      ${pimg(next, next.card, { alt: '', sizes: '(max-width: 900px) 94vw, 1200px' })}
      <span class="nextp__txt"><small>Sıradaki proje</small><b>${next.name}</b>${ic.arrow}</span>
    </a>
  </div>
</section>`;
  return layout({ key: 'p-' + p.slug, title: `${p.name} — Gökmen Design`, description: p.short, body });
}

function mastersPage() {
  const body = `${pband({ h1: 'İtalyan ustalar', lead: 'Kavramdan mekâna giderken sık sık İtalyan iç mimarlara dönüyoruz. Onlar mobilyayı, ışığı ve malzemeyi mekânın kendisi kadar ciddiye aldı. Aşağıda en çok baktığımız altı usta, birer eserleri ve onlardan öğrendiklerimiz var.', sk: 'arches' })}
<section class="sec masters">
  <div class="wrap">
    <ol class="mlist">${masters.map((m, i) => `<li class="master master--t${i % 3}" id="${slug(m.name)}">
      <div class="master__head"><p class="master__life">${m.life}</p><h2>${m.name}</h2></div>
      <div class="master__body">
        <p class="master__work"><b>${m.work}</b><span>${m.where}</span></p>
        <p>${m.p}</p>
        <p class="master__learn"><span>Öğrendiğimiz</span>${m.learn}</p>
      </div>
    </li>`).join('')}</ol>
  </div>
</section>`;
  return layout({ key: 'ustalar', title: 'İtalyan ustalar — Gökmen Design', description: 'Gio Ponti, Carlo Scarpa, Piero Portaluppi, Franco Albini, Gae Aulenti ve Ettore Sottsass: Gökmen Design\'ın baktığı İtalyan iç mekân ustaları.', body });
}

function notFound() {
  return layout({ key: '404', title: 'Sayfa bulunamadı — Gökmen Design', description: 'Aradığınız sayfa bulunamadı.', body: `${pband({ h1: 'Sayfa bulunamadı', lead: 'Aradığınız sayfa taşınmış ya da hiç olmamış olabilir.' })}<section class="sec"><div class="wrap">${btn('/', 'Ana sayfaya dön', 'btn--line')}</div></section>` });
}

// ---------- Yaz ----------
// GitHub Pages alt klasörü: BASE_PATH=/gokmen-design ile derlenince kök-göreli yollar (/assets/…, /projeler/…) ön ek alır.
// Yerelde BASE_PATH boş → hiçbir şey değişmez. Tam URL'lere (https://…) dokunmaz.
const BASE = (process.env.BASE_PATH || '').replace(/\/$/, '');
const rebase = (html) => !BASE ? html : html
  .replace(/\b(href|src|poster|content|action|data-[a-z-]+)="\/(?!\/)/g, `$1="${BASE}/`)
  .replace(/\b(srcset|imagesrcset)="([^"]*)"/g, (_, a, v) => `${a}="${v.replace(/(^|,\s*)\/(?!\/)/g, `$1${BASE}/`)}"`)
  .replace(/"(href|src|poster)":"\/(?!\/)/g, `"$1":"${BASE}/`);
const write = (rel, html) => { const f = join(OUT, rel); mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, rebase(html)); };
write('index.html', homePage());
write('projeler/index.html', projectsPage());
projects.forEach((p, i) => write(`projeler/${p.slug}/index.html`, projectPage(p, i)));
write('italyan-ustalar/index.html', mastersPage());
write('blog/index.html', blogPage());
architects.forEach((a, i) => write(`blog/${a.slug}/index.html`, blogPost(a, i)));
write('404.html', notFound());
// Google: site haritası + robots
const today = new Date().toISOString().slice(0, 10);
writeFileSync(join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${PAGES.map((u) => `  <url><loc>${site.url}${u}</loc><lastmod>${today}</lastmod><priority>${u === '/' ? '1.0' : u.split('/').length > 3 ? '0.7' : '0.8'}</priority></url>`).join('\n')}\n</urlset>\n`);
writeFileSync(join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`);
// favicon: simge (ö + imleç + tutamaç), koyu ink; imleç + tutamaç sitenin bordosu
writeFileSync(join(OUT, 'favicon.svg'), readFileSync(join(IMG, 'logo/gokmen-simge.svg'), 'utf8').replace('#141414', '#3a2a1f').replaceAll('#2A5BFF', '#772C3C'));
console.log(`ok: ${6 + 1 + architects.length} sayfa`);
