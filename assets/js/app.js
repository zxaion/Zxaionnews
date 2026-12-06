(() => {
  const reducedMotionMedia = window.matchMedia('(prefers-reduced-motion: reduce)');
  let reducedMotion = reducedMotionMedia.matches;

  if (!reducedMotion) {
    document.documentElement.classList.add('has-section-fade');
  }

  window.ZXAION_WIPE_SETTINGS = Object.assign(
    {
      shrink: 'little',       // 'off' | 'little' | 'medium'
      shrinkSpeed: 'gradual', // 'gradual' | 'snappy'
    },
    window.ZXAION_WIPE_SETTINGS || {}
  );

  // =========================================================================
  // 1. Opening Animation Curtain & Layer 1 Masked Slide-Up Reveal
  // =========================================================================
  const heroSection = document.querySelector('#hero');
  const triggerHeroReveal = (immediate = false) => {
    if (!heroSection) return;
    if (immediate || reducedMotion) {
      heroSection.classList.add('is-hero-revealed');
      return;
    }
    heroSection.classList.remove('is-hero-revealed');
    void heroSection.offsetWidth;
    window.setTimeout(() => {
      heroSection.classList.add('is-hero-revealed');
    }, 90);
  };

  const intro = document.querySelector('#opening-intro');
  const skipBtn = document.querySelector('#skip-intro');
  const dismissIntro = () => {
    if (!intro || intro.classList.contains('is-done')) {
      triggerHeroReveal(reducedMotion);
      return;
    }
    intro.classList.add('is-done');
    triggerHeroReveal(reducedMotion);
    window.setTimeout(() => {
      intro.setAttribute('aria-hidden', 'true');
    }, 700);
  };

  if (intro) {
    if (reducedMotion) {
      dismissIntro();
    } else {
      const timer = window.setTimeout(dismissIntro, 1550);
      if (skipBtn) {
        skipBtn.addEventListener('click', () => {
          window.clearTimeout(timer);
          dismissIntro();
        });
      }
    }
  } else {
    triggerHeroReveal(reducedMotion);
  }

  // =========================================================================
  // 2. Site Header, Mobile Menu & Scroll Progress
  // =========================================================================
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#primary-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!expanded));
      nav.classList.toggle('open', !expanded);
    });
    nav.addEventListener('click', (event) => {
      if (event.target.closest('a')) {
        toggle.setAttribute('aria-expanded', 'false');
        nav.classList.remove('open');
      }
    });
  }

  const year = document.querySelector('#year');
  if (year) year.textContent = String(new Date().getFullYear());

  const header = document.querySelector('.site-header');
  const progress = document.createElement('div');
  progress.className = 'scroll-progress';
  progress.setAttribute('aria-hidden', 'true');
  progress.innerHTML = '<span></span>';
  document.body.appendChild(progress);
  const progressBar = progress.firstElementChild;

  // =========================================================================
  // 2b. Layer 1 Hero: Video Playback, Search Modal, Menu Drawer & Slides
  // =========================================================================
  const heroVideo = document.querySelector('#hero-bg-video');
  const syncHeroVideoPlayback = () => {
    if (!heroVideo) return;
    const isMobile = window.innerWidth <= 780;
    if (isMobile || reducedMotion) {
      if (!heroVideo.paused) heroVideo.pause();
    } else if (heroVideo.paused) {
      const p = heroVideo.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    }
  };
  syncHeroVideoPlayback();

  const searchTriggers = document.querySelectorAll('#hero-search-btn, [data-open-search]');
  const searchModal = document.querySelector('#hero-search-modal');
  const searchInput = document.querySelector('#ecosystem-search-input');
  const searchResults = document.querySelector('#ecosystem-search-results');
  const menuBtn = document.querySelector('#hero-menu-btn');
  const menuDrawer = document.querySelector('#hero-menu-drawer');
  const headerToneBtn = document.querySelector('#header-tone-btn');

  let lastOverlayTrigger = null;

  const closeAllHeroOverlays = () => {
    if (searchModal) searchModal.hidden = true;
    if (menuDrawer) menuDrawer.hidden = true;
    if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    if (lastOverlayTrigger && typeof lastOverlayTrigger.focus === 'function') {
      lastOverlayTrigger.focus();
      lastOverlayTrigger = null;
    }
  };

  if (searchTriggers.length && searchModal && searchInput && searchResults) {
    const directoryItems = [
      { title: 'Overview — Build. Create. Connect.', tag: 'Hero', href: '#hero', keywords: 'hero overview beranda' },
      { title: 'Ecosystem Carousel — Komunitas & Kanal', tag: 'Layer 2', href: '#ecosystem-carousel', keywords: 'carousel vista ecosystem community' },
      { title: 'ZX Gallery — Explore Our Latest Works', tag: 'Showcase', href: '#zx-gallery', keywords: 'gallery gambar visual tiktok pinterest deviantart pixabay instagram facebook' },
      { title: 'ZAUDIO — Listen to ZXAION Music', tag: 'Audio', href: '#zaudio', keywords: 'audio musik ai soundcloud synth' },
      { title: 'ZXStore — Official Store & News', tag: 'Store', href: '#zxstore', keywords: 'store toko produk digital zstore zxstore' },
      { title: 'ZE-books — Read. Learn. Grow.', tag: 'Publikasi', href: '#zebooks', keywords: 'ebook buku literasi publikasi' },
      { title: 'ZFootage — Premium Visuals', tag: 'Motion', href: '#zfootage', keywords: 'footage video sinematik motion' },
      { title: 'ZXAION AI — Smarter. Together.', tag: 'Neural AI', href: '#zai', keywords: 'ai kecerdasan buatan 3d cube' },
      { title: 'ZxaionApplications — Take ZXAION Anywhere', tag: 'Apps', href: '#zxaion-apps', keywords: 'app aplikasi mobile download' },
      { title: 'Community — Join Our Community', tag: 'Discord', href: '#community', keywords: 'community komunitas chat discord' },
      { title: 'Creator Culture — For Creators, By Creators', tag: 'Culture', href: '#creator-culture', keywords: 'creator kreator kolaborasi budaya' },
      { title: 'Manifesto — Build. Create. Connect.', tag: 'Visi', href: '#manifesto', keywords: 'manifesto visi misi' },
      { title: 'Newsletter — Keep up with what\'s next.', tag: 'Buletin', href: '#newsletter', keywords: 'newsletter buletin langganan email' },
      { title: 'White Paper — Dokumen Arsitektur', tag: 'Halaman', href: '/white-paper.html', keywords: 'white paper dokumen arsitektur' },
      { title: 'FAQ — Pertanyaan Umum', tag: 'Halaman', href: '/faq.html', keywords: 'faq pertanyaan bantuan' },
      { title: 'About — Tentang ZXAION VERSE', tag: 'Halaman', href: '/about.html', keywords: 'about tentang profil' },
    ];

    const renderSearchResults = (query) => {
      const q = String(query || '').trim().toLowerCase();
      const matched = q
        ? directoryItems.filter(
            (item) =>
              item.title.toLowerCase().includes(q) ||
              item.tag.toLowerCase().includes(q) ||
              item.keywords.includes(q)
          )
        : directoryItems.slice(0, 8);

      searchResults.innerHTML = '';
      if (!matched.length) {
        const emptyLi = document.createElement('li');
        emptyLi.className = 'overlay-empty';
        emptyLi.textContent = 'Tidak ada kanal yang cocok dengan pencarian Anda.';
        searchResults.appendChild(emptyLi);
        return;
      }

      matched.forEach((item) => {
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.href = item.href;
        a.setAttribute('data-close-overlay', '');
        const label = document.createElement('span');
        label.textContent = item.title;
        const badge = document.createElement('small');
        badge.textContent = item.tag;
        a.appendChild(label);
        a.appendChild(badge);
        li.appendChild(a);
        searchResults.appendChild(li);
      });
    };

    searchTriggers.forEach((btn) => {
      btn.addEventListener('click', () => {
        closeAllHeroOverlays();
        lastOverlayTrigger = btn;
        searchModal.hidden = false;
        document.body.style.overflow = 'hidden';
        searchInput.value = '';
        renderSearchResults('');
        window.setTimeout(() => searchInput.focus(), 40);
      });
    });

    searchInput.addEventListener('input', () => {
      renderSearchResults(searchInput.value);
    });
  }

  if (header && headerToneBtn) {
    headerToneBtn.addEventListener('click', () => {
      const isObsidian = header.classList.toggle('is-obsidian');
      headerToneBtn.setAttribute('aria-pressed', String(isObsidian));
    });
  }

  if (menuBtn && menuDrawer) {
    menuBtn.addEventListener('click', () => {
      const isOpen = !menuDrawer.hidden;
      closeAllHeroOverlays();
      if (!isOpen) {
        lastOverlayTrigger = menuBtn;
        menuDrawer.hidden = false;
        document.body.style.overflow = 'hidden';
        menuBtn.setAttribute('aria-expanded', 'true');
      }
    });
  }

  document.addEventListener('click', (event) => {
    if (event.target.closest('[data-close-overlay]')) {
      closeAllHeroOverlays();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeAllHeroOverlays();
    }
  });

  // 01 / 03 Hero Editorial Slide Switcher
  const slideCounter = document.querySelector('#hero-slide-counter');
  const prevSlideBtn = document.querySelector('#hero-prev-slide');
  const nextSlideBtn = document.querySelector('#hero-next-slide');
  const heroHeadline = document.querySelector('#hero-headline');
  const heroSubheadline = document.querySelector('#hero-subheadline');

  if (slideCounter && prevSlideBtn && nextSlideBtn && heroHeadline && heroSubheadline) {
    const heroSlides = [
      {
        line1: 'Build. Create.',
        accent: 'Connect.',
        sub1: 'A unified ecosystem of creativity,',
        sub2: 'technology, and infinite possibilities.',
      },
      {
        line1: 'Design. Sound.',
        accent: 'Evolve.',
        sub1: 'Visual galleries, generative AI music,',
        sub2: 'and modular tools crafted in one universe.',
      },
      {
        line1: 'Publish. Share.',
        accent: 'Inspire.',
        sub1: 'From ZXAION AI neural experiments to',
        sub2: 'community showcases built for creators.',
      },
    ];
    let slideIdx = 0;

    const createMaskedLine = (idx, contentNode) => {
      const mask = document.createElement('span');
      mask.className = 'reveal-mask';
      const line = document.createElement('span');
      line.className = 'reveal-line';
      line.setAttribute('data-reveal-line', String(idx));
      line.appendChild(contentNode);
      mask.appendChild(line);
      return mask;
    };

    const renderHeroSlide = () => {
      const slide = heroSlides[slideIdx];
      heroHeadline.textContent = '';
      heroHeadline.appendChild(createMaskedLine(1, document.createTextNode(slide.line1)));
      const em = document.createElement('em');
      em.textContent = slide.accent;
      heroHeadline.appendChild(createMaskedLine(2, em));

      heroSubheadline.textContent = '';
      heroSubheadline.appendChild(createMaskedLine(3, document.createTextNode(slide.sub1)));
      heroSubheadline.appendChild(createMaskedLine(4, document.createTextNode(slide.sub2)));

      slideCounter.textContent = '';
      const boldNum = document.createElement('b');
      boldNum.textContent = `0${slideIdx + 1}`;
      slideCounter.appendChild(boldNum);
      slideCounter.appendChild(document.createTextNode(` / 0${heroSlides.length}`));

      triggerHeroReveal(reducedMotion);
    };

    prevSlideBtn.addEventListener('click', () => {
      slideIdx = (slideIdx - 1 + heroSlides.length) % heroSlides.length;
      renderHeroSlide();
    });

    nextSlideBtn.addEventListener('click', () => {
      slideIdx = (slideIdx + 1) % heroSlides.length;
      renderHeroSlide();
    });
  }

  // =========================================================================
  // 2c. Layer 2 Word-by-Word Fade-In Animator (#ecosystem-carousel)
  // =========================================================================
  const carouselEl = document.querySelector('#ecosystem-carousel');
  const wordFadeContainers = carouselEl
    ? Array.from(carouselEl.querySelectorAll('[data-word-fade]'))
    : [];

  const wrapWordsForFade = (container, startIndex) => {
    let idx = startIndex;
    const textTargets = container.querySelectorAll(
      '.layer2-community-tag, h2, h3, p, .layer2-card-num, .layer2-card-link'
    );

    textTargets.forEach((target) => {
      if (target.dataset.wordsPrepared === 'true') return;
      target.dataset.wordsPrepared = 'true';
      const plainLabel = target.textContent.replace(/\s+/g, ' ').trim();
      if (plainLabel && !target.hasAttribute('aria-label')) {
        target.setAttribute('aria-label', plainLabel);
      }

      const walker = document.createTreeWalker(target, NodeFilter.SHOW_TEXT, null);
      const textNodes = [];
      let current;
      while ((current = walker.nextNode())) {
        if (current.nodeValue && current.nodeValue.trim().length > 0) {
          textNodes.push(current);
        }
      }

      textNodes.forEach((node) => {
        const parts = node.nodeValue.split(/(\s+)/);
        const frag = document.createDocumentFragment();
        parts.forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) {
            frag.appendChild(document.createTextNode(part));
          } else {
            const span = document.createElement('span');
            span.className = 'word-fade-unit';
            span.style.setProperty('--word-i', String(idx));
            span.textContent = part;
            frag.appendChild(span);
            idx += 1;
          }
        });
        node.parentNode.replaceChild(frag, node);
      });
    });

    return idx;
  };

  if (carouselEl && wordFadeContainers.length) {
    let wordCounter = 0;
    wordFadeContainers.forEach((container) => {
      wordCounter = wrapWordsForFade(container, wordCounter);
    });

    if (reducedMotion) {
      carouselEl.classList.add('is-words-visible');
    }
  }

  // =========================================================================
  // 3. Sticky Section Wipe, Gradual Content Shrink & IntersectionObserver Fade
  // =========================================================================
  const wipeSections = Array.from(document.querySelectorAll('#wipe-main > .wipe-section'));
  const closingSection = document.querySelector('#closing-layer');
  const wipeMain = document.querySelector('#wipe-main');
  const revealTargets = Array.from(document.querySelectorAll('.js-reveal'));
  const fadeSections = Array.from(
    document.querySelectorAll(
      '#wipe-main > .wipe-section:not([data-wipe-index="0"]), #newsletter, #site-footer'
    )
  );
  const supportsIntersectionObserver = !reducedMotion && 'IntersectionObserver' in window;

  const revealAboveOrFallback = (checkAboveOnly) => {
    const vh = window.innerHeight || 800;
    const limitY = checkAboveOnly ? 0 : vh * 0.94;
    fadeSections.forEach((sec) => {
      if (sec.classList.contains('is-section-visible')) return;
      const rect = sec.getBoundingClientRect();
      if (checkAboveOnly ? rect.bottom < 0 : rect.top < limitY && rect.bottom > 0) {
        sec.classList.add('is-section-visible');
        if (sec === carouselEl) carouselEl.classList.add('is-words-visible');
      }
    });
    revealTargets.forEach((el) => {
      if (el.classList.contains('is-visible')) return;
      const rect = el.getBoundingClientRect();
      if (checkAboveOnly ? rect.bottom < 0 : rect.top < vh * 0.96 && rect.bottom > 0) {
        el.classList.add('is-visible');
      }
    });
  };

  if (supportsIntersectionObserver) {
    const sectionObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-section-visible');
            if (entry.target === carouselEl) {
              carouselEl.classList.add('is-words-visible');
            }
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.04, rootMargin: '0px 0px -6% 0px' }
    );
    fadeSections.forEach((sec) => sectionObserver.observe(sec));

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: '0px 0px -4% 0px' }
    );
    revealTargets.forEach((el) => revealObserver.observe(el));

    // Reveal any layers already scrolled past on deep-link or reload
    revealAboveOrFallback(true);
  } else {
    fadeSections.forEach((sec) => sec.classList.add('is-section-visible'));
    revealTargets.forEach((el) => el.classList.add('is-visible'));
    if (carouselEl) carouselEl.classList.add('is-words-visible');
  }

  const checkSectionOverflow = () => {
    const vh = window.innerHeight || 800;
    wipeSections.forEach((sec) => {
      sec.classList.remove('is-tall-fallback');
      if (sec.scrollHeight > vh + 10) {
        sec.classList.add('is-tall-fallback');
      }
    });
  };

  const applySectionWipeShrink = () => {
    const settings = window.ZXAION_WIPE_SETTINGS || {};
    const shrinkMode = settings.shrink || 'little';
    const speedMode = settings.shrinkSpeed || 'gradual';
    const vh = window.innerHeight || 800;

    const shouldSkipShrink = reducedMotion || shrinkMode === 'off';
    const maxShrink = shrinkMode === 'medium' ? 0.14 : 0.075;

    wipeSections.forEach((section, idx) => {
      const content = section.querySelector('.wipe-content');
      if (!content) return;

      const isVisible =
        idx === 0 || section.classList.contains('is-section-visible');

      if (
        shouldSkipShrink ||
        section.classList.contains('is-tall-fallback') ||
        !isVisible
      ) {
        section.classList.remove('is-wipe-shrinking');
        content.style.transform = '';
        content.style.opacity = '';
        return;
      }

      const nextLayer =
        idx === 0
          ? carouselEl || wipeSections[1]
          : wipeSections[idx + 1] || closingSection;

      if (!nextLayer) {
        section.classList.remove('is-wipe-shrinking');
        content.style.transform = '';
        content.style.opacity = '';
        return;
      }

      const nextTop = nextLayer.getBoundingClientRect().top;
      const raw = Math.min(1, Math.max(0, (vh - nextTop) / vh));

      if (raw <= 0.001) {
        section.classList.remove('is-wipe-shrinking');
        content.style.transform = '';
        content.style.opacity = '';
        return;
      }

      const eased =
        speedMode === 'snappy'
          ? 1 - Math.pow(1 - raw, 2.2)
          : raw * raw * (3 - 2 * raw) * 0.65 + raw * 0.35;

      const scale = 1 - eased * maxShrink;
      const sinkY = -eased * 16;
      const opacity = 1 - eased * 0.42;

      section.classList.add('is-wipe-shrinking');
      content.style.transform = `translate3d(0, ${sinkY.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
      content.style.opacity = opacity.toFixed(3);
    });
  };

  let scrollTicking = false;
  const updateScrollUI = () => {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = maxScroll > 0 ? window.scrollY / maxScroll : 0;
    if (progressBar) {
      progressBar.style.transform = `scaleX(${Math.min(1, Math.max(0, ratio))})`;
    }
    if (header) {
      const threshold = header.classList.contains('site-header--glass')
        ? (window.innerHeight || 800) + 48
        : 28;
      header.classList.toggle('is-scrolled', window.scrollY > threshold);
    }
    if (!supportsIntersectionObserver && !reducedMotion) {
      revealAboveOrFallback(false);
    }
    applySectionWipeShrink();
    scrollTicking = false;
  };

  const onScroll = () => {
    if (!scrollTicking) {
      scrollTicking = true;
      requestAnimationFrame(updateScrollUI);
    }
  };

  checkSectionOverflow();
  updateScrollUI();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener(
    'resize',
    () => {
      checkSectionOverflow();
      updateScrollUI();
      syncHeroVideoPlayback();
    },
    { passive: true }
  );

  if (typeof reducedMotionMedia.addEventListener === 'function') {
    reducedMotionMedia.addEventListener('change', (e) => {
      reducedMotion = e.matches;
      document.documentElement.classList.toggle('has-section-fade', !reducedMotion);
      if (reducedMotion) {
        fadeSections.forEach((sec) => sec.classList.add('is-section-visible'));
        revealTargets.forEach((el) => el.classList.add('is-visible'));
        if (carouselEl) carouselEl.classList.add('is-words-visible');
      }
      applySectionWipeShrink();
      syncHeroVideoPlayback();
    });
  }

  // Accurate smooth anchor scrolling across sticky wipe stack & unified showcase hub
  const getNaturalTargetY = (targetEl) => {
    if (!targetEl) return null;
    if (targetEl.id === 'hero') return 0;

    if (wipeSections.length && wipeMain && wipeMain.contains(targetEl)) {
      let y = wipeMain.offsetTop;
      const children = Array.from(wipeMain.children);
      for (const child of children) {
        if (child === targetEl) return y;
        if (child.contains(targetEl)) {
          const childRect = child.getBoundingClientRect();
          const targetRect = targetEl.getBoundingClientRect();
          return y + Math.max(0, targetRect.top - childRect.top - 28);
        }
        if (!child.classList.contains('site-header--glass')) {
          y += child.offsetHeight;
        }
      }
      return y;
    }

    const headerOffset = header ? header.offsetHeight + 14 : 84;
    return Math.max(0, targetEl.getBoundingClientRect().top + window.scrollY - headerOffset);
  };

  document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    const hash = link.getAttribute('href');
    if (!hash || hash === '#') return;
    const target = document.querySelector(hash);
    if (!target) return;

    const targetY = getNaturalTargetY(target);
    if (targetY !== null) {
      e.preventDefault();
      target.classList.add('is-section-visible', 'is-visible');
      const parentWipe = target.closest('.wipe-section');
      if (parentWipe) {
        parentWipe.classList.add('is-section-visible');
      }
      if (target === carouselEl) {
        carouselEl.classList.add('is-words-visible');
      }
      target.querySelectorAll('.js-reveal').forEach((el) => el.classList.add('is-visible'));

      window.scrollTo({
        top: Math.max(0, targetY),
        behavior: reducedMotion ? 'auto' : 'smooth',
      });
    }
  });

  // =========================================================================
  // 4. Horizontal Navigation Carousel Dock (Infinite Draggable + 3D Depth)
  // =========================================================================
  const viewport = document.querySelector('#carousel-viewport');
  const track = document.querySelector('#carousel-track');
  const prevCarouselBtn = document.querySelector('#carousel-prev');
  const nextCarouselBtn = document.querySelector('#carousel-next');
  const carouselShell = document.querySelector('#carousel-3d-shell');
  const carouselItems = track ? Array.from(track.querySelectorAll('.carousel-item')) : [];
  if (viewport && track) {
    const firstGroup = track.querySelector('.carousel-group');
    let offset = 0;
    let glideImpulse = 0;
    let groupWidth = firstGroup ? firstGroup.getBoundingClientRect().width : 0;
    let vpWidth = viewport.clientWidth || 1000;
    let itemLayouts = [];
    let isDragging = false;
    let didDrag = false;
    let startX = 0;
    let dragStartOffset = 0;
    let isHovered = false;
    let isDockInView = true;
    let lastTime = performance.now();

    const recalcWidth = () => {
      if (firstGroup) {
        groupWidth = firstGroup.getBoundingClientRect().width;
      }
      vpWidth = viewport.clientWidth || 1000;
      itemLayouts = carouselItems.map((el) => ({
        el,
        center: el.offsetLeft + el.offsetWidth * 0.5,
      }));
    };
    recalcWidth();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(recalcWidth).catch(() => {});
    }
    window.addEventListener('resize', recalcWidth, { passive: true });

    const wrapOffset = () => {
      if (groupWidth <= 0) return;
      while (offset <= -groupWidth) offset += groupWidth;
      while (offset > 0) offset -= groupWidth;
    };

    const apply3DCarouselDepth = () => {
      if (!itemLayouts.length) return;
      const vpCenter = vpWidth * 0.5;
      const halfSpan = Math.max(260, vpWidth * 0.56);

      for (let i = 0; i < itemLayouts.length; i += 1) {
        const { el, center } = itemLayouts[i];
        const screenCenter = center + offset;
        const dist = screenCenter - vpCenter;

        if (Math.abs(dist) > halfSpan * 1.45) {
          el.style.transform = '';
          el.style.opacity = '';
          continue;
        }

        const norm = Math.max(-1.1, Math.min(1.1, dist / halfSpan));
        const absNorm = Math.abs(norm);
        const rotateY = -norm * 9;
        const scale = 1.03 - absNorm * 0.06;
        const opacity = Math.max(0.72, 1 - absNorm * 0.22);

        el.style.transform = `perspective(900px) rotateY(${rotateY.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(3);
      }
    };

    if (carouselShell) {
      carouselShell.addEventListener('pointermove', (e) => {
        if (reducedMotion || window.innerWidth <= 780) return;
        const rect = carouselShell.getBoundingClientRect();
        const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -3;
        const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 3;
        carouselShell.style.transform = `perspective(1200px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      });
      carouselShell.addEventListener('pointerleave', () => {
        carouselShell.style.transform = '';
      });
    }

    if ('IntersectionObserver' in window && carouselEl) {
      const dockObserver = new IntersectionObserver(
        (entries) => {
          isDockInView = entries[0]?.isIntersecting ?? true;
          if (isDockInView) lastTime = performance.now();
        },
        { threshold: 0.02 }
      );
      dockObserver.observe(carouselEl);
    }

    const tickCarousel = (now) => {
      const dt = Math.min(0.05, Math.max(0, (now - lastTime) / 1000));
      lastTime = now;

      if (Math.abs(glideImpulse) > 0.4) {
        const step = glideImpulse * Math.min(1, dt * 10);
        offset += step;
        glideImpulse -= step;
        wrapOffset();
      } else if (isDockInView && !reducedMotion && !isDragging && !isHovered && groupWidth > 0) {
        offset -= 30 * dt;
        wrapOffset();
      }
      track.style.transform = `translate3d(${offset}px, 0, 0)`;
      if (isDockInView && !reducedMotion) {
        apply3DCarouselDepth();
      }
      requestAnimationFrame(tickCarousel);
    };

    if (prevCarouselBtn) {
      prevCarouselBtn.addEventListener('click', () => {
        recalcWidth();
        glideImpulse += 220;
      });
    }

    if (nextCarouselBtn) {
      nextCarouselBtn.addEventListener('click', () => {
        recalcWidth();
        glideImpulse -= 220;
      });
    }

    viewport.addEventListener('mouseenter', () => {
      isHovered = true;
    });
    viewport.addEventListener('mouseleave', () => {
      isHovered = false;
    });

    viewport.addEventListener('pointerdown', (e) => {
      recalcWidth();
      glideImpulse = 0;
      isDragging = true;
      didDrag = false;
      startX = e.clientX;
      dragStartOffset = offset;
      viewport.classList.add('is-dragging');
      viewport.setPointerCapture(e.pointerId);
    });

    viewport.addEventListener('pointermove', (e) => {
      if (!isDragging) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 5) didDrag = true;
      offset = dragStartOffset + dx;
      wrapOffset();
    });

    const endDrag = (e) => {
      if (!isDragging) return;
      isDragging = false;
      viewport.classList.remove('is-dragging');
      if (viewport.hasPointerCapture(e.pointerId)) {
        viewport.releasePointerCapture(e.pointerId);
      }
      window.setTimeout(() => {
        didDrag = false;
      }, 40);
    };

    viewport.addEventListener('pointerup', endDrag);
    viewport.addEventListener('pointercancel', endDrag);

    viewport.addEventListener('wheel', (e) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
        e.preventDefault();
        recalcWidth();
        offset -= e.deltaX;
        wrapOffset();
      }
    }, { passive: false });

    track.addEventListener('click', (e) => {
      if (didDrag) {
        e.preventDefault();
        return;
      }
      const clickedItem = e.target.closest('.carousel-item');
      if (clickedItem) {
        const href = clickedItem.getAttribute('href');
        track.querySelectorAll('.carousel-item').forEach((item) => {
          item.classList.toggle('is-active', item.getAttribute('href') === href);
        });
      }
    });

    requestAnimationFrame(tickCarousel);
  }

  // =========================================================================
  // 4b. Unified Hub: ZX Gallery Spotlight Carousel (Arrows, Peek Cards & Dots)
  // =========================================================================
  const galleryStage = document.querySelector('#zx-gallery-stage');
  const galleryPrevBtn = document.querySelector('#gallery-slide-prev');
  const galleryNextBtn = document.querySelector('#gallery-slide-next');
  const galleryDots = Array.from(document.querySelectorAll('[data-gallery-dot]'));

  if (galleryStage && galleryDots.length) {
    const gallerySlides = [
      {
        title: 'ZXAION Fantasy World',
        meta: 'Concept Art · 4K',
        src: '/assets/aistudio/1681d085-2021-49b5-a010-c1ea1178d394_f4a36cab.png',
      },
      {
        title: 'Obsidian Violet Flow',
        meta: '3D Abstract · 4K',
        src: '/assets/aistudio/1796557471345_35eef149.jpg',
      },
      {
        title: 'Sakura Sky Sanctuary',
        meta: 'World Design · 4K',
        src: '/assets/aistudio/ff7b0a80-f0e9-47ed-a2d4-dcdf55945f42.png_7ef8457e_4b49a61b.jpg',
      },
      {
        title: 'Citadel Above Clouds',
        meta: 'Environment · 4K',
        src: '/assets/aistudio/PSX_20261206_182300_b3647476.jpg',
      },
      {
        title: 'ZXAION Sovereign Crest',
        meta: 'Brand Art · 4K',
        src: '/assets/aistudio/file_000000002e7c8207b5f0af49cb973535_8d2791af.png',
      },
      {
        title: 'Aether Ring Horizon',
        meta: 'Key Visual · 4K',
        src: '/assets/aistudio/file_0000000040848207b2d3e714f9845c24_b745f253.png',
      },
    ];

    let activeSlide = 0;
    const prevCard = galleryStage.querySelector('[data-gallery-slot="prev"]');
    const featuredCard = galleryStage.querySelector('[data-gallery-slot="featured"]');
    const nextCard = galleryStage.querySelector('[data-gallery-slot="next"]');
    const featuredTitle = document.querySelector('#gallery-featured-title');
    const featuredMeta = document.querySelector('#gallery-featured-meta');

    const syncCardImage = (cardEl, slide) => {
      if (!cardEl || !slide) return;
      const imgEl = cardEl.querySelector('img');
      if (!imgEl) return;
      cardEl.classList.add('is-swapping');
      window.setTimeout(() => {
        imgEl.src = slide.src;
        imgEl.alt = slide.title;
        cardEl.classList.remove('is-swapping');
      }, 110);
    };

    const applyGallerySlide = (nextIdx) => {
      const total = gallerySlides.length;
      activeSlide = (nextIdx + total) % total;
      const prevIdx = (activeSlide - 1 + total) % total;
      const nextItemIdx = (activeSlide + 1) % total;

      const currentSlide = gallerySlides[activeSlide];
      syncCardImage(prevCard, gallerySlides[prevIdx]);
      syncCardImage(featuredCard, currentSlide);
      syncCardImage(nextCard, gallerySlides[nextItemIdx]);

      if (featuredTitle) featuredTitle.textContent = currentSlide.title;
      if (featuredMeta) featuredMeta.textContent = currentSlide.meta;

      galleryDots.forEach((dot, idx) => {
        const isMatch = idx === activeSlide;
        dot.classList.toggle('is-active', isMatch);
        dot.setAttribute('aria-selected', String(isMatch));
      });
    };

    if (galleryPrevBtn) {
      galleryPrevBtn.addEventListener('click', () => {
        applyGallerySlide(activeSlide - 1);
      });
    }

    if (galleryNextBtn) {
      galleryNextBtn.addEventListener('click', () => {
        applyGallerySlide(activeSlide + 1);
      });
    }

    if (prevCard) {
      prevCard.addEventListener('click', () => applyGallerySlide(activeSlide - 1));
      prevCard.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          applyGallerySlide(activeSlide - 1);
        }
      });
    }

    if (nextCard) {
      nextCard.addEventListener('click', () => applyGallerySlide(activeSlide + 1));
      nextCard.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          applyGallerySlide(activeSlide + 1);
        }
      });
    }

    galleryDots.forEach((dot) => {
      dot.addEventListener('click', () => {
        const idx = Number(dot.getAttribute('data-gallery-dot') || 0);
        applyGallerySlide(idx);
      });
    });
  }

  // =========================================================================
  // 5. ZAUDIO Lightweight Web Audio Synth Preview
  // =========================================================================
  const audioDeck = document.querySelector('#zaudio-deck');
  const audioToggle = document.querySelector('#zaudio-toggle');
  const audioLabel = document.querySelector('#zaudio-play-label');
  const nowTitle = document.querySelector('#zaudio-now-title');
  const nowMeta = document.querySelector('#zaudio-now-meta');
  const trackBtns = document.querySelectorAll('[data-track-idx]');

  if (audioDeck && audioToggle && audioLabel) {
    const tracks = [
      { title: 'Horizon Resonance (AI Synth Preview)', meta: 'ZAUDIO Original · 220 Hz Warm Pad', freq: 220 },
      { title: 'Violet Drift Sequence (AI Synth Preview)', meta: 'ZAUDIO Original · 261 Hz Atmospheric', freq: 261.63 },
      { title: 'Kinetic Verse Pulse (AI Synth Preview)', meta: 'ZAUDIO Original · 329 Hz Harmonic', freq: 329.63 },
    ];

    let activeIdx = 0;
    let isPlaying = false;
    let ctx = null;
    let osc1 = null;
    let osc2 = null;
    let masterGain = null;

    const stopSynth = () => {
      if (masterGain && ctx) {
        masterGain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.08);
      }
      window.setTimeout(() => {
        if (osc1) {
          try { osc1.stop(); } catch {}
          osc1.disconnect();
          osc1 = null;
        }
        if (osc2) {
          try { osc2.stop(); } catch {}
          osc2.disconnect();
          osc2 = null;
        }
      }, 120);
      isPlaying = false;
      audioDeck.classList.remove('is-playing');
      audioLabel.textContent = 'Play Preview';
    };

    const startSynth = (freq) => {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!ctx) ctx = new AudioCtx();
      if (ctx.state === 'suspended') ctx.resume();

      if (osc1) {
        try { osc1.stop(); } catch {}
        osc1.disconnect();
      }
      if (osc2) {
        try { osc2.stop(); } catch {}
        osc2.disconnect();
      }

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 680;

      masterGain = ctx.createGain();
      masterGain.gain.value = 0.0001;

      osc1 = ctx.createOscillator();
      osc1.type = 'sawtooth';
      osc1.frequency.value = freq;

      osc2 = ctx.createOscillator();
      osc2.type = 'triangle';
      osc2.frequency.value = freq * 1.5;

      osc1.connect(filter);
      osc2.connect(filter);
      filter.connect(masterGain);
      masterGain.connect(ctx.destination);

      osc1.start();
      osc2.start();
      masterGain.gain.setTargetAtTime(0.055, ctx.currentTime, 0.14);

      isPlaying = true;
      audioDeck.classList.add('is-playing');
      audioLabel.textContent = 'Pause Preview';
    };

    audioToggle.addEventListener('click', () => {
      if (isPlaying) {
        stopSynth();
      } else {
        startSynth(tracks[activeIdx].freq);
      }
    });

    trackBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-track-idx') || 0);
        activeIdx = idx;
        trackBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        if (nowTitle) nowTitle.textContent = tracks[idx].title;
        if (nowMeta) nowMeta.textContent = tracks[idx].meta;
        if (isPlaying) {
          startSynth(tracks[idx].freq);
        }
      });
    });
  }

  // =========================================================================
  // 6. Layer 15: Newsletter Form Validation
  // =========================================================================
  const newsletterForm = document.querySelector('#newsletter-form');
  const newsletterEmail = document.querySelector('#newsletter-email');
  const newsletterStatus = document.querySelector('#newsletter-status');

  if (newsletterForm && newsletterEmail && newsletterStatus) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const value = newsletterEmail.value.trim();
      const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
      if (!valid) {
        newsletterStatus.classList.add('is-error');
        newsletterStatus.textContent = 'Masukkan alamat email yang valid untuk mendaftar pembaruan.';
        newsletterEmail.focus();
        return;
      }
      newsletterStatus.classList.remove('is-error');
      newsletterStatus.textContent = `Terima kasih, ${value} telah tercatat untuk pengumuman resmi ZXAION VERSE.`;
      newsletterForm.reset();
    });
  }
})();
