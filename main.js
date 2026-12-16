/**
 * Portfolio Motion Architecture — GSAP 3 + ScrollTrigger + SplitText + Lenis
 * Organized into modular init functions with matchMedia, reduced-motion safety,
 * ScrollTrigger.batch() optimization, and full context + listener cleanup on route/resize.
 */

let lenisInstance = null;
let tickerCallback = null;
let activeMatchMedia = null;
let hasPlayedPreloader = false;
let pluginsRegistered = false;

/**
 * Registers GSAP plugins once per session.
 */
function ensurePlugins() {
  if (pluginsRegistered) return true;
  if (typeof window === 'undefined' || !window.gsap || !window.ScrollTrigger || !window.SplitText) {
    return false;
  }
  window.gsap.registerPlugin(window.ScrollTrigger, window.SplitText);
  pluginsRegistered = true;
  return true;
}

/**
 * Creates a scoped event-listener registry so every DOM listener is cleanly removed on revert.
 */
function createListenerBag() {
  const listeners = [];
  return {
    add(target, type, handler, options) {
      if (!target) return;
      target.addEventListener(type, handler, options);
      listeners.push(() => target.removeEventListener(type, handler, options));
    },
    clear() {
      while (listeners.length) {
        const off = listeners.pop();
        off();
      }
    },
  };
}

/**
 * Initializes Lenis smooth scrolling and binds it to GSAP ScrollTrigger.
 */
function initLenis() {
  if (lenisInstance || typeof window === 'undefined' || !window.Lenis || !window.gsap) {
    return;
  }
  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;

  lenisInstance = new window.Lenis({
    duration: 1.1,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    touchMultiplier: 1.5,
  });

  lenisInstance.on('scroll', ScrollTrigger.update);

  tickerCallback = (time) => {
    if (lenisInstance) {
      lenisInstance.raf(time * 1000);
    }
  };

  gsap.ticker.add(tickerCallback);
  gsap.ticker.lagSmoothing(0);
}

/**
 * Destroys Lenis when reduced motion is enabled.
 */
function destroyLenis() {
  if (tickerCallback && window.gsap) {
    window.gsap.ticker.remove(tickerCallback);
    tickerCallback = null;
  }
  if (lenisInstance) {
    lenisInstance.destroy();
    lenisInstance = null;
  }
}

/**
 * 1. PAGE PRELOADER
 * Short orange preloader with a 0 -> 100 mono counter, then slides up (yPercent: -100).
 * Runs once on initial page load and triggers the hero + navbar intro.
 */
export function initPreloader(onRevealComplete) {
  const gsap = window.gsap;
  const preloader = document.querySelector('[data-anim="preloader"]');
  const counterEl = document.querySelector('[data-anim="preloader-count"]');

  if (!preloader) {
    if (onRevealComplete) onRevealComplete();
    return;
  }

  if (hasPlayedPreloader) {
    preloader.style.display = 'none';
    if (onRevealComplete) onRevealComplete();
    return;
  }

  hasPlayedPreloader = true;
  const counter = { value: 0 };

  const tl = gsap.timeline({
    onComplete: () => {
      preloader.style.display = 'none';
      if (onRevealComplete) onRevealComplete();
    },
  });

  tl.to(counter, {
    value: 100,
    duration: 0.75,
    ease: 'power2.out',
    onUpdate: () => {
      if (counterEl) {
        counterEl.textContent = String(Math.round(counter.value));
      }
    },
  }).to(
    preloader,
    {
      yPercent: -100,
      duration: 0.7,
      ease: 'power4.inOut',
    },
    '+=0.08'
  );
}

/**
 * 2. NAVBAR ANIMATIONS
 * - Intro: slides down from y: -40 with opacity 0, staggered per item (0.08s)
 * - Scroll direction: hides on scroll down, shows on scroll up
 * - Services mega-menu: hover reveal with staggered rows, reverse on leave
 * - Nav links: underline scales from scaleX 0 to 1 on hover
 */
