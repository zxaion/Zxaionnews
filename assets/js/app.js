(() => {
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
  }
  const year = document.querySelector('#year');
  if (year) year.textContent = String(new Date().getFullYear());
  const filters = document.querySelectorAll('[data-filter]');
  filters.forEach(button => button.addEventListener('click', () => {
    filters.forEach(item => item.classList.toggle('active', item === button));
    const category = button.dataset.filter;
    document.querySelectorAll('.article-card').forEach(card => {
      const topic = card.querySelector('.card-top')?.textContent.toLowerCase() || '';
      card.hidden = category !== 'all' && !topic.includes(category === 'products' ? 'products' : category);
    });
  }));

  // Progressive visual effects; content remains visible if observers are unavailable.
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const header = document.querySelector('.site-header');
  const progress = document.createElement('div');
  progress.className = 'scroll-progress';
  progress.setAttribute('aria-hidden', 'true');
  progress.innerHTML = '<span></span>';
  document.body.appendChild(progress);
  const progressBar = progress.firstElementChild;

  const updateScrollUI = () => {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = maxScroll > 0 ? window.scrollY / maxScroll : 0;
    progressBar.style.transform = 'scaleX(' + Math.min(1, Math.max(0, ratio)) + ')';
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 12);
  };
  updateScrollUI();
  window.addEventListener('scroll', updateScrollUI, { passive: true });
  window.addEventListener('resize', updateScrollUI, { passive: true });

  if (!reducedMotion) {
    const revealTargets = document.querySelectorAll(
      '.hero-copy,.hero-art,.hero-index,.section-heading,.article-card,.manifesto,.newsletter,.page-wrap > *,.faq-item'
    );
    revealTargets.forEach((element, index) => {
      element.classList.add('js-reveal');
      if (element.matches('.article-card')) {
        element.style.setProperty('--reveal-delay', (index % 3) * 75 + 'ms');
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
      }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
      revealTargets.forEach(element => revealObserver.observe(element));
    } else {
      revealTargets.forEach(element => element.classList.add('is-visible'));
    }
  }
})();
