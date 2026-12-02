/**
 * RENZO FOTOGRAFÍA — Interactive Book & Dynamic Chromatic Engine
 * 1. Curated chromatic palettes (scroll-interpolated on Home + morphed per Folder)
 * 2. Folder -> 3-column Album view with hash routing (#album/<id>)
 * 3. Accessible Darkroom Lightbox (keyboard + touch swipe)
 * 4. Scroll reveal, mobile drawer & contact form
 */

(() => {
  'use strict';

  /* ========================================================================
     1. CHROMATIC PALETTES
     ======================================================================== */
  const THEMES = {
    inicio: {
      bg: [14, 14, 13],
      surface: [22, 22, 20],
      ink: [244, 241, 234],
      inkMuted: [168, 163, 152],
      hairline: [244, 241, 234, 0.14],
      accent: [200, 169, 126],
      headerBg: [14, 14, 13, 0.8],
    },
    casamientos: {
      bg: [246, 241, 234],
      surface: [238, 231, 221],
      ink: [28, 25, 23],
      inkMuted: [110, 100, 90],
      hairline: [28, 25, 23, 0.13],
      accent: [154, 116, 86],
      headerBg: [246, 241, 234, 0.86],
    },
    quince: {
      bg: [239, 234, 232],
      surface: [229, 222, 220],
      ink: [30, 25, 27],
      inkMuted: [108, 95, 100],
      hairline: [30, 25, 27, 0.13],
      accent: [142, 91, 104],
      headerBg: [239, 234, 232, 0.86],
    },
    books: {
      bg: [228, 224, 217],
      surface: [218, 213, 204],
      ink: [23, 22, 21],
      inkMuted: [98, 92, 84],
      hairline: [23, 22, 21, 0.13],
      accent: [108, 94, 77],
      headerBg: [228, 224, 217, 0.86],
    },
    conciertos: {
      bg: [15, 17, 23],
      surface: [23, 27, 36],
      ink: [236, 238, 242],
      inkMuted: [146, 153, 166],
      hairline: [236, 238, 242, 0.13],
      accent: [208, 106, 75],
      headerBg: [15, 17, 23, 0.84],
    },
    estudio: {
      bg: [247, 245, 240],
      surface: [239, 236, 229],
      ink: [22, 22, 20],
      inkMuted: [104, 100, 93],
      hairline: [22, 22, 20, 0.12],
      accent: [110, 99, 85],
      headerBg: [247, 245, 240, 0.88],
    },
  };

  /* ========================================================================
     2. ALBUMS CATALOG (Add more photos to any folder here)
     ======================================================================== */
  const ALBUM_ORDER = ['casamientos', 'quince', 'books', 'conciertos'];

  const ALBUMS = {
    casamientos: {
      index: '01',
      theme: 'casamientos',
      categoryLabel: '01 — Casamientos',
      titleHtml: 'Casamientos <em>&amp; Historias</em>',
      description:
        'Mirada honesta, narrativa cinematográfica y cero poses forzadas. Cobertura documental de preparativos, civil, ceremonia y fiesta.',
      photos: [
        {
          num: 'I.01',
          src: 'assets/images/casamiento-1.jpg',
          title: 'El abrazo después del sí',
          location: 'Paraná, Entre Ríos · 2025',
          exif: 'Sony A7 IV · 35mm f/1.4 GM · 1/640s · ISO 200',
          alt: 'Fotografía editorial en blanco y negro de novios abrazados en un momento íntimo',
        },
        {
          num: 'I.02',
          src: 'assets/images/casamiento-2.jpg',
          title: 'Camino a la ceremonia',
          location: 'Villa Urquiza, Entre Ríos · 2025',
          exif: 'Sony A7 IV · 50mm f/1.4 · 1/1000s · ISO 100',
          alt: 'Retrato documental de pareja de novios en composición monocromática atemporal',
        },
        {
          num: 'I.03',
          src: 'assets/images/casamiento-3.jpg',
          title: 'Viento al atardecer',
          location: 'Costanera de Paraná · 2026',
          exif: 'Sony A7 IV · 35mm f/1.4 · 1/1250s · ISO 160',
          alt: 'Fotografía editorial de novios caminando en exterior al atardecer',
        },
      ],
    },
    quince: {
      index: '02',
      theme: 'quince',
      categoryLabel: '02 — Fiestas de 15',
      titleHtml: 'Fiestas de <em>15</em>',
      description:
        'Una mirada fresca y cuidada para los cumpleaños de 15: desde el book previo y los preparativos frente al espejo, hasta toda la noche de festejo.',
      photos: [
        {
          num: 'II.01',
          src: 'assets/images/quince-2.jpg',
          title: 'Antes de entrar al salón',
          location: 'Preparativos · 2025',
          exif: 'Sony A7 IV · 35mm f/1.4 · 1/250s · ISO 400',
          alt: 'Quinceañera con vestido lila mirándose al espejo durante los preparativos previos a su fiesta de 15',
        },
        {
          num: 'II.02',
          src: 'assets/images/quince-1.jpg',
          title: 'Book de 15 en estudio',
          location: 'Estudio Paraná · 2025',
          exif: 'Sony A7 IV · 85mm f/1.8 · 1/200s · ISO 100',
          alt: 'Retrato de quinceañera con vestido de fiesta y tiara en sesión de book de 15',
        },
        {
          num: 'II.03',
          src: 'assets/images/quince-3.jpg',
          title: 'Risas con amigas',
          location: 'Recepción · 2026',
          exif: 'Sony A7 IV · 50mm f/1.8 · 1/500s · ISO 200',
          alt: 'Quinceañera riendo junto a sus amigas en la previa de su cumpleaños de 15',
        },
      ],
    },
    books: {
      index: '03',
      theme: 'books',
      categoryLabel: '03 — Books & Retratos',
      titleHtml: 'Books <em>&amp; Retratos</em>',
      description:
        'Sesiones en estudio o locación pensadas para artistas, músicos, modelos y proyectos personales. Luz cuidada y retratos con carácter.',
      photos: [
        {
          num: 'III.01',
          src: 'assets/images/retrato-1.jpg',
          title: 'Clara junto al ventanal',
          location: 'Centro Histórico, Paraná · 2025',
          exif: 'Leica M11 · Summilux 50mm f/1.4 · 1/250s · ISO 200',
          alt: 'Retrato editorial en luz natural de mujer con camisa de lino junto a un ventanal',
        },
        {
          num: 'III.02',
          src: 'assets/images/retrato-3.jpg',
          title: 'Entreacto en madera',
          location: 'Parque Urquiza, Paraná · 2026',
          exif: 'Leica M11 · 35mm f/2 · 1/500s · ISO 160',
          alt: 'Retrato ambiental de bailarina descansando en un estudio minimalista de madera',
        },
        {
          num: 'III.03',
          src: 'assets/images/retrato-2.jpg',
          title: 'Retrato de oficio',
          location: 'Paraná, Entre Ríos · 2024',
          exif: 'Hasselblad 500C/M · Planar 80mm f/2.8 · Kodak Portra 400',
          alt: 'Retrato cercano de un escultor con sus manos marcadas por el oficio en luz lateral',
        },
      ],
    },
    conciertos: {
      index: '04',
      theme: 'conciertos',
      categoryLabel: '04 — Conciertos',
      titleHtml: 'Conciertos <em>&amp; Escenario</em>',
      description:
        'Contraluz, humo, distorsión y el pulso exacto del vivo. Cobertura de recitales, festivales, prensa musical y registro íntimo de camarín.',
      photos: [
        {
          num: 'IV.01',
          src: 'assets/images/concierto-3.jpg',
          title: 'Luces sobre la multitud',
          location: 'Anfiteatro Héctor Santángelo, Paraná · 2025',
          exif: 'Sony A7 IV · 24-70mm f/2.8 GM · 1/320s · ISO 3200',
          alt: 'Escenario de concierto en vivo con haz de luces dramáticas sobre el público en oscuridad',
        },
        {
          num: 'IV.02',
          src: 'assets/images/concierto-1.jpg',
          title: 'Solo en contraluz',
          location: 'La Vieja Usina, Paraná · 2025',
          exif: 'Sony A7 IV · 85mm f/1.8 · 1/500s · ISO 4000',
          alt: 'Músico en vivo sobre el escenario iluminado por reflectores dramáticos y atmósfera de humo',
        },
        {
          num: 'IV.03',
          src: 'assets/images/concierto-2.jpg',
          title: 'Último acorde',
          location: 'Teatro 3 de Febrero, Paraná · 2026',
          exif: 'Sony A7 IV · 35mm f/1.4 · 1/250s · ISO 2500',
          alt: 'Artista en escena con iluminación cálida y silueta frente al público en concierto nocturno',
        },
      ],
    },
  };

  /* ========================================================================
     3. DOM REFERENCES & THEME INTERPOLATION
     ======================================================================== */
  const root = document.documentElement;
  const homeView = document.getElementById('homeView');
  const albumView = document.getElementById('albumView');
  const albumGrid = document.getElementById('albumGrid');
  const albumMetaTag = document.getElementById('albumMetaTag');
  const albumTitle = document.getElementById('albumTitle');
  const albumDescription = document.getElementById('albumDescription');
  const albumBackBtn = document.getElementById('albumBackBtn');
  const albumNextBtn = document.getElementById('albumNextBtn');
  const albumContactBtn = document.getElementById('albumContactBtn');
  const switcherPills = Array.from(document.querySelectorAll('.switcher-pill[data-album-link]'));
  const progressBar = document.getElementById('scrollProgress');
  const homeSections = Array.from(document.querySelectorAll('#homeView section[data-theme]'));

  const lerp = (a, b, t) => a + (b - a) * t;
  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

  function smoothstep(edge0, edge1, x) {
    const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
    return t * t * (3 - 2 * t);
  }

  function lerpRgb(c1, c2, t) {
    const r = Math.round(lerp(c1[0], c2[0], t));
    const g = Math.round(lerp(c1[1], c2[1], t));
    const b = Math.round(lerp(c1[2], c2[2], t));
    return `rgb(${r}, ${g}, ${b})`;
  }

  function lerpRgba(c1, c2, t) {
    const r = Math.round(lerp(c1[0], c2[0], t));
    const g = Math.round(lerp(c1[1], c2[1], t));
    const b = Math.round(lerp(c1[2], c2[2], t));
    const a = lerp(c1[3], c2[3], t).toFixed(3);
    return `rgba(${r}, ${g}, ${b}, ${a})`;
  }

  let lastThemeSignature = '';

  function applyInterpolatedTheme(themeA, themeB, t, sig) {
    if (sig && sig === lastThemeSignature) return;
    lastThemeSignature = sig || '';
    root.style.setProperty('--bg', lerpRgb(themeA.bg, themeB.bg, t));
    root.style.setProperty('--surface', lerpRgb(themeA.surface, themeB.surface, t));
    root.style.setProperty('--ink', lerpRgb(themeA.ink, themeB.ink, t));
    root.style.setProperty('--ink-muted', lerpRgb(themeA.inkMuted, themeB.inkMuted, t));
    root.style.setProperty('--hairline', lerpRgba(themeA.hairline, themeB.hairline, t));
    root.style.setProperty('--accent', lerpRgb(themeA.accent, themeB.accent, t));
    root.style.setProperty('--header-bg', lerpRgba(themeA.headerBg, themeB.headerBg, t));
  }

  function applySolidTheme(themeKey, animate = true) {
    const theme = THEMES[themeKey] || THEMES.inicio;
    if (animate) {
      document.body.classList.add('theme-transition');
      window.setTimeout(() => document.body.classList.remove('theme-transition'), 600);
    }
    applyInterpolatedTheme(theme, theme, 0, `solid:${themeKey}`);
  }

  /* ========================================================================
     4. SCROLL ENGINE (Home View Chromatic Interpolation + Progress)
     ======================================================================== */
  let sectionMetrics = [];
  let activeAlbumKey = null;
  let ticking = false;

  function measureSections() {
    if (activeAlbumKey) return;
    sectionMetrics = homeSections.map((el) => {
      const rect = el.getBoundingClientRect();
      const top = rect.top + window.scrollY;
      return {
        id: el.id,
        themeKey: el.dataset.theme,
        top,
        height: rect.height,
      };
    });
  }

  function onScrollFrame() {
    ticking = false;

    const scrollY = window.scrollY;
    const vh = window.innerHeight;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);

    if (progressBar) {
      const pct = clamp((scrollY / maxScroll) * 100, 0, 100);
      progressBar.style.width = `${pct.toFixed(2)}%`;
    }

    if (activeAlbumKey || sectionMetrics.length === 0) return;

    const focalY = scrollY + vh * 0.45;
    let currentIdx = 0;
    for (let i = 0; i < sectionMetrics.length; i++) {
      if (focalY >= sectionMetrics[i].top) currentIdx = i;
    }

    const current = sectionMetrics[currentIdx];
    const next = sectionMetrics[currentIdx + 1];

    if (!next) {
      const t = THEMES[current.themeKey];
      applyInterpolatedTheme(t, t, 0, `${current.themeKey}:0`);
      return;
    }

    const boundary = next.top;
    const transitionStart = Math.max(current.top + current.height * 0.55, boundary - vh * 0.48);
    const transitionEnd = boundary + vh * 0.16;
    const blend = smoothstep(transitionStart, transitionEnd, focalY);

    applyInterpolatedTheme(
      THEMES[current.themeKey],
      THEMES[next.themeKey],
      blend,
      `${current.themeKey}:${next.themeKey}:${blend.toFixed(3)}`
    );
  }

  function requestTick() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(onScrollFrame);
    }
  }

  window.addEventListener('scroll', requestTick, { passive: true });
  window.addEventListener('resize', () => {
    measureSections();
    requestTick();
  });
  window.addEventListener('load', () => {
    measureSections();
    requestTick();
  });

  /* ========================================================================
     5. FOLDER -> 3-COLUMN ALBUM VIEW ROUTING
     ======================================================================== */
  function renderAlbum(albumKey) {
    const album = ALBUMS[albumKey];
    if (!album) return;

    activeAlbumKey = albumKey;
    homeView.hidden = true;
    homeView.setAttribute('aria-hidden', 'true');

    albumView.hidden = false;
    albumView.setAttribute('aria-hidden', 'false');

    albumMetaTag.textContent = `CARPETA ${album.index} / 0${ALBUM_ORDER.length} · ${album.photos.length} FOTOS`;
    albumTitle.innerHTML = album.titleHtml;
    albumDescription.textContent = album.description;

    switcherPills.forEach((pill) => {
      pill.classList.toggle('is-active', pill.dataset.albumLink === albumKey);
    });

    const nextIdx = (ALBUM_ORDER.indexOf(albumKey) + 1) % ALBUM_ORDER.length;
    const nextKey = ALBUM_ORDER[nextIdx];
    albumNextBtn.dataset.nextAlbum = nextKey;
    albumNextBtn.textContent = `Siguiente: ${ALBUMS[nextKey].categoryLabel.split('— ')[1]} →`;

    albumGrid.innerHTML = '';
    album.photos.forEach((photo, idx) => {
      const fig = document.createElement('figure');
      fig.className = 'album-photo';
      fig.setAttribute('tabindex', '0');
      fig.setAttribute('role', 'button');
      fig.setAttribute('aria-label', `Abrir fotografía: ${photo.title}`);

      fig.innerHTML = `
        <div class="album-photo-frame">
          <img src="${photo.src}" alt="${photo.alt}" loading="${idx < 3 ? 'eager' : 'lazy'}" />
          <span class="album-photo-zoom" aria-hidden="true">+</span>
        </div>
        <figcaption class="album-photo-caption">
          <span class="album-photo-title">${photo.title}</span>
          <span class="album-photo-num">${photo.num}</span>
        </figcaption>
      `;

      fig.addEventListener('click', () => openLightbox(albumKey, idx));
      fig.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLightbox(albumKey, idx);
        }
      });

      albumGrid.appendChild(fig);
    });

    applySolidTheme(album.theme, true);
    window.scrollTo({ top: 0, behavior: 'instant' });
    requestTick();
  }

  function showHomeView(scrollTargetId) {
    const wasInAlbum = Boolean(activeAlbumKey);
    activeAlbumKey = null;

    albumView.hidden = true;
    albumView.setAttribute('aria-hidden', 'true');
    homeView.hidden = false;
    homeView.setAttribute('aria-hidden', 'false');

    if (wasInAlbum) {
      document.body.classList.add('theme-transition');
      window.setTimeout(() => document.body.classList.remove('theme-transition'), 550);
    }

    lastThemeSignature = '';
    measureSections();

    if (scrollTargetId) {
      const target = document.getElementById(scrollTargetId);
      if (target) {
        target.scrollIntoView({ behavior: wasInAlbum ? 'instant' : 'smooth' });
      }
    } else if (wasInAlbum) {
      const foldersEl = document.getElementById('carpetas');
      if (foldersEl) foldersEl.scrollIntoView({ behavior: 'instant' });
    }

    onScrollFrame();
  }

  function handleHashRoute() {
    const hash = window.location.hash || '';
    if (hash.startsWith('#album/')) {
      const key = hash.replace('#album/', '').trim();
      if (ALBUMS[key]) {
        renderAlbum(key);
        return;
      }
    }

    const targetId = hash.startsWith('#') ? hash.slice(1) : '';
    if (activeAlbumKey) {
      showHomeView(targetId || 'carpetas');
    }
  }

  window.addEventListener('hashchange', handleHashRoute);

  if (albumBackBtn) {
    albumBackBtn.addEventListener('click', () => {
      window.location.hash = '#carpetas';
    });
  }

  if (albumNextBtn) {
    albumNextBtn.addEventListener('click', () => {
      const nextKey = albumNextBtn.dataset.nextAlbum;
      if (nextKey) window.location.hash = `#album/${nextKey}`;
    });
  }

  if (albumContactBtn) {
    albumContactBtn.addEventListener('click', () => {
      const categorySelect = document.getElementById('category');
      if (categorySelect && activeAlbumKey) {
        categorySelect.value = activeAlbumKey;
      }
      window.location.hash = '#contacto';
    });
  }

  // Handle home nav links cleanly even when currently inside an album
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    const href = anchor.getAttribute('href');
    if (!href || href.startsWith('#album/')) return;
    anchor.addEventListener('click', (e) => {
      const targetId = href.slice(1);
      if (activeAlbumKey) {
        e.preventDefault();
        window.history.pushState(null, '', href);
        showHomeView(targetId);
      }
    });
  });

  /* ========================================================================
     6. SCROLL REVEAL OBSERVER
     ======================================================================== */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* ========================================================================
     7. MOBILE NAVIGATION DRAWER
     ======================================================================== */
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');

  function setDrawerState(open) {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.setAttribute('aria-expanded', String(open));
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    mobileDrawer.classList.toggle('is-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  }

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      setDrawerState(!isOpen);
    });

    document.querySelectorAll('[data-close-drawer]').forEach((el) => {
      el.addEventListener('click', () => setDrawerState(false));
    });
  }

  /* ========================================================================
     8. DARKROOM LIGHTBOX VIEWER
     ======================================================================== */
  const lightbox = document.getElementById('lightbox');
  const lbImage = document.getElementById('lbImage');
  const lbTitle = document.getElementById('lbTitle');
  const lbLocation = document.getElementById('lbLocation');
  const lbCategory = document.getElementById('lbCategory');
  const lbExif = document.getElementById('lbExif');
  const lbCounter = document.getElementById('lbCounter');
  const lbClose = document.getElementById('lbClose');
  const lbPrev = document.getElementById('lbPrev');
  const lbNext = document.getElementById('lbNext');

  let lightboxAlbumKey = 'casamientos';
  let currentPhotoIdx = 0;
  let lastFocusedEl = null;

  function renderLightboxPhoto(index) {
    const album = ALBUMS[lightboxAlbumKey];
    if (!album) return;
    const total = album.photos.length;
    currentPhotoIdx = ((index % total) + total) % total;
    const photo = album.photos[currentPhotoIdx];

    lbImage.style.opacity = '0';
    window.setTimeout(() => {
      lbImage.src = photo.src;
      lbImage.alt = photo.alt;
      lbTitle.textContent = photo.title;
      lbLocation.textContent = photo.location;
      lbCategory.textContent = album.categoryLabel;
      lbExif.textContent = photo.exif;
      lbCounter.textContent = `${String(currentPhotoIdx + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
      lbImage.style.opacity = '1';
    }, 100);
  }

  function openLightbox(albumKey, index) {
    lightboxAlbumKey = albumKey;
    lastFocusedEl = document.activeElement;
    renderLightboxPhoto(index);
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (lbClose) lbClose.focus();
  }

  function closeLightbox() {
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lbPrev) lbPrev.addEventListener('click', () => renderLightboxPhoto(currentPhotoIdx - 1));
  if (lbNext) lbNext.addEventListener('click', () => renderLightboxPhoto(currentPhotoIdx + 1));

  document.querySelectorAll('[data-close-lightbox]').forEach((el) => {
    el.addEventListener('click', closeLightbox);
  });

  window.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') renderLightboxPhoto(currentPhotoIdx - 1);
    if (e.key === 'ArrowRight') renderLightboxPhoto(currentPhotoIdx + 1);
  });

  let touchStartX = 0;
  lightbox.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  lightbox.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].screenX - touchStartX;
    if (Math.abs(dx) > 48) {
      if (dx > 0) renderLightboxPhoto(currentPhotoIdx - 1);
      else renderLightboxPhoto(currentPhotoIdx + 1);
    }
  }, { passive: true });

  /* ========================================================================
     9. CONTACT FORM FEEDBACK
     ======================================================================== */
  const contactForm = document.getElementById('contactForm');
  const formFeedback = document.getElementById('formFeedback');

  if (contactForm && formFeedback) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = contactForm.name.value.trim();
      const email = contactForm.email.value.trim();
      const message = contactForm.message.value.trim();

      if (!name || !email || !message) {
        formFeedback.textContent = 'Por favor completá nombre, contacto y mensaje antes de enviar.';
        return;
      }

      formFeedback.textContent = `Gracias, ${name}. Tu consulta quedó registrada (modo demo).`;
      contactForm.reset();
    });
  }

  /* ========================================================================
     10. INITIALIZE
     ======================================================================== */
  measureSections();
  if (window.location.hash && window.location.hash.startsWith('#album/')) {
    handleHashRoute();
  } else {
    onScrollFrame();
  }
})();
