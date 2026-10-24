/* ==========================================================================
   TRULIN ENTRANCE & SCROLL ANIMATIONS ENGINE
   Vanilla GSAP + ScrollTrigger port of React Bits AnimatedContent
   Smooth cascade hero mount + subtle scroll-triggered section entrances
   ========================================================================== */

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Consolidated Tunables Configuration
export const ANIMATION_CONFIG = {
  // Global Defaults
  distance: 40,
  mobileDistance: 20,
  direction: 'vertical',
  duration: 0.9,
  ease: 'power3.out',
  blur: 6,
  mobileBlur: 3,
  stagger: 0.08,
  delay: 0,
  threshold: 0.12,
  trigger: 'scroll',
  once: true,

  // Hero Mount Sequence Tunables
  hero: {
    badge: { distance: 30, blur: 6, duration: 0.8 },
    title: { distance: 50, blur: 8, duration: 1.0 },
    subtitle: { distance: 40, blur: 6, duration: 0.85 },
    buttons: { distance: 30, blur: 4, duration: 0.8, stagger: 0.1 },
    panel: { distance: 60, blur: 6, duration: 1.0 },
    cascadeStep: 0.12 // Stagger offset between consecutive hero elements
  },

  // Scroll Entrance Tunables
  sectionHeader: {
    distance: 30,
    blur: 4,
    duration: 0.8,
    threshold: 0.12
  },
  cardGrid: {
    distance: 30,
    blur: 4,
    duration: 0.85,
    stagger: 0.08,
    threshold: 0.10
  }
};

/**
 * React Bits AnimatedContent vanilla port using GSAP + ScrollTrigger
 * @param {string|Element|NodeList|Array} target - Target element(s) or selector
 * @param {Object} options - Configuration overrides
 */
export function animateIn(target, options = {}) {
  // Respect prefers-reduced-motion: leave everything visible with no animations
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return null;
  }

  const isMobile = window.innerWidth < 768;
  const cfg = ANIMATION_CONFIG;

  const distance = options.distance !== undefined
    ? (isMobile ? Math.min(options.distance, cfg.mobileDistance) : options.distance)
    : (isMobile ? cfg.mobileDistance : cfg.distance);

  const blur = options.blur !== undefined
    ? (isMobile ? Math.min(options.blur, cfg.mobileBlur) : options.blur)
    : (isMobile ? cfg.mobileBlur : cfg.blur);

  const direction = options.direction || cfg.direction;
  const duration = options.duration !== undefined ? options.duration : cfg.duration;
  const ease = options.ease || cfg.ease;
  const stagger = options.stagger !== undefined ? options.stagger : 0;
  const delay = options.delay !== undefined ? options.delay : cfg.delay;
  const threshold = options.threshold !== undefined ? options.threshold : cfg.threshold;
  const trigger = options.trigger || cfg.trigger;
  const once = options.once !== undefined ? options.once : cfg.once;

  // Resolve target elements
  let containers = [];
  if (typeof target === 'string') {
    containers = Array.from(document.querySelectorAll(target));
  } else if (target instanceof Element) {
    containers = [target];
  } else if (target && (target instanceof NodeList || Array.isArray(target))) {
    containers = Array.from(target);
  }

  if (containers.length === 0) return null;

  const fromProps = {
    opacity: 0,
    filter: `blur(${blur}px)`
  };
  if (direction === 'horizontal') {
    fromProps.x = distance;
    fromProps.y = 0;
  } else {
    fromProps.x = 0;
    fromProps.y = distance;
  }

  const timelines = [];

  containers.forEach(container => {
    // If stagger > 0, animate the direct children of the target one after another
    const animTargets = stagger > 0 ? Array.from(container.children) : [container];
    if (animTargets.length === 0) return;

    // Set initial hidden state from JS only (content remains visible if JS disabled)
    gsap.set(animTargets, fromProps);

    const tl = gsap.timeline({
      paused: true,
      delay,
      onComplete: () => {
        // Clear transform, filter and will-change to prevent stacking-context and sticky header issues
        gsap.set(animTargets, { clearProps: 'transform,filter,willChange' });
      }
    });

    tl.to(animTargets, {
      x: 0,
      y: 0,
      opacity: 1,
      filter: 'blur(0px)',
      duration,
      ease,
      stagger: stagger > 0 ? { each: stagger, from: 'start' } : 0
    });

    if (trigger === 'mount') {
      tl.play();
    } else {
      ScrollTrigger.create({
        trigger: container,
        start: `top ${(1 - threshold) * 100}%`,
        once,
        onEnter: () => tl.play()
      });
    }

    timelines.push(tl);
  });

  return timelines.length === 1 ? timelines[0] : timelines;
}

/**
 * Hero Entrance Sequence (trigger 'mount')
 * Staggered cascade: Badge -> Title -> Subtitle -> CTA Buttons -> Interceptor Panel
 * Completes smoothly in ~1.9s.
 */
