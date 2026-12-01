/**
 * RENZO FOTOGRAFÍA — Interactive Engine
 * 1. Plateau-and-glide continuous chromatic scroll interpolation
 * 2. Active chapter sync (header pill, nav links, desktop rail, progress hairline)
 * 3. Scroll-reveal observer
 * 4. Accessible darkroom lightbox (keyboard + touch swipe)
 * 5. Mobile drawer & editorial contact form
 */

(() => {
  'use strict';

  /* ========================================================================
     1. CURATED CHROMATIC PALETTES PER CHAPTER
     Each palette is calibrated for museum-grade contrast (WCAG AA/AAA)
     and tailored to the photographic genre of its section.
     ======================================================================== */
  const THEMES = {
    inicio: {
      // Darkroom Obsidian & Champagne Bronze
      bg: [14, 14, 13],
      surface: [22, 22, 20],
      ink: [244, 241, 234],
      inkMuted: [168, 163, 152],
      hairline: [244, 241, 234, 0.14],
      accent: [200, 169, 126],
      headerBg: [14, 14, 13, 0.72],
    },
    casamientos: {
      // Warm Linen Ivory & Silk Bronze (timeless wedding editorial)
      bg: [246, 241, 234],
      surface: [238, 231, 221],
      ink: [28, 25, 23],
      inkMuted: [110, 100, 90],
      hairline: [28, 25, 23, 0.13],
      accent: [154, 116, 86],
      headerBg: [246, 241, 234, 0.84],
    },
    quince: {
      // Smoked Pearl & Editorial Dusty Plum (sophisticated XV fashion)
      bg: [239, 234, 232],
      surface: [229, 222, 220],
      ink: [30, 25, 27],
      inkMuted: [108, 95, 100],
      hairline: [30, 25, 27, 0.13],
      accent: [142, 91, 104],
      headerBg: [239, 234, 232, 0.84],
    },
    books: {
      // Warm Studio Stone & Umber (neutral portrait & fashion book canvas)
      bg: [228, 224, 217],
      surface: [218, 213, 204],
      ink: [23, 22, 21],
      inkMuted: [98, 92, 84],
      hairline: [23, 22, 21, 0.13],
      accent: [108, 94, 77],
      headerBg: [228, 224, 217, 0.84],
    },
    conciertos: {
      // Stage Black / Deep Indigo & Tungsten Copper (live music energy)
      bg: [15, 17, 23],
      surface: [23, 27, 36],
      ink: [236, 238, 242],
      inkMuted: [146, 153, 166],
      hairline: [236, 238, 242, 0.13],
      accent: [208, 106, 75],
      headerBg: [15, 17, 23, 0.8],
    },
    estudio: {
      // Archival Bone / Clean Studio Closing
      bg: [247, 245, 240],
      surface: [239, 236, 229],
      ink: [22, 22, 20],
      inkMuted: [104, 100, 93],
      hairline: [22, 22, 20, 0.12],
      accent: [110, 99, 85],
      headerBg: [247, 245, 240, 0.86],
    },
  };

  const root = document.documentElement;
  const sections = Array.from(document.querySelectorAll('section[data-theme]'));
  const progressBar = document.getElementById('scrollProgress');
  const chapterIndexEl = document.getElementById('chapterIndex');
  const chapterNameEl = document.getElementById('chapterName');
  const navLinks = Array.from(document.querySelectorAll('.nav-link[data-section]'));
  const railDots = Array.from(document.querySelectorAll('.rail-dot[data-section]'));
  const stripChips = Array.from(document.querySelectorAll('.strip-chip[data-section]'));
  const mobileCategoryStrip = document.getElementById('mobileCategoryStrip');

  const lerp = (a, b, t) => a + (b - a) * t;
  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

  /**
   * Plateau-and-glide curve:
   * Holds the current category's pure palette while viewing the core of the section,
   * then smoothly transitions across the boundary zone into the next chapter.
   */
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

  function applyInterpolatedTheme(themeA, themeB, t) {
    root.style.setProperty('--bg', lerpRgb(themeA.bg, themeB.bg, t));
    root.style.setProperty('--surface', lerpRgb(themeA.surface, themeB.surface, t));
    root.style.setProperty('--ink', lerpRgb(themeA.ink, themeB.ink, t));
    root.style.setProperty('--ink-muted', lerpRgb(themeA.inkMuted, themeB.inkMuted, t));
    root.style.setProperty('--hairline', lerpRgba(themeA.hairline, themeB.hairline, t));
    root.style.setProperty('--accent', lerpRgb(themeA.accent, themeB.accent, t));
    root.style.setProperty('--header-bg', lerpRgba(themeA.headerBg, themeB.headerBg, t));
  }

  let sectionMetrics = [];
  let activeSectionId = '';
  let lastThemeSignature = '';

  function measureSections() {
    sectionMetrics = sections.map((el) => {
      const rect = el.getBoundingClientRect();
      const top = rect.top + window.scrollY;
      return {
        el,
        id: el.id,
        themeKey: el.dataset.theme,
        index: el.dataset.index,
        label: el.dataset.label,
        top,
        height: rect.height,
        bottom: top + rect.height,
      };
    });
  }

  function updateActiveIndicators(metric) {
    if (!metric || metric.id === activeSectionId) return;
    activeSectionId = metric.id;

    if (chapterIndexEl) chapterIndexEl.textContent = metric.index;
    if (chapterNameEl) chapterNameEl.textContent = metric.label;

    navLinks.forEach((link) => {
      link.classList.toggle('is-active', link.dataset.section === metric.id);
    });

    railDots.forEach((dot) => {
      dot.classList.toggle('is-active', dot.dataset.section === metric.id);
    });

    stripChips.forEach((chip) => {
      const isActive = chip.dataset.section === metric.id;
      chip.classList.toggle('is-active', isActive);
      if (isActive && mobileCategoryStrip && mobileCategoryStrip.offsetParent !== null) {
        const targetLeft =
          chip.offsetLeft - mobileCategoryStrip.clientWidth / 2 + chip.clientWidth / 2;
        mobileCategoryStrip.scrollTo({
          left: Math.max(0, targetLeft),
          behavior: 'smooth',
        });
      }
    });
  }

  let ticking = false;

  function onScrollFrame() {
    ticking = false;

    const scrollY = window.scrollY;
    const vh = window.innerHeight;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);

    // 1. Update scroll progress hairline
    if (progressBar) {
      const pct = clamp((scrollY / maxScroll) * 100, 0, 100);
      progressBar.style.width = `${pct.toFixed(2)}%`;
    }

    if (sectionMetrics.length === 0) return;

    // Reference focal line sits at 42% of the viewport height
    const focalY = scrollY + vh * 0.42;

    // Find current section containing focalY
    let currentIdx = 0;
    for (let i = 0; i < sectionMetrics.length; i++) {
      if (focalY >= sectionMetrics[i].top) {
        currentIdx = i;
      }
    }

    const current = sectionMetrics[currentIdx];
    const next = sectionMetrics[currentIdx + 1];

    updateActiveIndicators(current);

    if (!next) {
      const sig = `${current.themeKey}:0`;
      if (sig !== lastThemeSignature) {
        lastThemeSignature = sig;
        const t = THEMES[current.themeKey];
        applyInterpolatedTheme(t, t, 0);
      }
      return;
    }

    // Transition zone: last 320px of current section -> first 220px of next section
    const boundary = next.top;
    const transitionStart = Math.max(current.top + current.height * 0.55, boundary - vh * 0.48);
    const transitionEnd = boundary + vh * 0.16;

    const blend = smoothstep(transitionStart, transitionEnd, focalY);
    const sig = `${current.themeKey}:${next.themeKey}:${blend.toFixed(3)}`;
    if (sig !== lastThemeSignature) {
      lastThemeSignature = sig;
      applyInterpolatedTheme(THEMES[current.themeKey], THEMES[next.themeKey], blend);
    }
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

  // Re-measure once images finish loading so heights are exact
  window.addEventListener('load', () => {
    measureSections();
    requestTick();
  });

  measureSections();
  onScrollFrame();

  /* ========================================================================
     2. SCROLL REVEAL OBSERVER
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
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* ========================================================================
     3. MOBILE NAVIGATION DRAWER
     ======================================================================== */
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const mobileLinks = document.querySelectorAll('.mobile-link');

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

    mobileLinks.forEach((link) => {
      link.addEventListener('click', () => setDrawerState(false));
    });
  }

  /* ========================================================================
     4. DARKROOM LIGHTBOX VIEWER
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

  const photoCards = Array.from(document.querySelectorAll('[data-lightbox]'));
  let currentPhotoIdx = 0;
  let lastFocusedEl = null;

  function renderLightboxPhoto(index) {
    const total = photoCards.length;
    currentPhotoIdx = ((index % total) + total) % total;
    const card = photoCards[currentPhotoIdx];
    const img = card.querySelector('img');

    lbImage.style.opacity = '0';
    window.setTimeout(() => {
      lbImage.src = img.currentSrc || img.src;
      lbImage.alt = img.alt;
      lbTitle.textContent = card.dataset.title || '';
      lbLocation.textContent = card.dataset.location || '';
      lbCategory.textContent = card.dataset.category || '';
      lbExif.textContent = card.dataset.exif || '';
      lbCounter.textContent = `${String(currentPhotoIdx + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
      lbImage.style.opacity = '1';
    }, 110);
  }

  function openLightbox(index) {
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

  photoCards.forEach((card, idx) => {
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', `Abrir lámina: ${card.dataset.title || 'Fotografía'}`);

    card.addEventListener('click', () => openLightbox(idx));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(idx);
      }
    });
  });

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

  // Touch swipe inside lightbox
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
     5. EDITORIAL CONTACT FORM FEEDBACK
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
        formFeedback.textContent = 'Por favor completá nombre, correo y mensaje antes de enviar.';
        return;
      }

      formFeedback.textContent = `Gracias, ${name}. Tu consulta quedó registrada (modo demo).`;
      contactForm.reset();
    });
  }
})();
