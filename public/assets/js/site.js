// Gökmen Design — etkileşimler ve hareket (bağımlılık yok). "Hareketi azalt" açıksa yalnız temel işlevler çalışır.
(() => {
  const root = document.documentElement;
  root.classList.remove('no-js');
  root.classList.add('js');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  // ---------- Üst menü: aşağı kaydırınca gizlenir, yukarı kaydırınca geri gelir ----------
  const header = document.querySelector('[data-header]');
  const totop = document.querySelector('.totop');
  let raf = 0, lastY = window.scrollY;
  const onScroll = () => {
    raf = 0;
    const y = Math.max(0, window.scrollY), dy = y - lastY;
    header?.classList.toggle('is-scrolled', y > 40);
    if (header && Math.abs(dy) > 6) {
      const keep = root.classList.contains('menu-open') || header.contains(document.activeElement);
      header.classList.toggle('is-hidden', dy > 0 && y > 140 && !keep);
      lastY = y;
    }
    if (y < 140) header?.classList.remove('is-hidden');
    totop?.classList.toggle('is-visible', y > 600);
  };
  header?.addEventListener('focusin', () => header.classList.remove('is-hidden'));
  onScroll();
  window.addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(onScroll); }, { passive: true });
  totop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }));

  // ---------- Mobil menü ----------
  const burger = document.querySelector('.burger');
  const mnav = document.getElementById('mobil-menu');
  let menuTimer = 0;
  const isOpen = () => burger?.getAttribute('aria-expanded') === 'true';
  const setMenu = (open) => {
    if (!burger || !mnav || open === isOpen()) return;
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Menüyü kapat' : 'Menüyü aç');
    root.classList.toggle('menu-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
    clearTimeout(menuTimer);
    if (open) {
      mnav.hidden = false;
      requestAnimationFrame(() => requestAnimationFrame(() => mnav.classList.add('is-open')));
      mnav.querySelector('.mnav__close')?.focus({ preventScroll: true });
    } else {
      mnav.classList.remove('is-open');
      menuTimer = setTimeout(() => { mnav.hidden = true; }, reduce ? 0 : 420);
    }
  };
  burger?.addEventListener('click', () => setMenu(!isOpen()));
  mnav?.addEventListener('click', (e) => {
    if (e.target === mnav || e.target.closest('.mnav__close')) { setMenu(false); burger.focus({ preventScroll: true }); return; }
    if (e.target.closest('a')) setMenu(false);
  });
  mnav?.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab') return;
    const f = [...mnav.querySelectorAll('a[href], button')];
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && isOpen()) { setMenu(false); burger.focus(); } });
  window.addEventListener('resize', () => { if (window.innerWidth > 860) setMenu(false); });

  // ---------- Giriş slaytı: yumuşak geçişli görseller ----------
  const slider = document.querySelector('[data-slider]');
  if (slider) {
    const slides = [...slider.querySelectorAll('.hero__slide')];
    const dots = [...slider.querySelectorAll('[data-go]')];
    let i = 0; let timer = 0;
    const show = (n) => {
      i = (n + slides.length) % slides.length;
      slides.forEach((s, k) => {
        s.classList.toggle('is-active', k === i);
        s.setAttribute('aria-hidden', String(k !== i));
        s.querySelector('a')?.setAttribute('tabindex', k === i ? '0' : '-1');
      });
      dots.forEach((d, k) => (k === i ? d.setAttribute('aria-current', 'true') : d.removeAttribute('aria-current')));
      const nx = slides[(i + 1) % slides.length]?.querySelector('img');
      if (nx && nx.loading === 'lazy') nx.loading = 'eager';
    };
    const play = () => { if (reduce) return; clearInterval(timer); timer = setInterval(() => show(i + 1), 6500); };
    const stop = () => clearInterval(timer);
    dots.forEach((d) => d.addEventListener('click', () => { show(Number(d.dataset.go)); play(); }));
    slider.addEventListener('focusin', stop);
    let sx = null;
    slider.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; }, { passive: true });
    slider.addEventListener('touchend', (e) => { if (sx === null) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) { show(i + (dx < 0 ? 1 : -1)); play(); } sx = null; });
    document.addEventListener('visibilitychange', () => (document.hidden ? stop() : play()));
    play();
  }

  // ---------- Görsel büyütme ----------
  const box = document.querySelector('.lightbox');
  if (box && typeof box.showModal === 'function') {
    const bImg = box.querySelector('img');
    const bCap = box.querySelector('figcaption');
    let last = null;
    document.addEventListener('click', (e) => {
      const z = e.target.closest('.zoom');
      if (!z) return;
      last = z;
      bImg.src = z.dataset.full;
      bImg.alt = z.querySelector('img')?.alt || '';
      bCap.textContent = z.dataset.cap || '';
      box.showModal();
    });
    box.querySelector('.lightbox__close').addEventListener('click', () => box.close());
    box.addEventListener('click', (e) => { if (e.target === box) box.close(); });
    box.addEventListener('close', () => { bImg.removeAttribute('src'); last?.focus(); });
  }

  // ---------- Sayfa geçişi: perde iner, logo belirir; yeni sayfada perde kalkar (boot.js) ----------
  if (!reduce) {
    document.addEventListener('click', (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target.closest('a[href]');
      if (!a || (a.target && a.target !== '_self') || a.hasAttribute('download')) return;
      const u = new URL(a.href, location.href);
      if (u.origin !== location.origin || !/(\/|\.html)$/.test(u.pathname)) return;
      if (u.pathname === location.pathname && u.search === location.search) return;
      e.preventDefault();
      try { sessionStorage.setItem('gd-pt', '1'); } catch { /* depolama yoksa yeni sayfa perdesiz açılır */ }
      root.classList.remove('pt-enter');
      root.classList.add('pt-leave');
      setTimeout(() => { location.href = u.href; }, 560);
    });
    window.addEventListener('pageshow', (e) => { if (e.persisted) root.classList.remove('pt-leave', 'pt-enter'); });
  }

  // ---------- Blog şeridi: oklarla kayar (hareketi azalt açıkken de çalışır) ----------
  document.querySelectorAll('.bteaser').forEach((sec) => {
    const rail = sec.querySelector('.brail');
    const btns = [...sec.querySelectorAll('[data-brail]')];
    if (!rail) return;
    const upd = () => {
      const max = rail.scrollWidth - rail.clientWidth - 2;
      btns.forEach((b) => { b.disabled = b.dataset.brail === '-1' ? rail.scrollLeft <= 2 : rail.scrollLeft >= max; });
    };
    btns.forEach((b) => b.addEventListener('click', () => {
      const w = rail.querySelector('li').getBoundingClientRect().width + 20;
      rail.scrollBy({ left: Number(b.dataset.brail) * w * 2, behavior: reduce ? 'auto' : 'smooth' });
    }));
    rail.addEventListener('scroll', upd, { passive: true });
    window.addEventListener('resize', upd);
    upd();
  });

  const vh = window.innerHeight;
  const below = (el) => el.getBoundingClientRect().top > vh * 0.88;

  if (reduce || !('IntersectionObserver' in window)) {
    document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-in'));
    return;
  }

  // ---------- Başlıkları kelimelere böl ----------
  const splitWords = (h) => {
    if ([...h.childNodes].some((n) => n.nodeType !== 3)) return false;
    const words = h.textContent.trim().split(/\s+/);
    h.textContent = '';
    words.forEach((w, k) => {
      const o = document.createElement('span'); o.className = 'w';
      const s = document.createElement('span'); s.textContent = w; s.style.setProperty('--wi', k);
      o.appendChild(s); h.appendChild(o);
      if (k < words.length - 1) h.appendChild(document.createTextNode(' '));
    });
    return true;
  };

  // Yalnız ekranın altında kalanlar canlandırılır: açılışta görünen içerik yanıp sönmez
  const fresh = [];
  const tag = (el, variant, d) => {
    if (!below(el) || el.parentElement.closest('.reveal')) return;
    el.classList.add('reveal');
    if (variant) el.classList.add(variant);
    if (d !== undefined) el.style.setProperty('--d', d);
    fresh.push(el);
  };
  const idx = (el) => [...el.parentElement.children].indexOf(el) % 6;

  // ---------- Kaydırdıkça kelimeler soluktan koyuya dolar (giriş cümlesi + proje fikri) ----------
  const fills = [...document.querySelectorAll('.intro h2, .idea__lead')].filter((el) => ![...el.childNodes].some((n) => n.nodeType !== 3));
  fills.forEach((el) => {
    const words = el.textContent.trim().split(/\s+/);
    el.textContent = '';
    words.forEach((w, k) => { const sp = document.createElement('span'); sp.className = 'fw'; sp.textContent = w; el.appendChild(sp); if (k < words.length - 1) el.appendChild(document.createTextNode(' ')); });
  });
  if (fills.length) {
    let fraf = 0;
    const fill = () => {
      fraf = 0;
      const h = window.innerHeight;
      fills.forEach((el) => {
        const r = el.getBoundingClientRect();
        const p = Math.max(0, Math.min(1, (h * 0.86 - r.top) / (r.height + h * 0.3)));
        const ws = el.querySelectorAll('.fw');
        const n = Math.round(p * ws.length);
        ws.forEach((w, k) => w.classList.toggle('is-lit', k < n));
      });
    };
    window.addEventListener('scroll', () => { if (!fraf) fraf = requestAnimationFrame(fill); }, { passive: true });
    fill();
  }

  document.querySelectorAll('main h2').forEach((h) => { if (below(h) && splitWords(h)) tag(h, 'rv-words'); });
  // açılışta görünen bölüm başlıklarının çizgisi hemen çizilsin
  document.querySelectorAll('.ttl h2').forEach((h) => { if (!h.classList.contains('reveal')) h.classList.add('is-in'); });
  document.querySelectorAll('.ttl p, .intro__txt p, .idea__lead, .idea__tone, .mt__txt p, .plan__txt p').forEach((el) => tag(el, null, idx(el)));
  document.querySelectorAll('.prow__img, .thought__img, .gallery figure, .plan__img, .nextp__card, .cover:not(.cover--film), .bento__i, .rcard__img').forEach((el) => tag(el, 'rv-img', idx(el)));
  document.querySelectorAll('.prow__txt, .thought__txt').forEach((el) => tag(el, el.closest('.prow--flip, .thought--flip') ? 'rv-left' : 'rv-right'));
  document.querySelectorAll('.step, .facts > li, .mt__names > li, .master, .prow__facts > li').forEach((el) => tag(el, 'rv-zoom', idx(el)));
  document.querySelectorAll('.rcard__txt, .srclist > li, .bento__credit').forEach((el) => tag(el, null, idx(el)));
  document.querySelectorAll('.ftr__in > *').forEach((el, k) => tag(el, null, k));
  document.querySelectorAll('.pcard, .afeat__cov').forEach((el) => tag(el, 'rv-img', idx(el)));
  document.querySelectorAll('.sk').forEach((el) => tag(el, null, 1));
  document.querySelectorAll('.stats > li, .agrid > li, .tline li, .post__cov, .pnav__a').forEach((el) => tag(el, 'rv-zoom', idx(el)));
  document.querySelectorAll('.afeat__txt, .post__meta, .post__body > *, .ttl--split > div').forEach((el) => tag(el, null, idx(el)));

  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
  fresh.forEach((el) => io.observe(el));

  // ---------- Sayfa başlığı harf harf (ekran okuyucu tam metni okur) ----------
  document.querySelectorAll('.pband h1, .hero__h').forEach((h) => {
    const text = h.textContent.trim();
    if (!text || text.length > 40) return;
    h.setAttribute('aria-label', text);
    h.textContent = '';
    let ci = 0;
    text.split(/\s+/).forEach((word, wi, all) => {
      const wd = document.createElement('span'); wd.className = 'wd'; wd.setAttribute('aria-hidden', 'true');
      [...word].forEach((c) => { const ch = document.createElement('span'); ch.className = 'ch'; ch.textContent = c; ch.style.setProperty('--ci', ci++); wd.appendChild(ch); });
      h.appendChild(wd);
      if (wi < all.length - 1) h.appendChild(document.createTextNode(' '));
    });
    h.classList.add('is-split');
  });

  // ---------- Rakamlar sayarak gelir (180 m², 36,9°, 1,20 m …; "10 × 3,5 m" gibi çoklu değerler olduğu gibi kalır) ----------
  const counters = [...document.querySelectorAll('.facts b, .prow__facts b')].filter((b) => below(b) && /^\d+(,\d+)?(?!.*\d)/.test(b.textContent.trim()));
  if (counters.length) {
    const cio = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (!en.isIntersecting) return;
      cio.unobserve(en.target);
      const b = en.target, full = b.textContent.trim();
      const m = full.match(/^(\d+)(?:,(\d+))?(.*)$/);
      const dec = m[2] ? m[2].length : 0;
      const end = Number(m[1] + (m[2] ? '.' + m[2] : ''));
      const t0 = performance.now(), dur = 1400;
      const tick = (t) => {
        const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
        b.textContent = (end * e).toFixed(dec).replace('.', ',') + m[3];
        if (k < 1) requestAnimationFrame(tick); else b.textContent = full;
      };
      requestAnimationFrame(tick);
    }), { threshold: 0.6 });
    counters.forEach((b) => { b.setAttribute('aria-label', b.textContent.trim()); cio.observe(b); });
  }

  // ---------- Kartlar üzerine gelince kalkar ----------
  document.querySelectorAll('.step, .master, .facts > li, .mt__names a, .stats > li').forEach((el) => el.classList.add('lift'));

  if (hover) {
    // Proje görsellerine fareyle hafif üç boyutlu eğim
    document.querySelectorAll('.prow__img, .nextp__card').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.classList.add('is-tilt');
        card.style.transform = `perspective(1100px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg)`;
      });
      card.addEventListener('pointerleave', () => { card.classList.remove('is-tilt'); card.style.transform = ''; });
    });
    // Mıknatıslı odak düğmeleri (ekranda en çok 1-2 tane)
    document.querySelectorAll('.hero__content .btn, .mt__txt .btn').forEach((b) => {
      b.classList.add('magnet');
      b.addEventListener('pointermove', (e) => {
        const r = b.getBoundingClientRect();
        const mx = (e.clientX - r.left - r.width / 2) * 0.3;
        const my = (e.clientY - r.top - r.height / 2) * 0.3;
        b.classList.add('is-pull');
        b.style.translate = `${mx.toFixed(1)}px ${my.toFixed(1)}px`;
      });
      b.addEventListener('pointerleave', () => { b.classList.remove('is-pull'); b.style.translate = ''; });
    });
  }

  // ---------- Görsellerde hafif kaydırma parallaksı (yalnız ekrandakiler) ----------
  const pxEls = [...document.querySelectorAll('.rv-img')].filter((el) => el.querySelector('img'));
  if (pxEls.length) {
    const visible = new Set();
    const pio = new IntersectionObserver((entries) => entries.forEach((en) => (en.isIntersecting ? visible.add(en.target) : visible.delete(en.target))));
    pxEls.forEach((el) => { el.classList.add('px'); pio.observe(el); });
    let praf = 0;
    const step = () => {
      praf = 0;
      const h = window.innerHeight;
      visible.forEach((el) => {
        const r = el.getBoundingClientRect();
        const p = Math.max(-1, Math.min(1, (r.top + r.height / 2 - h / 2) / h));
        el.querySelector('img').style.setProperty('--py', `${(-p * r.height * 0.06).toFixed(1)}px`);
      });
    };
    window.addEventListener('scroll', () => { if (!praf) praf = requestAnimationFrame(step); }, { passive: true });
    step();
  }

  // ---------- Yapılış filmi: aşama adı + ilerleme, birden çok projede bitince sıradaki; ekran dışında durur ----------
  document.querySelectorAll('[data-film]').forEach((box) => {
    const v = box.querySelector('.film__v');
    const list = JSON.parse(v.dataset.filmList);
    let stages = JSON.parse(v.dataset.filmStages);
    const chip = box.querySelector('.film__stage');
    const num = box.querySelector('.film__n');
    const name = box.querySelector('.film__t');
    const bars = [...box.querySelectorAll('.film__bar i')];
    const tabs = [...box.querySelectorAll('[data-film-go]')];
    const pp = box.querySelector('.film__pp');
    let i = 0, cur = -1, userPaused = reduce, onScreen = true, fraf = 0;
    v.loop = list.length === 1;

    const setStage = (k) => {
      if (k === cur) return;
      cur = k;
      if (!chip) return;
      num.textContent = String(k + 1).padStart(2, '0');
      name.textContent = stages[k][1];
      chip.classList.remove('is-swap'); void chip.offsetWidth; chip.classList.add('is-swap');
    };
    const tick = () => {
      fraf = 0;
      const t = v.currentTime, d = v.duration || 0;
      let k = 0;
      stages.forEach(([s0], j) => { if (t >= (j ? s0 + 0.45 : 0)) k = j; });
      setStage(k);
      bars.forEach((b, j) => {
        const a = stages[j][0], z = j + 1 < stages.length ? stages[j + 1][0] : d;
        b.style.setProperty('--p', Math.max(0, Math.min(1, (t - a) / Math.max(0.1, z - a))).toFixed(3));
      });
      if (!v.paused) fraf = requestAnimationFrame(tick);
    };
    const sync = () => {
      box.classList.toggle('is-paused', v.paused);
      pp.setAttribute('aria-label', v.paused ? 'Videoyu oynat' : 'Videoyu durdur');
    };
    const play = () => { if (!userPaused && onScreen) v.play().catch(() => sync()); };
    const load = (n) => {
      i = (n + list.length) % list.length;
      v.poster = list[i].poster; v.src = list[i].src; v.load();
      if (list[i].stages) stages = list[i].stages;
      tabs.forEach((b, j) => b.setAttribute('aria-pressed', String(j === i)));
      cur = -1; setStage(0); bars.forEach((b) => b.style.setProperty('--p', 0));
      play();
    };
    v.addEventListener('play', () => { sync(); if (!fraf) fraf = requestAnimationFrame(tick); });
    v.addEventListener('pause', sync);
    v.addEventListener('seeked', tick);
    v.addEventListener('ended', () => { if (list.length > 1) load(i + 1); });
    tabs.forEach((b) => b.addEventListener('click', () => { userPaused = false; load(Number(b.dataset.filmGo)); }));
    pp.addEventListener('click', () => { if (v.paused) { userPaused = false; play(); } else { userPaused = true; v.pause(); } });
    new IntersectionObserver(([en]) => { onScreen = en.isIntersecting; if (onScreen) play(); else v.pause(); }, { threshold: 0.2 }).observe(box);
    sync();
    // açılış/perde kalkınca başlasın ki "Plan" aşaması kaçmasın
    const wait = root.classList.contains('splash-on') ? 2600 : root.classList.contains('pt-enter') ? 800 : 150;
    setTimeout(play, wait);
  });

  // ---------- Kafe: bordo panel açılır, görsel şeridi okla kayar ----------
  document.querySelectorAll('.cafe__panel').forEach((panel) => {
    const rail = panel.querySelector('.cafe__rail');
    const btns = [...panel.querySelectorAll('[data-rail]')];
    rail.querySelectorAll('li').forEach((li, k) => li.style.setProperty('--k', k));
    const items = rail.querySelectorAll('li');
    const upd = () => {
      const r = rail.getBoundingClientRect();
      const atEnd = items[items.length - 1].getBoundingClientRect().right <= r.right + 2;
      btns.forEach((b) => { b.disabled = b.dataset.rail === '-1' ? rail.scrollLeft <= 2 : atEnd; });
    };
    btns.forEach((b) => b.addEventListener('click', () => {
      const w = rail.querySelector('li').getBoundingClientRect().width + 16;
      rail.scrollBy({ left: Number(b.dataset.rail) * w * 2, behavior: reduce ? 'auto' : 'smooth' });
    }));
    rail.addEventListener('scroll', upd, { passive: true });
    window.addEventListener('resize', upd);
    upd();
    if (reduce || !('IntersectionObserver' in window)) { panel.classList.add('is-open'); rail.classList.add('is-in'); return; }
    const cio = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.classList.add(en.target === panel ? 'is-open' : 'is-in');
      cio.unobserve(en.target);
    }), { threshold: 0.12 });
    cio.observe(panel); cio.observe(rail);
  });
})();