export function initNav(playIntro = true, bag = createListenerBag()) {
  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;
  const navbar = document.querySelector('[data-anim="navbar"]');
  if (!navbar) return;

  const navItems = navbar.querySelectorAll('[data-anim~="nav-item"]');
  if (playIntro && navItems.length) {
    gsap.from(navItems, {
      y: -40,
      opacity: 0,
      duration: 0.8,
      stagger: 0.08,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
    });
  }

  // Hide on scroll down, show on scroll up
  let isHidden = false;
  ScrollTrigger.create({
    start: 0,
    end: 'max',
    onUpdate: (self) => {
      const menuOpen = navbar.getAttribute('data-menu-open') === 'true';
      const scrollY = self.scroll();
      if (menuOpen || scrollY < 90) {
        if (isHidden) {
          isHidden = false;
          gsap.to(navbar, { yPercent: 0, duration: 0.35, ease: 'power3.out' });
        }
        return;
      }

      if (self.direction === 1 && !isHidden) {
        isHidden = true;
        gsap.to(navbar, { yPercent: -105, duration: 0.35, ease: 'power3.out' });
      } else if (self.direction === -1 && isHidden) {
        isHidden = false;
        gsap.to(navbar, { yPercent: 0, duration: 0.35, ease: 'power3.out' });
      }
    },
  });

  // Nav link underline draw-in on hover
  const navLinks = navbar.querySelectorAll('[data-anim="nav-link"]');
  navLinks.forEach((link) => {
    const underline = link.querySelector('[data-anim="nav-underline"]');
    if (!underline || !link.parentElement) return;

    bag.add(link.parentElement, 'mouseenter', () => {
      gsap.to(underline, { scaleX: 1, duration: 0.3, ease: 'power3.out' });
    });
    bag.add(link.parentElement, 'mouseleave', () => {
      gsap.to(underline, { scaleX: 0, duration: 0.3, ease: 'power3.out' });
    });
  });

  // Services mega-menu hover reveal
  const megaWrapper = navbar.querySelector('[data-anim="mega-wrapper"]');
  const megaMenu = navbar.querySelector('[data-anim="mega-menu"]');
  const megaChevron = navbar.querySelector('[data-anim="mega-chevron"]');
  if (megaWrapper && megaMenu) {
    const megaRows = megaMenu.querySelectorAll('[data-anim="mega-row"]');

    gsap.set(megaMenu, { autoAlpha: 0, y: 12, scale: 0.98, pointerEvents: 'none' });

    const menuTl = gsap.timeline({ paused: true });
    menuTl
      .to(megaMenu, {
        autoAlpha: 1,
        y: 0,
        scale: 1,
        pointerEvents: 'auto',
        duration: 0.32,
        ease: 'power3.out',
      })
      .fromTo(
        megaRows,
        { x: -16, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.32, stagger: 0.05, ease: 'power3.out' },
        '-=0.22'
      );

    bag.add(megaWrapper, 'mouseenter', () => {
      if (megaChevron) {
        gsap.to(megaChevron, { rotation: 180, duration: 0.3, ease: 'power3.out' });
      }
      menuTl.play();
    });

    bag.add(megaWrapper, 'mouseleave', () => {
      if (megaWrapper.getAttribute('data-pinned') === 'true') return;
      if (megaChevron) {
        gsap.to(megaChevron, { rotation: 0, duration: 0.3, ease: 'power3.out' });
      }
      menuTl.reverse();
    });
  }
}

/**
 * 3. HERO INTRO TIMELINES (Home & About)
 * - Home: giant name chars rise (SplitText chars, yPercent 110 -> 0, 0.06s stagger, expo.out),
 *   portrait scales 1.15 -> 1 and fades in, floating intro card fades/slides from right after 0.6s.
 * - About: headline splits into masked lines and slides up, then mono info & photo fade up.
 */
export function initHero(isMobile = false) {
  const gsap = window.gsap;
  const SplitText = window.SplitText;

  // Home Hero
  const wordmark = document.querySelector('[data-anim="hero-wordmark"]');
  const portrait = document.querySelector('[data-anim="hero-portrait"]');
  const heroCard = document.querySelector('[data-anim="hero-card"]');

  if (wordmark) {
    const splitWordmark = new SplitText(wordmark, { type: 'chars' });
    gsap.from(splitWordmark.chars, {
      yPercent: 110,
      duration: isMobile ? 0.8 : 1.05,
      stagger: 0.06,
      ease: 'expo.out',
      clearProps: 'transform',
    });
  }

  if (portrait) {
    gsap.fromTo(
      portrait,
      { scale: 1.15, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        duration: isMobile ? 0.85 : 1.15,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      }
    );
  }

  if (heroCard) {
    gsap.from(heroCard, {
      x: isMobile ? 0 : 36,
      y: isMobile ? 24 : 0,
      opacity: 0,
      duration: 0.85,
      delay: 0.6,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
    });
  }

  // About / Case Study Hero
  const aboutTitle = document.querySelector('[data-anim="about-hero-title"]');
  const aboutMeta = document.querySelectorAll('[data-anim="about-hero-meta"]');
  const aboutPhotos = document.querySelectorAll('[data-anim="about-hero-photo"]');

  if (aboutTitle) {
    const splitLines = new SplitText(aboutTitle, { type: 'lines', mask: 'lines' });
    gsap.from(splitLines.lines, {
      yPercent: 110,
      duration: 1.0,
      stagger: 0.1,
      ease: 'expo.out',
      clearProps: 'transform',
    });
  }

  if (aboutMeta.length) {
    gsap.from(aboutMeta, {
      y: 24,
      opacity: 0,
      duration: 0.85,
      stagger: 0.1,
      delay: 0.25,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
    });
  }

  if (aboutPhotos.length) {
    gsap.from(aboutPhotos, {
      y: 28,
      opacity: 0,
      duration: 0.95,
      stagger: 0.12,
      delay: 0.35,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
    });
  }
}

/**
 * 4. PILL BUTTONS
 * - Magnetic cursor pull within 30px using gsap.quickTo, elastic spring back on leave
 * - Circular arrow icon rotates 45deg and nudges on hover
 * - Expanding radial fill originates from the cursor entry coordinates
 */