export function initHeroSequence() {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return null;
  }

  const isMobile = window.innerWidth < 768;
  const cfg = ANIMATION_CONFIG.hero;

  const badgeEl = document.querySelector('.hero-badge') || document.querySelector('.hero-content > div:first-child');
  const titleEl = document.querySelector('.hero-title');
  const subtitleEl = document.querySelector('.hero-subtitle');
  const ctaButtons = document.querySelectorAll('.hero-cta-group > a');
  const panelEl = document.getElementById('heroWidget');

  const allHeroTargets = [badgeEl, titleEl, subtitleEl, ...ctaButtons, panelEl].filter(Boolean);
  if (allHeroTargets.length === 0) return null;

  const getDist = (d) => isMobile ? Math.min(d, 20) : d;
  const getBlur = (b) => isMobile ? Math.min(b, 3) : b;

  // Set initial hidden state via JS
  if (badgeEl) gsap.set(badgeEl, { y: getDist(cfg.badge.distance), opacity: 0, filter: `blur(${getBlur(cfg.badge.blur)}px)` });
  if (titleEl) gsap.set(titleEl, { y: getDist(cfg.title.distance), opacity: 0, filter: `blur(${getBlur(cfg.title.blur)}px)` });
  if (subtitleEl) gsap.set(subtitleEl, { y: getDist(cfg.subtitle.distance), opacity: 0, filter: `blur(${getBlur(cfg.subtitle.blur)}px)` });
  if (ctaButtons.length) gsap.set(ctaButtons, { y: getDist(cfg.buttons.distance), opacity: 0, filter: `blur(${getBlur(cfg.buttons.blur)}px)` });
  if (panelEl) gsap.set(panelEl, { y: getDist(cfg.panel.distance), opacity: 0, filter: `blur(${getBlur(cfg.panel.blur)}px)` });

  const heroTl = gsap.timeline({
    delay: 0.1,
    onComplete: () => {
      gsap.set(allHeroTargets, { clearProps: 'transform,filter,willChange' });
    }
  });

  const step = cfg.cascadeStep; // 0.12s stagger between starts

  if (badgeEl) {
    heroTl.to(badgeEl, {
      y: 0,
      opacity: 1,
      filter: 'blur(0px)',
      duration: cfg.badge.duration,
      ease: 'power3.out'
    }, 0);
  }

  if (titleEl) {
    heroTl.to(titleEl, {
      y: 0,
      opacity: 1,
      filter: 'blur(0px)',
      duration: cfg.title.duration,
      ease: 'power3.out'
    }, step);
  }

  if (subtitleEl) {
    heroTl.to(subtitleEl, {
      y: 0,
      opacity: 1,
      filter: 'blur(0px)',
      duration: cfg.subtitle.duration,
      ease: 'power3.out'
    }, step * 2);
  }

  if (ctaButtons.length) {
    heroTl.to(ctaButtons, {
      y: 0,
      opacity: 1,
      filter: 'blur(0px)',
      duration: cfg.buttons.duration,
      ease: 'power3.out',
      stagger: { each: cfg.buttons.stagger, from: 'start' }
    }, step * 3);
  }

  if (panelEl) {
    heroTl.to(panelEl, {
      y: 0,
      opacity: 1,
      filter: 'blur(0px)',
      duration: cfg.panel.duration,
      ease: 'power3.out'
    }, step * 4 + 0.1);
  }

  return heroTl;
}

/**
 * Scroll Entrance Animations Discovery
 * Automatically attaches scroll-triggered entrances to [data-animate] and [data-animate-stagger] elements
 */
export function initScrollAnimations() {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }

  // 1. Elements with data-animate="fade-up"
  const fadeUpElements = document.querySelectorAll('[data-animate="fade-up"]');
  fadeUpElements.forEach(el => {
    animateIn(el, {
      distance: ANIMATION_CONFIG.sectionHeader.distance,
      blur: ANIMATION_CONFIG.sectionHeader.blur,
      duration: ANIMATION_CONFIG.sectionHeader.duration,
      trigger: 'scroll',
      threshold: ANIMATION_CONFIG.sectionHeader.threshold
    });
  });

  // 2. Containers with data-animate-stagger
  const staggerContainers = document.querySelectorAll('[data-animate-stagger]');
  staggerContainers.forEach(container => {
    const staggerVal = parseFloat(container.getAttribute('data-animate-stagger')) || ANIMATION_CONFIG.cardGrid.stagger;
    animateIn(container, {
      distance: ANIMATION_CONFIG.cardGrid.distance,
      blur: ANIMATION_CONFIG.cardGrid.blur,
      duration: ANIMATION_CONFIG.cardGrid.duration,
      stagger: staggerVal,
      trigger: 'scroll',
      threshold: ANIMATION_CONFIG.cardGrid.threshold
    });
  });

  // Refresh ScrollTrigger calculations after web fonts are fully loaded and on window load
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      ScrollTrigger.refresh();
    });
  }
  window.addEventListener('load', () => {
    ScrollTrigger.refresh();
  });
}

/**
 * Master initializer for all animations
 */
export function initAnimations() {
  document.documentElement.classList.add('js-anim-ready');
  initHeroSequence();
  initScrollAnimations();
}
