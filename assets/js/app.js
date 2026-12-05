(() => {
  'use strict';

  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#primary-nav');

  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!expanded));
      nav.classList.toggle('open', !expanded);
    });

    nav.addEventListener('click', event => {
      if (event.target.closest('a')) {
        toggle.setAttribute('aria-expanded', 'false');
        nav.classList.remove('open');
      }
    });

    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && nav.classList.contains('open')) {
        toggle.setAttribute('aria-expanded', 'false');
        nav.classList.remove('open');
        toggle.focus();
      }
    });
  }

  const year = document.querySelector('#year');
  if (year) year.textContent = String(new Date().getFullYear());

  // Journal filters remain usable without any animation or observer support.
  const filters = [...document.querySelectorAll('[data-filter]')];
  const cards = [...document.querySelectorAll('.article-card')];

  filters.forEach(button => {
    button.addEventListener('click', () => {
      const category = button.dataset.filter;
      filters.forEach(item => {
        const active = item === button;
        item.classList.toggle('active', active);
        item.setAttribute('aria-pressed', String(active));
      });

      cards.forEach(card => {
        const topic = card.querySelector('.card-top')?.textContent.toLowerCase() || '';
        const visible = category === 'all' ||
          (category === 'products' && topic.includes('products')) ||
          (category === 'community' && topic.includes('community'));
        card.hidden = !visible;
      });
    });
  });

  // Scroll progress and sticky-header state.
  const header = document.querySelector('.site-header');
  const progress = document.createElement('div');
  progress.className = 'scroll-progress';
  progress.setAttribute('aria-hidden', 'true');
  progress.innerHTML = '<span></span>';
  document.body.appendChild(progress);
  const progressBar = progress.firstElementChild;
  let scrollFrame = 0;

  const updateScrollUI = () => {
    if (scrollFrame) return;
    scrollFrame = window.requestAnimationFrame(() => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = maxScroll > 0 ? window.scrollY / maxScroll : 0;
      progressBar.style.transform = 'scaleX(' + Math.min(1, Math.max(0, ratio)) + ')';
      if (header) header.classList.toggle('is-scrolled', window.scrollY > 12);
      scrollFrame = 0;
    });
  };

  window.addEventListener('scroll', updateScrollUI, { passive: true });
  window.addEventListener('resize', updateScrollUI, { passive: true });
  updateScrollUI();

  // Layer-by-layer reveal: card metadata, artwork, and copy enter in sequence.
  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
  const revealTargets = [
    ...document.querySelectorAll(
      '.hero-copy,.hero-art,.hero-index,.hero-float,.section-heading,.features-heading,.feature-orbit,.feature-node,.manifesto,.newsletter,.page-wrap > *,.faq-item'
    ),
    ...document.querySelectorAll('.article-card .card-top,.article-card .card-art,.article-card .card-body')
  ];

  if (!motionPreference.matches) {
    revealTargets.forEach((element, index) => {
      element.classList.add('js-reveal');
      if (element.matches('.card-top,.card-art,.card-body')) {
        const card = element.closest('.article-card');
        const cardIndex = cards.indexOf(card);
        const layerIndex = element.matches('.card-top') ? 0 : element.matches('.card-art') ? 1 : 2;
        element.style.setProperty('--reveal-delay', (cardIndex * 65 + layerIndex * 110) + 'ms');
      }
    });

    if ('IntersectionObserver' in window) {
      const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.1, rootMargin: '0px 0px -45px 0px' });

      revealTargets.forEach(element => revealObserver.observe(element));
    } else {
      revealTargets.forEach(element => element.classList.add('is-visible'));
    }
  } else {
    revealTargets.forEach(element => element.classList.add('is-visible'));
  }

  // Small, device-aware depth response for the hero artwork.
  const heroArt = document.querySelector('.hero-art');
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  if (heroArt && canHover && !motionPreference.matches) {
    heroArt.addEventListener('pointermove', event => {
      const bounds = heroArt.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      heroArt.style.setProperty('--pointer-x', (x * 3.5).toFixed(2) + 'deg');
      heroArt.style.setProperty('--pointer-y', (y * -3.5).toFixed(2) + 'deg');
      heroArt.style.transform = 'translate(-50%,-43%) perspective(1100px) rotateY(' +
        (x * 3.5).toFixed(2) + 'deg) rotateX(' + (y * -3.5).toFixed(2) + 'deg) scale(1)';
    });

    heroArt.addEventListener('pointerleave', () => {
      heroArt.style.removeProperty('transform');
    });
  }
})();