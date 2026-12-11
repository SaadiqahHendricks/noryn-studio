/* Short first-visit opening: show once per tab session, with an immediate skip. */
(() => {
  const intro = document.querySelector('[data-noryn-intro]');
  if (!intro) return;

  const skipButton = intro.querySelector('[data-noryn-skip]');
  const storageKey = 'noryn-intro-seen-v1';
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let alreadySeen = false;

  // sessionStorage can be unavailable in some privacy modes, so fail safely.
  try {
    alreadySeen = window.sessionStorage.getItem(storageKey) === 'yes';
  } catch (_) {
    alreadySeen = false;
  }

  const rememberVisit = () => {
    try { window.sessionStorage.setItem(storageKey, 'yes'); } catch (_) { /* Continue without storage. */ }
  };

  if (alreadySeen || reducedMotion) {
    rememberVisit();
    intro.classList.add('is-complete');
    intro.setAttribute('aria-hidden', 'true');
    return;
  }

  document.body.classList.add('intro-active');
  intro.setAttribute('aria-hidden', 'false');

  let finished = false;
  let finishTimer;
  const finishIntro = (immediate = false) => {
    if (finished) return;
    finished = true;
    window.clearTimeout(finishTimer);
    rememberVisit();
    intro.classList.add('is-leaving');
    intro.setAttribute('aria-hidden', 'true');
    const cleanup = () => {
      intro.classList.add('is-complete');
      document.body.classList.remove('intro-active');
    };
    if (immediate) {
      cleanup();
    } else {
      window.setTimeout(cleanup, 720);
    }
  };

  skipButton?.addEventListener('click', () => finishIntro(true));
  const handleIntroKeydown = event => {
    if (event.key === 'Escape' && !finished) finishIntro(true);
  };
  document.addEventListener('keydown', handleIntroKeydown);
  intro.addEventListener('transitionend', event => {
    if (event.target === intro && event.propertyName === 'transform') {
      document.removeEventListener('keydown', handleIntroKeydown);
    }
  });

  // The logo and wordmark animate while the page is already available behind them.
  const isSmallScreen = window.matchMedia('(max-width: 600px)').matches;
  finishTimer = window.setTimeout(() => finishIntro(false), isSmallScreen ? 2450 : 2700);
})();

/* NORYN STUDIO — navigation, reveal motion and restrained hero depth. */
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');

if (menuButton && nav) {
  const closeMenu = () => {
    nav.classList.remove('is-open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
    nav.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('menu-open');
  };

  menuButton.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
    nav.setAttribute('aria-hidden', String(!isOpen));
    document.body.classList.toggle('menu-open', isOpen);
  });

  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('is-open')) {
      closeMenu();
      menuButton.focus();
    }
  });
}

// Reveal content as it enters the viewport. Without IntersectionObserver,
// the content remains visible rather than being hidden behind an animation.
const revealItems = document.querySelectorAll(
  '.intro-content, .audience-card, .service-row, .feature-copy, .work-preview, .step, .service-detail, .work-project, .about-statement > div'
);

if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach(item => {
    item.classList.add('reveal');
    observer.observe(item);
  });
} else {
  revealItems.forEach(item => item.classList.add('is-visible'));
}

// Small pointer and scroll movement gives the hero interfaces depth without
// a heavy 3D library. It is disabled on touch devices and for reduced motion.
const heroScene = document.querySelector('[data-hero-scene] .scene-stage');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

if (heroScene && !reduceMotion) {
  if (finePointer) {
    const hero = document.querySelector('[data-hero-scene]');
    hero.addEventListener('pointermove', event => {
      const bounds = hero.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      heroScene.style.setProperty('--px', x.toFixed(3));
      heroScene.style.setProperty('--py', y.toFixed(3));
    });
    hero.addEventListener('pointerleave', () => {
      heroScene.style.setProperty('--px', '0');
      heroScene.style.setProperty('--py', '0');
    });
  }

  let ticking = false;
  const updateHeroScroll = () => {
    const bounds = heroScene.getBoundingClientRect();
    const progress = Math.max(0, Math.min(1, (window.innerHeight - bounds.top) / (window.innerHeight + bounds.height)));
    heroScene.style.setProperty('--scroll', progress.toFixed(3));
    ticking = false;
  };
  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(updateHeroScroll);
      ticking = true;
    }
  }, { passive: true });
  updateHeroScroll();
}