export function initButtons(isDesktop = true, bag = createListenerBag()) {
  if (!isDesktop) return;
  const gsap = window.gsap;
  const buttons = document.querySelectorAll('[data-anim~="pill-btn"]');

  buttons.forEach((btn) => {
    const xTo = gsap.quickTo(btn, 'x', { duration: 0.35, ease: 'power3.out' });
    const yTo = gsap.quickTo(btn, 'y', { duration: 0.35, ease: 'power3.out' });
    const fill = btn.querySelector('[data-anim="pill-fill"]');
    const arrow = btn.querySelector('[data-anim="pill-arrow"]');

    bag.add(btn, 'mouseenter', (e) => {
      const rect = btn.getBoundingClientRect();
      if (fill) {
        const relX = e.clientX - rect.left;
        const relY = e.clientY - rect.top;
        const maxScale = Math.ceil((Math.max(rect.width, rect.height) * 2.2) / 16);
        gsap.set(fill, { left: relX, top: relY });
        gsap.to(fill, {
          scale: maxScale,
          duration: 0.4,
          ease: 'power3.out',
        });
      }
      if (arrow) {
        gsap.to(arrow, {
          rotation: 45,
          x: 3,
          y: -1,
          duration: 0.35,
          ease: 'power3.out',
        });
      }
    });

    bag.add(btn, 'mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const dx = Math.max(-30, Math.min(30, (e.clientX - centerX) * 0.35));
      const dy = Math.max(-30, Math.min(30, (e.clientY - centerY) * 0.35));
      xTo(dx);
      yTo(dy);
    });

    bag.add(btn, 'mouseleave', () => {
      gsap.to(btn, {
        x: 0,
        y: 0,
        duration: 0.7,
        ease: 'elastic.out(1, 0.4)',
      });
      if (fill) {
        gsap.to(fill, {
          scale: 0,
          duration: 0.35,
          ease: 'power3.out',
        });
      }
      if (arrow) {
        gsap.to(arrow, {
          rotation: 0,
          x: 0,
          y: 0,
          duration: 0.35,
          ease: 'power3.out',
        });
      }
    });
  });
}

/**
 * 5. SCROLL TEXT EFFECTS
 * - Statement section: SplitText words scrubbed from #9A9A96 to #0E0E0E
 * - "What I hold to" rows (About): ending text scrubs gray -> black + hairline scaleX 0 -> 1
 * - Section headings: SplitText masked lines rise on enter + sibling right description fades up 0.2s later
 */
export function initScrollText() {
  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;
  const SplitText = window.SplitText;

  document.querySelectorAll('[data-anim="fade-up"]').forEach((el) => {
    delete el.dataset.boundByHeading;
  });

  // Statement scrub word reveal
  const scrubEl = document.querySelector('[data-anim="scrub-text"]');
  if (scrubEl) {
    const splitWords = new SplitText(scrubEl, { type: 'words' });
    gsap.set(splitWords.words, { color: '#9A9A96' });
    gsap.to(splitWords.words, {
      color: '#0E0E0E',
      stagger: 0.1,
      ease: 'none',
      scrollTrigger: {
        trigger: scrubEl,
        start: 'top 80%',
        end: 'bottom 40%',
        scrub: true,
      },
    });
  }

  // "What I hold to" rows on About page
  const holdRows = document.querySelectorAll('[data-anim="hold-row"]');
  holdRows.forEach((row) => {
    const endText = row.querySelector('[data-anim="hold-text"]');
    const line = row.querySelector('[data-anim="hold-line"]');

    if (endText) {
      gsap.fromTo(
        endText,
        { color: '#6E6E6A' },
        {
          color: '#0E0E0E',
          ease: 'none',
          scrollTrigger: {
            trigger: row,
            start: 'top 82%',
            end: 'top 45%',
            scrub: true,
          },
        }
      );
    }

    if (line) {
      gsap.fromTo(
        line,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: row,
            start: 'top 85%',
            once: true,
          },
        }
      );
    }
  });

  // Section headings (masked line split) + sibling fade-up
  const splitHeadings = document.querySelectorAll('[data-anim="split-text"]');
  splitHeadings.forEach((heading) => {
    const split = new SplitText(heading, { type: 'lines', mask: 'lines' });
    const headerContainer = heading.closest('div')?.parentElement || heading.parentElement;
    const siblingFade = headerContainer?.querySelector('[data-anim="fade-up"]');

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: heading,
        start: 'top 85%',
        once: true,
      },
    });

    tl.from(split.lines, {
      yPercent: 105,
      duration: 0.95,
      stagger: 0.08,
      ease: 'expo.out',
      clearProps: 'transform',
    });

    if (siblingFade && !siblingFade.dataset.boundByHeading) {
      siblingFade.dataset.boundByHeading = 'true';
      tl.from(
        siblingFade,
        {
          y: 20,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        },
        0.2
      );
    }
  });

  // Remaining standalone fade-up elements batched for performance
  const standaloneFades = Array.from(document.querySelectorAll('[data-anim="fade-up"]')).filter(
    (el) => !el.dataset.boundByHeading
  );

  if (standaloneFades.length) {
    gsap.set(standaloneFades, { y: 24, opacity: 0 });
    ScrollTrigger.batch(standaloneFades, {
      start: 'top 88%',
      once: true,
      onEnter: (batch) =>
        gsap.to(batch, {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }),
    });
  }
}

/**
 * 6. TOOLS STRIP, THREE TEXT COLUMNS & DECORATIVE DIVIDER MARQUEE
 */
