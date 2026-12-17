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
  const plugins = [window.ScrollTrigger, window.SplitText, window.ScrollToPlugin].filter(Boolean);
  window.gsap.registerPlugin(...plugins);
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
 * - Home: reveals the fixed navbar when the statement section reaches 80px from the top
 * - Inner pages: hides on scroll down and shows on scroll up
 * - Services mega-menu: hover reveal with staggered rows, reverse on leave
 * - Nav links: underline scales from scaleX 0 to 1 on hover
 */
export function initNav(playIntro = true, bag = createListenerBag()) {
  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;
  const navbar = document.querySelector('[data-anim="navbar"]');
  if (!navbar) return;

  const isHome = navbar.getAttribute('data-nav-home') === 'true';
  const navItems = navbar.querySelectorAll('[data-anim~="nav-item"]');
  if (playIntro && !isHome && navItems.length) {
    gsap.from(navItems, {
      y: -40,
      opacity: 0,
      duration: 0.8,
      stagger: 0.08,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
    });
  }

  if (isHome) {
    const statement = document.querySelector('[data-anim="statement-section"]');
    const duration = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 0.5;
    gsap.set(navbar, { yPercent: -120, autoAlpha: 0, pointerEvents: 'none' });

    if (statement) {
      ScrollTrigger.create({
        trigger: statement,
        start: 'top 80px',
        onEnter: () => {
          gsap.to(navbar, {
            yPercent: 0,
            autoAlpha: 1,
            pointerEvents: 'auto',
            duration,
            ease: 'power3.out',
            overwrite: true,
          });
        },
        onEnterBack: () => {
          gsap.to(navbar, {
            yPercent: 0,
            autoAlpha: 1,
            pointerEvents: 'auto',
            duration,
            ease: 'power3.out',
            overwrite: true,
          });
        },
        onLeaveBack: () => {
          gsap.to(navbar, {
            yPercent: -120,
            autoAlpha: 0,
            pointerEvents: 'none',
            duration,
            ease: 'power3.out',
            overwrite: true,
          });
        },
      });
    }
  } else {
    // Hide on scroll down, show on scroll up on inner pages.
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
  }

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
 * - Home: wordmark, portrait reveal, and info card animate together after the stage scales in.
 * - About: headline splits into masked lines and slides up, then mono info & photo fade up.
 */
export function initHero(isMobile = false) {
  const gsap = window.gsap;
  const SplitText = window.SplitText;

  // Home Hero
  const homeHero = document.querySelector('[data-anim="home-hero"]');
  const wordmark = document.querySelector('[data-anim="hero-wordmark"]');
  const portrait = document.querySelector('[data-anim="hero-portrait"]');
  const heroCard = document.querySelector('[data-anim="hero-card"]');

  if (homeHero) {
    const intro = gsap.timeline();
    const introStart = 0.12;
    intro.fromTo(
      homeHero,
      { scale: 0.96 },
      { scale: 1, duration: 0.8, ease: 'power3.out', clearProps: 'transform' }
    );

    const identity = homeHero.querySelector('[data-anim~="hero-identity"]');
    if (identity) {
      intro.from(identity, {
        y: 18,
        opacity: 0,
        duration: 0.55,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      }, introStart);
    }

    if (wordmark) {
      const splitWordmark = new SplitText(wordmark, { type: 'chars' });
      intro.from(splitWordmark.chars, {
        yPercent: 110,
        duration: isMobile ? 0.8 : 1.05,
        stagger: 0.06,
        ease: 'expo.out',
        clearProps: 'transform',
      }, introStart);
    }

    if (portrait) {
      intro.fromTo(
        portrait,
        { y: () => portrait.offsetHeight },
        {
          y: 0,
          duration: isMobile ? 0.95 : 1.1,
          ease: 'power3.out',
          clearProps: 'transform',
        },
        introStart
      );
    }

    if (heroCard) {
      intro.from(heroCard, {
        x: isMobile ? 0 : 60,
        y: isMobile ? 24 : 0,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      }, introStart);

      const cardItems = heroCard.querySelectorAll('[data-anim="hero-intro-item"]');
      if (cardItems.length) {
        intro.from(cardItems, {
          y: 16,
          opacity: 0,
          duration: 0.5,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }, introStart + 0.42);
      }
    }

    const bottomItems = homeHero.querySelectorAll('.home-hero-actions [data-anim="hero-intro-item"]');
    if (bottomItems.length) {
      intro.from(bottomItems, {
        y: 18,
        opacity: 0,
        duration: 0.55,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      }, introStart + 0.42);
    }

    if (portrait) {
      gsap.to(portrait, {
        yPercent: -10,
        ease: 'none',
        scrollTrigger: {
          trigger: homeHero,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      });
    }
    if (wordmark) {
      gsap.to(wordmark, {
        yPercent: 6,
        ease: 'none',
        scrollTrigger: {
          trigger: homeHero,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      });
    }
  } else if (wordmark) {
    const splitWordmark = new SplitText(wordmark, { type: 'chars' });
    gsap.from(splitWordmark.chars, {
      yPercent: 110,
      duration: isMobile ? 0.8 : 1.05,
      stagger: 0.06,
      ease: 'expo.out',
      clearProps: 'transform',
    });
  }

  if (!homeHero && portrait) {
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

  if (!homeHero && heroCard) {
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
  const heroAvatarStack = document.querySelector('[data-anim="hero-avatars"]');
  if (heroAvatarStack) {
    const avatars = heroAvatarStack.querySelectorAll('.home-hero-stack-avatar, .home-hero-stack-count');
    bag.add(heroAvatarStack, 'mouseenter', () => {
      gsap.to(avatars, {
        y: -6,
        duration: 0.3,
        stagger: 0.05,
        ease: 'power3.out',
      });
    });
    bag.add(heroAvatarStack, 'mouseleave', () => {
      gsap.to(avatars, {
        y: 0,
        duration: 0.3,
        stagger: 0.05,
        ease: 'power3.out',
      });
    });
  }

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

  // Statement word reveal and background pattern parallax
  const statement = document.querySelector('[data-anim="statement-section"]');
  const statementLines = Array.from(document.querySelectorAll('[data-anim="statement-line"]'));
  if (statement && statementLines.length) {
    const statementWords = [];
    statementLines.forEach((line, index) => {
      const split = new SplitText(line, { type: 'words' });
      gsap.set(split.words, {
        color: index === 2 ? '#8C867F' : 'rgba(255,255,255,0.85)',
      });
      statementWords.push(...split.words);
    });

    gsap.to(statementWords, {
      color: '#0E0E0E',
      stagger: 0.1,
      ease: 'none',
      scrollTrigger: {
        trigger: statement,
        start: 'top top',
        end: () => `+=${statement.offsetHeight}`,
        scrub: 1,
      },
    });

    const pattern = statement.querySelector('[data-anim="statement-pattern"]');
    if (pattern) {
      gsap.to(pattern, {
        y: -40,
        ease: 'none',
        scrollTrigger: {
          trigger: statement,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      });
    }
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

  // Three text columns and their drawing rules
  const cols = document.querySelectorAll('[data-anim="text-col"]');
  const columns = document.querySelector('[data-anim="text-columns"]');
  const topLine = document.querySelector('[data-anim="columns-topline"]');
  const columnRules = document.querySelectorAll('[data-anim="column-rule"]');
  if (cols.length && columns && topLine) {
    gsap.set(cols, { y: 24, opacity: 0 });
    gsap.set(topLine, { scaleX: 0 });
    gsap.set(columnRules, { scaleY: 0 });
    const columnsTl = gsap.timeline({
      scrollTrigger: {
        trigger: columns,
        start: 'top 86%',
        once: true,
      },
    });
    columnsTl
      .to(topLine, { scaleX: 1, duration: 0.8, ease: 'power3.out' })
      .to(columnRules, { scaleY: 1, duration: 0.6, stagger: 0.1, ease: 'power3.out' }, 0.12)
      .to(
        cols,
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.15,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        },
        0.22
      );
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

  const workDivider = document.querySelector('[data-anim="work-divider"]');
  const workDividerTrack = workDivider?.querySelector('[data-anim="work-divider-track"]');
  if (workDivider && workDividerTrack) {
    gsap.to(workDividerTrack, {
      xPercent: -50,
      duration: 30,
      repeat: -1,
      ease: 'none',
    });
  }
}

/**
 * 7. SELECTED WORK (7 split cards)
 * - Left items stagger fade-up
 * - Right image clip-path wipe + inner scale 1.2 -> 1 + parallax yPercent -6 -> 6
 * - Gentle sticky stacking scale; cards stay bright while overlapping
 * - Big metric number count-up
 * - Hover: image scales gently and a local case-study label follows the pointer
 */
export function initWorkCards(isDesktop = true, bag = createListenerBag()) {
  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;
  const cards = Array.from(document.querySelectorAll('[data-anim="work-card"]'));
  if (!cards.length) return;

  cards.forEach((card, idx) => {
    const leftItems = card.querySelectorAll('[data-anim="work-item"]');
    const media = card.querySelector('[data-anim="work-media"]');
    const img = card.querySelector('[data-anim="work-img"]');
    const numberEl = card.querySelector('[data-anim="work-number"]');
    const viewCursor = media?.querySelector('[data-anim="work-cursor"]');

    if (cards.length > 1) {
      gsap.set(card, { zIndex: idx + 1 });
    }

    // Reveal timeline per card
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: card,
        start: 'top 85%',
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
        { clipPath: 'inset(0 0 0% 0)', duration: 1.2, ease: 'expo.out' },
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
        { yPercent: -6 },
        {
          yPercent: 6,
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
        numberEl.textContent = '0';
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

    // Let CSS sticky position cards; animate each covered card as the next card arrives.
    if (cards.length > 1 && idx < cards.length - 1) {
      const nextCard = cards[idx + 1];
      gsap.to(card, {
        scale: 0.98,
        ease: 'none',
        scrollTrigger: {
          trigger: nextCard,
          start: 'top 80%',
          end: isDesktop ? 'top 72px' : 'top 64px',
          scrub: true,
        },
      });
    }

    // Hover the image panel only; its local label follows the pointer.
    if (isDesktop && media) {
      const cursorXTo = viewCursor
        ? gsap.quickTo(viewCursor, 'x', { duration: 0.35, ease: 'power3.out' })
        : null;
      const cursorYTo = viewCursor
        ? gsap.quickTo(viewCursor, 'y', { duration: 0.35, ease: 'power3.out' })
        : null;

      bag.add(media, 'mouseenter', () => {
        if (img) {
          gsap.to(img, { scale: 1.04, duration: 0.8, ease: 'power3.out' });
        }
        if (viewCursor) {
          gsap.to(viewCursor, { scale: 1, opacity: 1, duration: 0.25, ease: 'power3.out' });
        }
      });

      bag.add(media, 'mousemove', (event) => {
        const bounds = media.getBoundingClientRect();
        cursorXTo?.(event.clientX - bounds.left);
        cursorYTo?.(event.clientY - bounds.top);
      });

      bag.add(media, 'mouseleave', () => {
        if (img) {
          gsap.to(img, { scale: 1, duration: 0.8, ease: 'power3.out' });
        }
        if (viewCursor) {
          gsap.to(viewCursor, { scale: 0, opacity: 0, duration: 0.2, ease: 'power3.out' });
        }
      });
    }
  });
}

/**
 * 8. FIVE THINGS I DO WELL
 * - Service rows control a sticky showcase with a five-second auto-advance
 * - Preview transitions and its progress line follow the active service
 */
export function initHoverList(isDesktop = true, bag = createListenerBag()) {
  const gsap = window.gsap;
  const section = document.querySelector('#services');
  const layout = section?.querySelector('[data-anim="hover-list"]');
  const list = section?.querySelector('[data-anim="service-list"]');
  const preview = section?.querySelector('[data-anim="service-preview"]');
  if (!section || !layout || !list || !preview) return;

  const rows = Array.from(list.querySelectorAll('[data-anim="hover-row"]'));
  const heading = section.querySelector('[data-anim="service-heading"]');
  const listLine = section.querySelector('[data-anim="service-list-line"]');
  const hoverHighlight = section.querySelector('[data-anim="service-hover-highlight"]');
  const previewBody = preview.querySelector('[data-anim="service-preview-body"]');
  const counter = preview.querySelector('[data-anim="service-current-count"]');
  const progress = preview.querySelector('[data-anim="service-progress"]');
  const siteScroll = preview.querySelector('[data-anim="service-site-scroll"]');
  const allServicesLink = section.querySelector('[data-anim="service-all-link"]');
  const hasHover = isDesktop && window.matchMedia(
    '(min-width: 1024px) and (hover: hover) and (pointer: fine)'
  ).matches;
  let activeIndex = Number(preview.getAttribute('data-service-index') || 0);
  let paused = false;
  let autoplayTween = null;
  let changeTimeline = null;

  if (hoverHighlight && rows[0]) {
    gsap.set(hoverHighlight, { y: 0, height: rows[0].offsetHeight, opacity: 0 });
  }

  const animateIncomingPreview = () => {
    window.requestAnimationFrame(() => {
      if (previewBody) {
        gsap.fromTo(
          previewBody,
          { yPercent: 8, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.6,
            ease: 'power3.inOut',
            clearProps: 'transform',
          }
        );
      }
      if (counter) {
        gsap.fromTo(
          counter,
          { yPercent: 100, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.35, ease: 'power3.out', clearProps: 'transform' }
        );
      }
    });
  };

  const startAutoplay = () => {
    if (paused || !progress || rows.length < 2) return;
    if (autoplayTween?.isActive()) return;
    autoplayTween?.kill();
    gsap.set(progress, { scaleX: 0, transformOrigin: 'left center' });
    autoplayTween = gsap.to(progress, {
      scaleX: 1,
      duration: 5,
      ease: 'none',
      onComplete: () => changeService((activeIndex + 1) % rows.length, true),
    });
  };

  const commitService = (index, resumeAutoplay) => {
    activeIndex = index;
    preview.setAttribute('data-service-index', String(index));
    window.dispatchEvent(new CustomEvent('home-service-change', { detail: index }));
    animateIncomingPreview();
    if (resumeAutoplay && !paused) startAutoplay();
  };

  const changeService = (index, resumeAutoplay = false) => {
    if (index < 0 || index >= rows.length || index === activeIndex) {
      if (resumeAutoplay) startAutoplay();
      return;
    }

    changeTimeline?.kill();
    if (!previewBody && !counter) {
      commitService(index, resumeAutoplay);
      return;
    }

    changeTimeline = gsap.timeline({
      onComplete: () => {
        changeTimeline = null;
        commitService(index, resumeAutoplay);
      },
    });
    if (previewBody) {
      changeTimeline.to(
        previewBody,
        { yPercent: -8, opacity: 0, duration: 0.25, ease: 'power3.in' },
        0
      );
    }
    if (counter) {
      changeTimeline.to(counter, { yPercent: -100, opacity: 0, duration: 0.2, ease: 'power2.in' }, 0);
    }
  };

  const setHoveredRow = (row) => {
    const index = Number(row.getAttribute('data-service-index'));
    if (!Number.isInteger(index)) return;
    paused = true;
    autoplayTween?.pause();
    changeService(index);

    if (hoverHighlight) {
      gsap.to(hoverHighlight, {
        y: row.offsetTop,
        height: row.offsetHeight,
        opacity: 1,
        duration: 0.4,
        ease: 'power3.out',
        overwrite: 'auto',
      });
    }

    rows.forEach((other, otherIndex) => {
      const title = other.querySelector('[data-anim="hover-title"]');
      const indexEl = other.querySelector('[data-anim="hover-index"]');
      const isActive = otherIndex === index;
      other.classList.toggle('is-active', isActive);
      gsap.to(other, { opacity: isActive ? 1 : 0.3, duration: 0.3, ease: 'power3.out' });
      if (title) gsap.to(title, { x: isActive ? 18 : 0, duration: 0.4, ease: 'power3.out' });
      if (indexEl) gsap.to(indexEl, { color: isActive ? '#FF4F1F' : '#B8B5AF', duration: 0.3 });
    });
  };

  const resetHoveredRows = () => {
    paused = false;
    if (hoverHighlight) {
      gsap.to(hoverHighlight, { opacity: 0, duration: 0.2, ease: 'power2.out' });
    }
    rows.forEach((row) => {
      row.classList.remove('is-active');
      const title = row.querySelector('[data-anim="hover-title"]');
      const indexEl = row.querySelector('[data-anim="hover-index"]');
      gsap.to(row, { opacity: 1, duration: 0.3, ease: 'power3.out' });
      if (title) gsap.to(title, { x: 0, duration: 0.4, ease: 'power3.out' });
      if (indexEl) gsap.to(indexEl, { color: '#B8B5AF', duration: 0.3 });
    });
    startAutoplay();
  };

  const indexes = rows.map((row) => row.querySelector('[data-anim="hover-index"]')).filter(Boolean);
  const titles = rows.map((row) => row.querySelector('[data-anim="hover-title"]')).filter(Boolean);
  const descriptions = rows
    .map((row) => row.querySelector('[data-anim="service-description"]'))
    .filter(Boolean);

  if (heading && listLine) {
    gsap.set(heading, { yPercent: 100 });
    gsap.set(listLine, { scaleX: 0 });
    gsap.set(indexes, { opacity: 0 });
    gsap.set(titles, { yPercent: 100 });
    gsap.set(descriptions, { y: 16, opacity: 0 });
    gsap.set(preview, { scale: 0.95, opacity: 0 });

    const entrance = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top 80%',
        once: true,
      },
    });
    entrance
      .to(heading, { yPercent: 0, duration: 0.9, ease: 'power4.out', clearProps: 'transform' }, 0)
      .to(listLine, { scaleX: 1, duration: 1, ease: 'expo.out' }, 0)
      .to(preview, { scale: 1, opacity: 1, duration: 0.8, ease: 'power3.out' }, 0.15);

    rows.forEach((row, index) => {
      const offset = 0.18 + index * 0.1;
      const indexEl = row.querySelector('[data-anim="hover-index"]');
      const title = row.querySelector('[data-anim="hover-title"]');
      const description = row.querySelector('[data-anim="service-description"]');
      if (indexEl) entrance.to(indexEl, { opacity: 1, duration: 0.45, ease: 'power2.out' }, offset);
      if (title) {
        entrance.to(
          title,
          { yPercent: 0, duration: 0.9, ease: 'power4.out', clearProps: 'transform' },
          offset
        );
      }
      if (description) {
        entrance.to(
          description,
          { y: 0, opacity: 1, duration: 0.55, ease: 'power3.out', clearProps: 'transform,opacity' },
          offset + 0.2
        );
      }
    });
  }

  if (siteScroll) {
    gsap.to(siteScroll, {
      yPercent: -60,
      duration: 8,
      repeat: -1,
      ease: 'none',
    });
  }

  if (hasHover) {
    rows.forEach((row) => bag.add(row, 'mouseenter', () => setHoveredRow(row)));
    bag.add(list, 'mouseleave', resetHoveredRows);
    bag.add(list, 'focusin', (event) => {
      const row = event.target instanceof Element ? event.target.closest('[data-anim="hover-row"]') : null;
      if (row) setHoveredRow(row);
    });
    bag.add(list, 'focusout', (event) => {
      if (!list.contains(event.relatedTarget)) resetHoveredRows();
    });
  }

  if (allServicesLink && hasHover) {
    const xTo = gsap.quickTo(allServicesLink, 'x', { duration: 0.35, ease: 'power3.out' });
    const yTo = gsap.quickTo(allServicesLink, 'y', { duration: 0.35, ease: 'power3.out' });
    bag.add(allServicesLink, 'mousemove', (event) => {
      const rect = allServicesLink.getBoundingClientRect();
      xTo(Math.max(-10, Math.min(10, (event.clientX - (rect.left + rect.width / 2)) * 0.25)));
      yTo(Math.max(-10, Math.min(10, (event.clientY - (rect.top + rect.height / 2)) * 0.25)));
    });
    bag.add(allServicesLink, 'mouseleave', () => {
      gsap.to(allServicesLink, { x: 0, y: 0, duration: 0.4, ease: 'power3.out' });
    });
  }

  startAutoplay();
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
 * - Staggered footer reveal and fitted, variable-weight wordmark
 * - Proximity hover, magnetic email arrow, and footer-only cursor follower
 */
export function initFooter(isDesktop = true, bag = createListenerBag()) {
  const gsap = window.gsap;
  const footer = document.querySelector('[data-anim="footer"]');
  if (!footer) return;

  const wordmark = footer.querySelector('[data-anim="footer-wordmark"]');
  const emailLink = footer.querySelector('[data-anim="footer-email"]');
  const wordmarkLetters = Array.from(
    footer.querySelectorAll('[data-anim="footer-wordmark-letter"]')
  );
  const cursor = footer.querySelector('[data-anim="footer-cursor"]');
  const emailArrow = footer.querySelector('[data-anim="footer-email-arrow"]');
  const backToTop = footer.querySelector('[data-anim="footer-back-to-top"]');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasHover =
    isDesktop && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  let centers = [];
  let hoverEnabled = false;

  const measureCenters = () => {
    centers = wordmarkLetters.map((letter) => {
      const bounds = letter.getBoundingClientRect();
      return {
        x: bounds.left + bounds.width / 2 + window.scrollX,
        y: bounds.top + bounds.height / 2 + window.scrollY,
      };
    });
  };

  const fitWordmark = () => {
    if (!wordmark || !wordmark.isConnected) return;
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');
    const availableWidth = wordmark.parentElement?.getBoundingClientRect().width || 0;
    if (!context || availableWidth === 0) return;

    const baseFontSize = 100;
    context.font = `900 ${baseFontSize}px "Inter"`;
    const widths = wordmarkLetters.map((letter) =>
      context.measureText(letter.textContent || '').width
    );
    const tracking = baseFontSize * 0.05 * Math.max(0, wordmarkLetters.length - 1);
    const measuredWidth = widths.reduce((total, width) => total + width, 0) - tracking;
    if (measuredWidth <= 0) return;

    const fontSize = (availableWidth / measuredWidth) * baseFontSize;
    wordmark.style.fontSize = `${fontSize}px`;
    wordmarkLetters.forEach((letter, index) => {
      const mask = letter.parentElement;
      if (!mask) return;
      mask.style.width = `${(widths[index] * fontSize) / baseFontSize}px`;
      mask.style.marginRight =
        index < wordmarkLetters.length - 1 ? `${fontSize * -0.05}px` : '0px';
    });
    measureCenters();
  };

  fitWordmark();
  if (document.fonts?.ready) {
    document.fonts.ready.then(fitWordmark);
  }
  bag.add(window, 'resize', fitWordmark);

  if (reducedMotion) {
    if (backToTop) {
      bag.add(backToTop, 'click', () => {
        const root = document.documentElement;
        const previousScrollBehavior = root.style.scrollBehavior;
        root.style.scrollBehavior = 'auto';
        root.scrollTop = 0;
        document.body.scrollTop = 0;
        root.style.scrollBehavior = previousScrollBehavior;
      });
    }
    return;
  }

  const letterStates = wordmarkLetters.map((letter) => {
    const state = { weight: 600 };
    const applyWeight = () => {
      letter.style.fontVariationSettings = `"wght" ${state.weight}`;
    };
    const setWeight = gsap.quickTo(state, 'weight', {
      duration: 0.45,
      ease: 'power3.out',
      onUpdate: applyWeight,
    });
    applyWeight();
    return { letter, state, applyWeight, setWeight };
  });
  let idleWaveTween = null;

  const updateIdleWeights = () => {
    letterStates.forEach(({ applyWeight }) => applyWeight());
  };

  const letterProxies = letterStates.map(({ state }) => state);
  const touchIntroWave = !hasHover && letterProxies.length
    ? gsap.timeline({ paused: true, onComplete: () => idleWaveTween?.play(0) })
        .fromTo(
          letterProxies,
          { weight: 200 },
          {
            weight: 900,
            duration: 0.4,
            ease: 'sine.inOut',
            stagger: 0.1,
            immediateRender: false,
            onUpdate: updateIdleWeights,
          }
        )
        .to(letterProxies, {
          weight: 600,
          duration: 0.35,
          ease: 'sine.inOut',
          stagger: 0.08,
          onUpdate: updateIdleWeights,
        })
    : null;
  if (touchIntroWave) {
    idleWaveTween = gsap.fromTo(
      letterProxies,
      { weight: 200 },
      {
        weight: 900,
        duration: 1.4,
        ease: 'sine.inOut',
        stagger: 0.15,
        yoyo: true,
        repeat: -1,
        paused: true,
        immediateRender: false,
        onUpdate: updateIdleWeights,
      }
    );
  }

  bag.add(window, 'scroll', measureCenters, { passive: true });

  const revealItems = footer.querySelectorAll('[data-anim="footer-reveal"]');
  gsap.fromTo(
    footer,
    { y: 60, borderTopLeftRadius: '72px', borderTopRightRadius: '72px' },
    {
      y: 0,
      borderTopLeftRadius: '40px',
      borderTopRightRadius: '40px',
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: { trigger: footer, start: 'top 90%', once: true },
    }
  );
  gsap.fromTo(
    revealItems,
    { y: 30, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 0.7,
      stagger: 0.08,
      ease: 'power3.out',
      scrollTrigger: { trigger: footer, start: 'top 90%', once: true },
    }
  );
  gsap.fromTo(
    footer.querySelectorAll('[data-anim="footer-divider"]'),
    { scaleX: 0 },
    {
      scaleX: 1,
      duration: 1,
      stagger: 0.15,
      ease: 'expo.out',
      transformOrigin: 'left center',
      scrollTrigger: { trigger: footer, start: 'top 90%', once: true },
    }
  );

  if (wordmark && wordmarkLetters.length) {
    gsap.fromTo(
      wordmarkLetters,
      { yPercent: 100, opacity: 0 },
      {
        yPercent: 0,
        opacity: 1,
        duration: 1.2,
        stagger: 0.07,
        ease: 'expo.out',
        onComplete: () => {
          hoverEnabled = true;
          measureCenters();
          touchIntroWave?.play(0);
        },
        scrollTrigger: { trigger: footer, start: 'top 60%', once: true },
      }
    );
  }

  if (hasHover && cursor) {
    const xTo = gsap.quickTo(cursor, 'x', { duration: 0.3, ease: 'power3.out' });
    const yTo = gsap.quickTo(cursor, 'y', { duration: 0.3, ease: 'power3.out' });

    bag.add(footer, 'pointerenter', () => {
      document.body.classList.add('site-footer-cursor-active');
    });
    bag.add(footer, 'pointermove', (event) => {
      gsap.to(cursor, { opacity: 1, duration: 0.15, overwrite: 'auto' });
      xTo(event.clientX);
      yTo(event.clientY);

      if (!hoverEnabled || !centers.length) return;
      const pointerX = event.clientX + window.scrollX;
      const pointerY = event.clientY + window.scrollY;
      const radius = Math.max(120, Math.min(380, window.innerWidth * 0.15));

      letterStates.forEach(({ setWeight }, index) => {
        const center = centers[index];
        const distance = Math.hypot(pointerX - center.x, pointerY - center.y);
        const t = Math.max(0, Math.min(1, 1 - distance / radius));
        const eased = t * t * (3 - 2 * t);
        setWeight(200 + eased * 700);
      });
    });

    bag.add(footer, 'pointerleave', () => {
      document.body.classList.remove('site-footer-cursor-active');
      gsap.to(cursor, { opacity: 0, duration: 0.2 });
      letterStates.forEach(({ state, applyWeight }) => {
        gsap.to(state, {
          weight: 600,
          duration: 0.8,
          ease: 'power3.inOut',
          overwrite: 'auto',
          onUpdate: applyWeight,
        });
      });
    });

    const wordmarkWrap = wordmark.parentElement;
    if (wordmarkWrap) {
      bag.add(wordmarkWrap, 'pointerenter', () => {
        gsap.to(cursor, { width: 28, height: 28, duration: 0.3, ease: 'power3.out' });
      });
      bag.add(wordmarkWrap, 'pointerleave', () => {
        gsap.to(cursor, { width: 10, height: 10, duration: 0.3, ease: 'power3.out' });
      });
    }
  }

  if (emailLink && emailArrow && hasHover) {
    const arrowXTo = gsap.quickTo(emailArrow, 'x', { duration: 0.35, ease: 'power3.out' });
    const arrowYTo = gsap.quickTo(emailArrow, 'y', { duration: 0.35, ease: 'power3.out' });
    bag.add(emailLink, 'pointermove', (event) => {
      const bounds = emailArrow.getBoundingClientRect();
      arrowXTo(Math.max(-25, Math.min(25, (event.clientX - (bounds.left + bounds.width / 2)) * 0.4)));
      arrowYTo(Math.max(-25, Math.min(25, (event.clientY - (bounds.top + bounds.height / 2)) * 0.4)));
    });
    bag.add(emailLink, 'pointerleave', () => {
      gsap.to(emailArrow, { x: 0, y: 0, duration: 0.4, ease: 'power3.out' });
    });
  }

  if (backToTop) {
    bag.add(backToTop, 'click', () => {
      if (lenisInstance) {
        lenisInstance.scrollTo(0, {
          duration: 1.4,
          easing: gsap.parseEase('power4.inOut'),
        });
      } else if (window.ScrollToPlugin) {
        gsap.to(window, {
          duration: 1.4,
          scrollTo: { y: 0 },
          ease: 'power4.inOut',
          overwrite: 'auto',
        });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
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

    const navbar = document.querySelector('[data-anim="navbar"]');
    if (navbar?.getAttribute('data-nav-home') === 'true') {
      initNav(false, bag);
    }
    initFAQ(true, bag);
    initFooter(false, bag);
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