function initToolsAndMarquee() {
  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;

  // Tool chips stagger + count-up
  const chips = document.querySelectorAll('[data-anim="tool-chip"]');
  if (chips.length) {
    gsap.set(chips, { y: 20, opacity: 0 });
    ScrollTrigger.batch(chips, {
      start: 'top 88%',
      once: true,
      onEnter: (batch) => {
        gsap.to(batch, {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.05,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });

        batch.forEach((chip) => {
          const countEl = chip.querySelector('[data-anim="tool-count"]');
          if (!countEl) return;
          const target = Number(countEl.getAttribute('data-target') || countEl.textContent || 0);
          const obj = { val: 0 };
          gsap.to(obj, {
            val: target,
            duration: 1.0,
            ease: 'power3.out',
            snap: { val: 1 },
            onUpdate: () => {
              countEl.textContent = String(Math.round(obj.val));
            },
          });
        });
      },
    });
  }

  // Three text columns
  const cols = document.querySelectorAll('[data-anim="text-col"]');
  if (cols.length) {
    gsap.set(cols, { y: 24, opacity: 0 });
    ScrollTrigger.batch(cols, {
      start: 'top 86%',
      once: true,
      onEnter: (batch) =>
        gsap.to(batch, {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.15,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }),
    });
  }

  // Decorative orange pattern divider bands (continuous loop + scroll scrub)
  const dividerBands = document.querySelectorAll('[data-anim="divider-band"]');
  dividerBands.forEach((band) => {
    const track = band.querySelector('[data-anim="divider-track"]');
    if (!track) return;

    // Continuous slow marquee loop
    gsap.to(track, {
      xPercent: -50,
      duration: 24,
      repeat: -1,
      ease: 'none',
    });

    // Horizontal scrub offset tied to scroll
    gsap.fromTo(
      band,
      { xPercent: 0 },
      {
        xPercent: -20,
        ease: 'none',
        scrollTrigger: {
          trigger: band,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      }
    );
  });
}

/**
 * 7. SELECTED WORK (7 split cards)
 * - Left items stagger fade-up
 * - Right image clip-path wipe + inner scale 1.2 -> 1 + parallax yPercent -8 -> 8
 * - Desktop sticky stacking effect with scale 0.95 & brightness 0.8 on previous card
 * - Big metric number count-up
 * - Hover: image scales 1.05 slowly (0.8s) and pill arrow slides right
 */
export function initWorkCards(isDesktop = true, bag = createListenerBag()) {
  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;
  const stackEl = document.querySelector('[data-anim="work-stack"]');
  const cards = Array.from(document.querySelectorAll('[data-anim="work-card"]'));
  if (!cards.length) return;

  const lastCard = cards[cards.length - 1];

  cards.forEach((card, idx) => {
    const leftItems = card.querySelectorAll('[data-anim="work-item"]');
    const media = card.querySelector('[data-anim="work-media"]');
    const img = card.querySelector('[data-anim="work-img"]');
    const numberEl = card.querySelector('[data-anim="work-number"]');
    const btnArrow = card.querySelector('[data-anim~="work-btn"] [data-anim="pill-arrow"]');

    if (isDesktop && cards.length > 1) {
      gsap.set(card, { zIndex: idx + 1 });
    }

    // Reveal timeline per card
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: card,
        start: 'top 84%',
        once: true,
      },
    });

    if (leftItems.length) {
      tl.from(leftItems, {
        y: 26,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }

    if (media) {
      tl.fromTo(
        media,
        { clipPath: 'inset(0 0 100% 0)' },
        { clipPath: 'inset(0 0 0% 0)', duration: 1.0, ease: 'power4.inOut' },
        0.05
      );
    }

    if (img) {
      tl.fromTo(
        img,
        { scale: 1.2 },
        { scale: 1, duration: 1.1, ease: 'power3.out' },
        0.05
      );

      // Subtle parallax inside overflow-hidden frame
      gsap.fromTo(
        img,
        { yPercent: -8 },
        {
          yPercent: 8,
          ease: 'none',
          scrollTrigger: {
            trigger: card,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        }
      );
    }

    // Metric count-up when card becomes visible
    if (numberEl) {
      const rawTarget = numberEl.getAttribute('data-target') || numberEl.textContent || '0';
      const numericTarget = parseInt(rawTarget, 10);
      if (!Number.isNaN(numericTarget)) {
        const countObj = { val: 0 };
        tl.to(
          countObj,
          {
            val: numericTarget,
            duration: 1.0,
            ease: 'power3.out',
            snap: { val: 1 },
            onUpdate: () => {
              numberEl.textContent = String(Math.round(countObj.val));
            },
          },
          0.15
        );
      }
    }

    // Desktop sticky stacking effect: pin each card except the last until the last card locks in
    if (isDesktop && stackEl && cards.length > 1 && idx < cards.length - 1) {
      const nextCard = cards[idx + 1];
      ScrollTrigger.create({
        trigger: card,
        start: 'top 92px',
        endTrigger: lastCard,
        end: 'top 92px',
        pin: true,
        pinSpacing: false,
      });

      gsap.to(card, {
        scale: 0.95,
        filter: 'brightness(0.8)',
        ease: 'none',
        scrollTrigger: {
          trigger: nextCard,
          start: 'top 80%',
          end: 'top 92px',
          scrub: true,
        },
      });
    }

    // Hover scale & arrow slide
    if (isDesktop) {
      bag.add(card, 'mouseenter', () => {
        if (img) {
          gsap.to(img, { scale: 1.05, duration: 0.8, ease: 'power3.out' });
        }
        if (btnArrow) {
          gsap.to(btnArrow, { x: 4, duration: 0.35, ease: 'power3.out' });
        }
      });

      bag.add(card, 'mouseleave', () => {
        if (img) {
          gsap.to(img, { scale: 1, duration: 0.8, ease: 'power3.out' });
        }
        if (btnArrow) {
          gsap.to(btnArrow, { x: 0, duration: 0.35, ease: 'power3.out' });
        }
      });
    }
  });
}

/**
 * 8. FIVE THINGS I DO WELL (hover list)
 * - Purple preview card follows cursor via quickTo (0.4s), scales 0.8 -> 1 on row hover
 * - Hovered row title shifts x +20px, other rows dim to 0.35, index turns orange
 * - Rows stagger in on scroll via ScrollTrigger.batch()
 */
export function initHoverList(isDesktop = true, bag = createListenerBag()) {
  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;
  const listWrap = document.querySelector('[data-anim="hover-list"]');
  if (!listWrap) return;

  const rows = Array.from(listWrap.querySelectorAll('[data-anim="hover-row"]'));
  const preview = listWrap.querySelector('[data-anim="hover-preview"]');
  const previewTitle = preview?.querySelector('[data-anim="hover-preview-title"]');
  const previewTag = preview?.querySelector('[data-anim="hover-preview-tag"]');

  if (rows.length) {
    gsap.set(rows, { y: 24, opacity: 0 });
    ScrollTrigger.batch(rows, {
      start: 'top 88%',
      once: true,
      onEnter: (batch) =>
        gsap.to(batch, {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }),
    });
  }

  if (!isDesktop) return;

  if (preview) {
    gsap.set(preview, { opacity: 0, scale: 0.8 });
    const xTo = gsap.quickTo(preview, 'x', { duration: 0.4, ease: 'power3.out' });
    const yTo = gsap.quickTo(preview, 'y', { duration: 0.4, ease: 'power3.out' });

    bag.add(listWrap, 'mousemove', (e) => {
      const rect = listWrap.getBoundingClientRect();
      const targetX = e.clientX - rect.left + 24;
      const targetY = e.clientY - rect.top - 120;
      const clampedX = Math.max(0, Math.min(rect.width - 310, targetX));
      const clampedY = Math.max(-20, Math.min(rect.height - 220, targetY));
      xTo(clampedX);
      yTo(clampedY);
    });
  }

  rows.forEach((row) => {
    const title = row.querySelector('[data-anim="hover-title"]');
    const indexEl = row.querySelector('[data-anim="hover-index"]');

    bag.add(row, 'mouseenter', () => {
      if (preview) {
        if (previewTitle) previewTitle.textContent = row.getAttribute('data-service-title') || '';
        if (previewTag) previewTag.textContent = row.getAttribute('data-service-tag') || '';
        gsap.to(preview, { opacity: 1, scale: 1, duration: 0.35, ease: 'power3.out' });
      }

      if (title) {
        gsap.to(title, { x: 20, duration: 0.35, ease: 'power3.out' });
      }
      if (indexEl) {
        gsap.to(indexEl, { color: '#FF4F1F', duration: 0.3 });
      }

      rows.forEach((other) => {
        if (other !== row) {
          gsap.to(other, { opacity: 0.35, duration: 0.3, ease: 'power3.out' });
        } else {
          gsap.to(other, { opacity: 1, duration: 0.3, ease: 'power3.out' });
        }
      });
    });

    bag.add(row, 'mouseleave', () => {
      if (title) {
        gsap.to(title, { x: 0, duration: 0.35, ease: 'power3.out' });
      }
      if (indexEl) {
        gsap.to(indexEl, { color: '#6E6E6A', duration: 0.3 });
      }
    });
  });

  bag.add(listWrap, 'mouseleave', () => {
    if (preview) {
      gsap.to(preview, { opacity: 0, scale: 0.8, duration: 0.3, ease: 'power3.out' });
    }
    rows.forEach((row) => {
      gsap.to(row, { opacity: 1, duration: 0.3, ease: 'power3.out' });
    });
  });
}

/**
 * 9. SIX WEEKS PROCESS (2x2 staggered grid)
 * - Clip-path reveal with 0.2s stagger, alternating columns offset by 60px on y on desktop
 * - Background photo parallax + title mask rise + hover overlay darken & image scale 1.06
 */
export function initProcess(isDesktop = true, bag = createListenerBag()) {
  const gsap = window.gsap;
  const SplitText = window.SplitText;
  const grid = document.querySelector('[data-anim="process-grid"]');
  const cards = Array.from(document.querySelectorAll('[data-anim="process-card"]'));
  if (!grid || !cards.length) return;

  // Apply 60px alternating y-offset on desktop for staggered masonry rhythm
  if (isDesktop) {
    cards.forEach((card) => {
      if (card.getAttribute('data-col-offset') === 'true') {
        gsap.set(card, { y: 60 });
      }
    });
  }

  gsap.fromTo(
    cards,
    { clipPath: 'inset(0 0 100% 0)', opacity: 0 },
    {
      clipPath: 'inset(0 0 0% 0)',
      opacity: 1,
      duration: 0.95,
      stagger: 0.2,
      ease: 'power4.inOut',
      scrollTrigger: {
        trigger: grid,
        start: 'top 82%',
        once: true,
      },
    }
  );

  cards.forEach((card) => {
    const img = card.querySelector('[data-anim="process-img"]');
    const overlay = card.querySelector('[data-anim="process-overlay"]');
    const title = card.querySelector('[data-anim="process-title"]');

    if (title) {
      const splitTitle = new SplitText(title, { type: 'lines', mask: 'lines' });
      gsap.from(splitTitle.lines, {
        yPercent: 110,
        duration: 0.9,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: card,
          start: 'top 84%',
          once: true,
        },
      });
    }

    if (img) {
      gsap.fromTo(
        img,
        { yPercent: -8, scale: 1.08 },
        {
          yPercent: 8,
          ease: 'none',
          scrollTrigger: {
            trigger: card,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }

    if (isDesktop) {
      bag.add(card, 'mouseenter', () => {
        if (img) gsap.to(img, { scale: 1.06, duration: 0.4, ease: 'power3.out' });
        if (overlay) gsap.to(overlay, { opacity: 0.85, duration: 0.35, ease: 'power3.out' });
      });
      bag.add(card, 'mouseleave', () => {
        if (img) gsap.to(img, { scale: 1.08, duration: 0.4, ease: 'power3.out' });
        if (overlay) gsap.to(overlay, { opacity: 1, duration: 0.35, ease: 'power3.out' });
      });
    }
  });
}

/**
 * 10. PORTRAIT WIPES, RÉSUMÉ, BEHIND THE WORK, AND CTA CARDS
 */
function initSections(isDesktop = true) {
  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;

  // Portrait wipe + parallax (Home About Teaser, About CTA, Case Study Gallery)
  const portraitWipes = document.querySelectorAll('[data-anim="portrait-wipe"]');
  portraitWipes.forEach((wrap) => {
    const img = wrap.querySelector('[data-anim="portrait-img"]');
    gsap.fromTo(
      wrap,
      { clipPath: 'inset(100% 0 0 0)' },
      {
        clipPath: 'inset(0% 0 0 0)',
        duration: 1.0,
        ease: 'power4.inOut',
        scrollTrigger: {
          trigger: wrap,
          start: 'top 85%',
          once: true,
        },
      }
    );
    if (img) {
      gsap.fromTo(
        img,
        { yPercent: -6, scale: 1.08 },
        {
          yPercent: 6,
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: wrap,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }
  });

  // Résumé left dark card + staggered table rows with hairline draw-in
  const resumeCard = document.querySelector('[data-anim="resume-card"]');
  if (resumeCard) {
    gsap.from(resumeCard, {
      x: isDesktop ? -60 : 0,
      y: isDesktop ? 0 : 24,
      opacity: 0,
      duration: 0.9,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: resumeCard,
        start: 'top 85%',
        once: true,
      },
    });
  }

  const resumeRows = document.querySelectorAll('[data-anim="resume-row"]');
  if (resumeRows.length) {
    gsap.set(resumeRows, { y: 24, opacity: 0 });
    ScrollTrigger.batch(resumeRows, {
      start: 'top 88%',
      once: true,
      onEnter: (batch) => {
        gsap.to(batch, {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
        batch.forEach((row) => {
          const line = row.querySelector('[data-anim="resume-line"]');
          if (line) {
            gsap.fromTo(
              line,
              { scaleX: 0 },
              { scaleX: 1, duration: 0.85, ease: 'power3.out' }
            );
          }
        });
      },
    });
  }

  // Behind the Work (About page): 3 tall photos with clip-path wipe & parallax speeds (-10, 0, 10)
  const behindPhotos = document.querySelectorAll('[data-anim="behind-photo"]');
  behindPhotos.forEach((photoWrap) => {
    const caption = photoWrap.parentElement?.querySelector('[data-anim="behind-caption"]');
    const speed = Number(photoWrap.getAttribute('data-speed') || 0);

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: photoWrap,
        start: 'top 85%',
        once: true,
      },
    });

    tl.fromTo(
      photoWrap,
      { clipPath: 'inset(100% 0 0 0)' },
      { clipPath: 'inset(0% 0 0 0)', duration: 1.0, ease: 'power4.inOut' }
    );

    if (caption) {
      tl.from(
        caption,
        {
          y: 16,
          opacity: 0,
          duration: 0.7,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        },
        '-=0.35'
      );
    }

    if (isDesktop && speed !== 0) {
      gsap.fromTo(
        photoWrap,
        { yPercent: -speed },
        {
          yPercent: speed,
          ease: 'none',
          scrollTrigger: {
            trigger: photoWrap,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }
  });

  // CTA Cards scale 0.92 -> 1 + gradient color wipe on orange words
  const ctaCards = document.querySelectorAll('[data-anim="cta-card"]');
  if (ctaCards.length) {
    gsap.set(ctaCards, { scale: 0.92, opacity: 0 });
    ScrollTrigger.batch(ctaCards, {
      start: 'top 86%',
      once: true,
      onEnter: (batch) => {
        gsap.to(batch, {
          scale: 1,
          opacity: 1,
          duration: 0.9,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });

        batch.forEach((card) => {
          const highlight = card.querySelector('[data-anim="cta-highlight"]');
          if (highlight) {
            gsap.fromTo(
              highlight,
              { backgroundPosition: '100% 0' },
              {
                backgroundPosition: '0% 0',
                duration: 1.0,
                delay: 0.25,
                ease: 'power3.out',
              }
            );
          }
        });
      },
    });
  }
}

/**
 * 11. FAQ ACCORDION
 * - Animates answer height from 0 to "auto" + opacity via gsap.fromTo
 * - Rotates plus icon 45deg to become close icon
 * - Keeps only one item open at a time
 */
export function initFAQ(reducedMotion = false, bag = createListenerBag()) {
  const gsap = window.gsap;
  const faqList = document.querySelector('[data-anim="faq-list"]');
  if (!faqList) return;

  const items = Array.from(faqList.querySelectorAll('[data-anim="faq-item"]'));
  const dur = reducedMotion ? 0 : 0.4;

  items.forEach((item) => {
    const isOpen = item.getAttribute('data-faq-open') === 'true';
    const content = item.querySelector('[data-anim="faq-content"]');
    const icon = item.querySelector('[data-anim="faq-icon"]');
    const trigger = item.querySelector('[data-anim="faq-trigger"]');

    if (content) {
      gsap.set(content, isOpen ? { height: 'auto', opacity: 1 } : { height: 0, opacity: 0 });
    }
    if (icon) {
      gsap.set(icon, { rotation: isOpen ? 45 : 0 });
    }
    if (trigger) {
      trigger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    }

    if (!trigger) return;

    bag.add(trigger, 'click', () => {
      const currentlyOpen = item.getAttribute('data-faq-open') === 'true';

      // Close any other open items first
      items.forEach((other) => {
        if (other !== item && other.getAttribute('data-faq-open') === 'true') {
          const otherContent = other.querySelector('[data-anim="faq-content"]');
          const otherIcon = other.querySelector('[data-anim="faq-icon"]');
          const otherTrigger = other.querySelector('[data-anim="faq-trigger"]');

          other.setAttribute('data-faq-open', 'false');
          otherTrigger?.setAttribute('aria-expanded', 'false');

          if (otherContent) {
            gsap.to(otherContent, {
              height: 0,
              opacity: 0,
              duration: reducedMotion ? 0 : 0.35,
              ease: 'power3.out',
            });
          }
          if (otherIcon) {
            otherIcon.classList.remove('bg-primary', 'border-primary', 'text-on-primary');
            otherIcon.classList.add('border-outline-hairline', 'text-near-black');
            gsap.to(otherIcon, { rotation: 0, duration: dur, ease: 'power3.out' });
          }
        }
      });

      if (currentlyOpen) {
        item.setAttribute('data-faq-open', 'false');
        trigger.setAttribute('aria-expanded', 'false');
        if (content) {
          gsap.to(content, {
            height: 0,
            opacity: 0,
            duration: reducedMotion ? 0 : 0.35,
            ease: 'power3.out',
          });
        }
        if (icon) {
          icon.classList.remove('bg-primary', 'border-primary', 'text-on-primary');
          icon.classList.add('border-outline-hairline', 'text-near-black');
          gsap.to(icon, { rotation: 0, duration: dur, ease: 'power3.out' });
        }
      } else {
        item.setAttribute('data-faq-open', 'true');
        trigger.setAttribute('aria-expanded', 'true');
        if (content) {
          gsap.fromTo(
            content,
            { height: 0, opacity: 0 },
            {
              height: 'auto',
              opacity: 1,
              duration: reducedMotion ? 0 : 0.45,
              ease: 'power3.out',
            }
          );
        }
        if (icon) {
          icon.classList.add('bg-primary', 'border-primary', 'text-on-primary');
          icon.classList.remove('border-outline-hairline', 'text-near-black');
          gsap.to(icon, { rotation: 45, duration: dur, ease: 'power3.out' });
        }
      }
    });
  });
}

/**
 * 12. CUSTOM DESKTOP CURSOR
 * - Small 12px orange circle following mouse via gsap.quickTo
 * - Grows to 80px with "View" label over project images, shrinks over buttons
 * - Disabled on touch devices and mobile viewports
 */
export function initCursor(isDesktop = true, bag = createListenerBag()) {
  const existing = document.querySelector('[data-anim="cursor"]');
  if (!isDesktop || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    if (existing) existing.remove();
    return;
  }

  const gsap = window.gsap;
  let cursor = existing;
  if (!cursor) {
    cursor = document.createElement('div');
    cursor.setAttribute('data-anim', 'cursor');
    cursor.setAttribute('aria-hidden', 'true');
    cursor.className = 'custom-cursor';
    const label = document.createElement('span');
    label.className = 'custom-cursor-label';
    label.textContent = 'View';
    cursor.appendChild(label);
    document.body.appendChild(cursor);
  }

  const labelEl = cursor.querySelector('.custom-cursor-label');
  const xTo = gsap.quickTo(cursor, 'x', { duration: 0.2, ease: 'power3.out' });
  const yTo = gsap.quickTo(cursor, 'y', { duration: 0.2, ease: 'power3.out' });

  bag.add(document, 'mousemove', (e) => {
    gsap.to(cursor, { opacity: 1, duration: 0.2, overwrite: 'auto' });
    xTo(e.clientX);
    yTo(e.clientY);
  });

  bag.add(document, 'mouseleave', () => {
    gsap.to(cursor, { opacity: 0, duration: 0.2 });
  });

  // Project image targets ("View")
  const viewTargets = document.querySelectorAll('[data-cursor="view"]');
  viewTargets.forEach((target) => {
    bag.add(target, 'mouseenter', () => {
      gsap.to(cursor, {
        width: 80,
        height: 80,
        duration: 0.3,
        ease: 'power3.out',
      });
      if (labelEl) {
        gsap.to(labelEl, { opacity: 1, duration: 0.25 });
      }
    });
    bag.add(target, 'mouseleave', () => {
      gsap.to(cursor, {
        width: 12,
        height: 12,
        duration: 0.3,
        ease: 'power3.out',
      });
      if (labelEl) {
        gsap.to(labelEl, { opacity: 0, duration: 0.2 });
      }
    });
  });

  // Buttons & links (shrink)
  const interactiveTargets = document.querySelectorAll('a, button');
  interactiveTargets.forEach((target) => {
    bag.add(target, 'mouseenter', () => {
      gsap.to(cursor, { scale: 0.5, duration: 0.25, ease: 'power3.out' });
    });
    bag.add(target, 'mouseleave', () => {
      gsap.to(cursor, { scale: 1, duration: 0.25, ease: 'power3.out' });
    });
  });
}

/**
 * 13. FOOTER
 * - Giant wordmark rises from yPercent: 100 to 0 scrubbed to footer reveal
 * - Email address underline draws in on hover (scaleX 0 -> 1)
 */
export function initFooter(isDesktop = true, bag = createListenerBag()) {
  const gsap = window.gsap;
  const footer = document.querySelector('[data-anim="footer"]');
  if (!footer) return;

  const wordmark = footer.querySelector('[data-anim="footer-wordmark"]');
  const emailLink = footer.querySelector('[data-anim="footer-email"]');
  const emailLine = footer.querySelector('[data-anim="footer-email-line"]');

  if (wordmark) {
    gsap.fromTo(
      wordmark,
      { yPercent: 100 },
      {
        yPercent: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: isDesktop ? 'main' : footer,
          start: isDesktop ? 'bottom bottom' : 'top bottom',
          end: isDesktop ? 'bottom 45%' : 'bottom bottom',
          scrub: true,
        },
      }
    );
  }

  if (emailLink && emailLine) {
    bag.add(emailLink, 'mouseenter', () => {
      gsap.to(emailLine, { scaleX: 1, duration: 0.35, ease: 'power3.out' });
    });
    bag.add(emailLink, 'mouseleave', () => {
      gsap.to(emailLine, { scaleX: 0, duration: 0.35, ease: 'power3.out' });
    });
  }
}

/**
 * Refreshes ScrollTrigger after all images finish loading to prevent shifted pin/trigger offsets.
 */
function bindImageLoadRefresh(bag) {
  const ScrollTrigger = window.ScrollTrigger;
  const images = Array.from(document.querySelectorAll('img'));
  images.forEach((img) => {
    if (!img.complete) {
      bag.add(img, 'load', () => ScrollTrigger.refresh(), { once: true });
      bag.add(img, 'error', () => ScrollTrigger.refresh(), { once: true });
    }
  });
}

/**
 * Master initializer called on initial load and after React route/filter updates.
 */
export function initPortfolioMotion() {
  if (!ensurePlugins()) {
    const preloader = document.querySelector('[data-anim="preloader"]');
    if (preloader) preloader.style.display = 'none';
    return () => {};
  }

  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;

  // Clean up any previous matchMedia / context before re-initializing
  cleanupPortfolioMotion();

  const mm = gsap.matchMedia();
  activeMatchMedia = mm;

  // Respect prefers-reduced-motion: disable all animations & show everything cleanly
  mm.add('(prefers-reduced-motion: reduce)', () => {
    destroyLenis();
    const bag = createListenerBag();
    const preloader = document.querySelector('[data-anim="preloader"]');
    if (preloader) preloader.style.display = 'none';

    const cursor = document.querySelector('[data-anim="cursor"]');
    if (cursor) cursor.remove();

    initFAQ(true, bag);
    return () => bag.clear();
  });

  // Desktop (>= 768px): full motion experience
  mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
    initLenis();
    const bag = createListenerBag();

    const ctx = gsap.context(() => {
      initPreloader(() => {
        initHero(false);
        initNav(true, bag);
      });
      initButtons(true, bag);
      initScrollText();
      initToolsAndMarquee();
      initWorkCards(true, bag);
      initHoverList(true, bag);
      initProcess(true, bag);
      initSections(true);
      initFAQ(false, bag);
      initFooter(true, bag);
      initCursor(true, bag);
    });

    bindImageLoadRefresh(bag);
    ScrollTrigger.refresh();

    return () => {
      bag.clear();
      ctx.revert();
    };
  });

  // Mobile (< 768px): lighter motion experience without heavy pinning, cursor, or magnetic hover
  mm.add('(max-width: 767px) and (prefers-reduced-motion: no-preference)', () => {
    initLenis();
    const bag = createListenerBag();

    const ctx = gsap.context(() => {
      initPreloader(() => {
        initHero(true);
        initNav(true, bag);
      });
      initScrollText();
      initToolsAndMarquee();
      initWorkCards(false, bag);
      initHoverList(false, bag);
      initProcess(false, bag);
      initSections(false);
      initFAQ(false, bag);
      initFooter(false, bag);
      initCursor(false, bag);
    });

    bindImageLoadRefresh(bag);
    ScrollTrigger.refresh();

    return () => {
      bag.clear();
      ctx.revert();
    };
  });

  return cleanupPortfolioMotion;
}

/**
 * Kills all active GSAP timelines, ScrollTriggers, SplitText instances, and matchMedia contexts.
 */
export function cleanupPortfolioMotion() {
  if (activeMatchMedia) {
    activeMatchMedia.revert();
    activeMatchMedia = null;
  }
  if (window.ScrollTrigger) {
    window.ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
  }
}
