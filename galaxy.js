/* ==========================================================================
   DISCO-STYLE BACKGROUND PARTICLES ENGINE (HEADER & HERO SCOPED)
   Vanilla JS Canvas 2D implementation with pre-rendered glow sprites,
   dynamic hue drift, constant steady-state population, soft bottom fade,
   and automatic IntersectionObserver scroll-fade / RAF pause.
   ========================================================================== */

export const GALAXY_DEFAULTS = {
  desktopCount: 44,            // Calibrated density for header + hero section
  mobileCount: 22,             // Calibrated for mobile (<768px)
  minSize: 2.5,                // 2-8px bubble radius
  maxSize: 7.5,
  minAlpha: 0.38,              // 0.35 - 0.65 visibility range
  maxAlpha: 0.62,
  minLifetime: 8,              // seconds
  maxLifetime: 16,
  floatSpeedMin: 12,           // upward float (px/s)
  floatSpeedMax: 26,
  swayAmp: 16,                 // gentle sinusoidal horizontal drift
  hueDriftSpeedMin: 8,         // degrees per second
  hueDriftSpeedMax: 18,
  repelRadius: 130,            // gentle mouse repulsion distance
  repelStrength: 35
};

const HUE_STEPS = 24;          // 24 pre-rendered glow sprites around the 360° color wheel
const SPRITE_SIZE = 128;       // offscreen sprite canvas size (128x128)
const SPRITE_RADIUS = SPRITE_SIZE / 2;

/**
 * Pre-renders soft radial-gradient glow sprites for 24 hue steps around the disco wheel.
 * Avoids shadowBlur and heavy canvas filters for pure 60fps / 120fps drawImage performance.
 */
function createGlowSprites() {
  const sprites = [];
  for (let i = 0; i < HUE_STEPS; i++) {
    const hue = Math.round((i / HUE_STEPS) * 360);
    const canvas = document.createElement('canvas');
    canvas.width = SPRITE_SIZE;
    canvas.height = SPRITE_SIZE;
    const ctx = canvas.getContext('2d');
    if (!ctx) continue;

    const grad = ctx.createRadialGradient(
      SPRITE_RADIUS, SPRITE_RADIUS, 0,
      SPRITE_RADIUS, SPRITE_RADIUS, SPRITE_RADIUS
    );

    // Rich disco gradient: vibrant bubble core + soft radial glowing aura
    grad.addColorStop(0.0,  `hsla(${hue}, 95%, 58%, 1.0)`);
    grad.addColorStop(0.24, `hsla(${hue}, 95%, 58%, 0.82)`);
    grad.addColorStop(0.52, `hsla(${hue}, 90%, 55%, 0.36)`);
    grad.addColorStop(0.80, `hsla(${hue}, 90%, 55%, 0.10)`);
    grad.addColorStop(1.0,  `hsla(${hue}, 90%, 55%, 0.0)`);

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(SPRITE_RADIUS, SPRITE_RADIUS, SPRITE_RADIUS, 0, Math.PI * 2);
    ctx.fill();

    sprites.push(canvas);
  }
  return sprites;
}

/**
 * Creates and starts the Header + Hero scoped Disco-style particles effect.
 * @param {HTMLCanvasElement|HTMLElement|string} target - Canvas element or selector
 * @param {Object} options - Override options
 * @returns {Object} { update(options), pause(), resume(), destroy() }
 */
export function createGalaxy(target, options = {}) {
  let canvas = typeof target === 'string' ? document.querySelector(target) : target;

  if (!canvas) {
    return { update() {}, pause() {}, resume() {}, destroy() {} };
  }

  // If container was passed instead of canvas, find or create canvas
  if (canvas.tagName !== 'CANVAS') {
    let existing = canvas.querySelector('canvas');
    if (!existing) {
      existing = document.createElement('canvas');
      existing.className = 'galaxy-canvas';
      existing.setAttribute('aria-hidden', 'true');
      canvas.appendChild(existing);
    }
    canvas = existing;
  }

  const ctx = canvas.getContext('2d', { alpha: true });
  if (!ctx) {
    return { update() {}, pause() {}, resume() {}, destroy() {} };
  }

  const settings = { ...GALAXY_DEFAULTS, ...options };
  const sprites = createGlowSprites();
  const heroElement = document.getElementById('hero') || document.querySelector('.hero-section');

  let width = 0;
  let height = 0;
  let dpr = 1;
  let particles = [];
  let rafId = null;
  let isPaused = false;
  let isDestroyed = false;
  let isHeroVisible = true;
  let rafStopTimeout = null;
  let lastTime = performance.now();
  const startTime = performance.now();

  const isReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

  const pointer = {
    x: -9999,
    y: -9999,
    active: false
  };

  function getTargetCount() {
    const isMobile = window.innerWidth < 768;
    return isMobile ? settings.mobileCount : settings.desktopCount;
  }

  function spawnParticle(w, h, isInitial = false) {
    const lifetime = settings.minLifetime + Math.random() * (settings.maxLifetime - settings.minLifetime);
    // Steady state from t=0: randomize initial age across lifetime so particles don't burst together
    const age = isInitial ? Math.random() * lifetime : 0;
    const y = isInitial ? Math.random() * h : h + 15 + Math.random() * 25;

    return {
      x: Math.random() * w,
      y,
      size: settings.minSize + Math.random() * (settings.maxSize - settings.minSize),
      baseAlpha: settings.minAlpha + Math.random() * (settings.maxAlpha - settings.minAlpha),
      vx: (Math.random() - 0.5) * 8, // gentle horizontal drift (-4 to +4 px/s)
      vy: -(settings.floatSpeedMin + Math.random() * (settings.floatSpeedMax - settings.floatSpeedMin)),
      swayAmp: settings.swayAmp * (0.7 + Math.random() * 0.6),
      swaySpeed: 0.45 + Math.random() * 0.55,
      swayPhase: Math.random() * Math.PI * 2,
      lifetime,
      age,
      hue: Math.random() * 360,
      hueSpeed: settings.hueDriftSpeedMin + Math.random() * (settings.hueDriftSpeedMax - settings.hueDriftSpeedMin),
      twinkleSpeed: 1.2 + Math.random() * 1.6,
      twinklePhase: Math.random() * Math.PI * 2
    };
  }

  function initParticles() {
    const count = getTargetCount();
    particles = [];
    for (let i = 0; i < count; i++) {
      particles.push(spawnParticle(width, height, true));
    }
  }

  function resize() {
    width = window.innerWidth;

    // Anchor canvas height exactly to the bottom of the hero section
    let heroBottom = window.innerHeight;
    if (heroElement) {
      heroBottom = Math.max(window.innerHeight, Math.round(heroElement.offsetTop + heroElement.offsetHeight));
    }
    height = heroBottom;

    dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    // Maintain target particle count on resize
    const targetCount = getTargetCount();
    if (particles.length === 0) {
      initParticles();
    } else if (particles.length < targetCount) {
      while (particles.length < targetCount) {
        particles.push(spawnParticle(width, height, true));
      }
    } else if (particles.length > targetCount) {
      particles.length = targetCount;
    }
  }

  function onPointerMove(e) {
    pointer.x = e.pageX ?? (e.clientX + window.scrollX);
    pointer.y = e.pageY ?? (e.clientY + window.scrollY);
    pointer.active = pointer.y <= height + 40;
  }

  function onPointerLeave() {
    pointer.active = false;
  }

  let resizeTimer = null;
  function onWindowResize() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (isDestroyed) return;
      resize();
      if (isReducedMotion) renderFrame();
    }, 120);
  }

  function onVisibilityChange() {
    if (document.hidden) {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    } else {
      lastTime = performance.now();
      if (!rafId && !isPaused && isHeroVisible && !isReducedMotion && !isDestroyed) {
        rafId = requestAnimationFrame(loop);
      }
    }
  }

  function renderFrame() {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.scale(dpr, dpr);

    const now = performance.now();
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;

    // Smooth master fade in over 1.5 seconds on mount
    const elapsedSec = (now - startTime) / 1000;
    const masterFade = Math.min(1, elapsedSec / 1.5);

    const len = particles.length;
    for (let i = 0; i < len; i++) {
      const p = particles[i];

      if (!isReducedMotion) {
        p.age += dt;

        // Recycle particle once expired or drifted off top
        if (p.age >= p.lifetime || p.y < -40 || p.x < -40 || p.x > width + 40) {
          p.age = 0;
          p.lifetime = settings.minLifetime + Math.random() * (settings.maxLifetime - settings.minLifetime);
          p.x = Math.random() * width;
          p.y = height + 10 + Math.random() * 25;
          p.size = settings.minSize + Math.random() * (settings.maxSize - settings.minSize);
          p.baseAlpha = settings.minAlpha + Math.random() * (settings.maxAlpha - settings.minAlpha);
          p.vx = (Math.random() - 0.5) * 8;
          p.vy = -(settings.floatSpeedMin + Math.random() * (settings.floatSpeedMax - settings.floatSpeedMin));
          p.hue = Math.random() * 360;
        }

        // Motion update: upward drift + gentle sine wave horizontal sway
        p.x += p.vx * dt + Math.cos(p.age * p.swaySpeed + p.swayPhase) * (p.swayAmp * dt * 0.45);
        p.y += p.vy * dt;

        // Gentle cursor push
        if (pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const distSq = dx * dx + dy * dy;
          const repelDist = settings.repelRadius;
          if (distSq < repelDist * repelDist && distSq > 4) {
            const dist = Math.sqrt(distSq);
            const force = (1 - dist / repelDist) * settings.repelStrength * dt;
            p.x += (dx / dist) * force * 15;
            p.y += (dy / dist) * force * 15;
          }
        }

        // Slow disco hue drift
        p.hue = (p.hue + p.hueSpeed * dt) % 360;
      }

      // Smooth fade envelope: sin(progress * PI) guarantees 0 alpha at birth and death (never pops)
      const progress = Math.min(1, p.age / p.lifetime);
      const fadeEnvelope = Math.sin(progress * Math.PI);
      const twinkle = 0.88 + 0.12 * Math.sin(p.age * p.twinkleSpeed + p.twinklePhase);
      const finalAlpha = p.baseAlpha * fadeEnvelope * twinkle * masterFade;

      if (finalAlpha <= 0.005) continue;

      // Select pre-rendered sprite
      const spriteIdx = Math.floor((p.hue / 360) * HUE_STEPS) % HUE_STEPS;
      const sprite = sprites[spriteIdx];
      if (!sprite) continue;

      // Draw particle with soft halo: diameter scales with bubble size
      const drawDiameter = p.size * 4.6;
      ctx.globalAlpha = Math.max(0, Math.min(1, finalAlpha));
      ctx.drawImage(
        sprite,
        p.x - drawDiameter / 2,
        p.y - drawDiameter / 2,
        drawDiameter,
        drawDiameter
      );
    }
  }

  function loop() {
    if (isPaused || isDestroyed || !isHeroVisible) return;
    renderFrame();
    rafId = requestAnimationFrame(loop);
  }

  // Initial sizing and particle generation
  resize();

  // IntersectionObserver watching the hero section for scroll fade & RAF pause
  let heroObserver = null;
  if (heroElement && typeof IntersectionObserver !== 'undefined') {
    heroObserver = new IntersectionObserver((entries) => {
      const entry = entries[0];
      isHeroVisible = entry.isIntersecting;
      if (isHeroVisible) {
        clearTimeout(rafStopTimeout);
        canvas.classList.remove('is-hidden');
        lastTime = performance.now();
        if (!rafId && !isPaused && !isReducedMotion && !isDestroyed) {
          rafId = requestAnimationFrame(loop);
        }
      } else {
        canvas.classList.add('is-hidden');
        // Allow the 400ms CSS fade-out transition to complete before cancelling RAF
        clearTimeout(rafStopTimeout);
        rafStopTimeout = setTimeout(() => {
          if (!isHeroVisible && rafId) {
            cancelAnimationFrame(rafId);
            rafId = null;
          }
        }, 450);
      }
    }, {
      rootMargin: '80px 0px 80px 0px',
      threshold: 0
    });
    heroObserver.observe(heroElement);
  }

  // ResizeObserver on hero section to auto-adjust if fonts/images/tabs change height
  let heroResizeObserver = null;
  if (heroElement && typeof ResizeObserver !== 'undefined') {
    heroResizeObserver = new ResizeObserver(() => {
      onWindowResize();
    });
    heroResizeObserver.observe(heroElement);
  }

  // Event Listeners
  window.addEventListener('resize', onWindowResize, { passive: true });
  window.addEventListener('pointermove', onPointerMove, { passive: true });
  window.addEventListener('pointerleave', onPointerLeave, { passive: true });
  window.addEventListener('load', onWindowResize, { passive: true });
  document.addEventListener('visibilitychange', onVisibilityChange);

  if (document.fonts?.ready) {
    document.fonts.ready.then(onWindowResize);
  }

  // If user requests reduced motion, draw once and do not start animation loop
  if (isReducedMotion) {
    renderFrame();
  } else {
    rafId = requestAnimationFrame(loop);
  }

  return {
    update(newOptions) {
      if (isDestroyed || !newOptions) return;
      Object.assign(settings, newOptions);
      resize();
    },
    pause() {
      if (isDestroyed || isPaused) return;
      isPaused = true;
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    },
    resume() {
      if (isDestroyed || !isPaused) return;
      isPaused = false;
      lastTime = performance.now();
      if (!rafId && isHeroVisible && !isReducedMotion) {
        rafId = requestAnimationFrame(loop);
      }
    },
    destroy() {
      if (isDestroyed) return;
      isDestroyed = true;
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      clearTimeout(resizeTimer);
      clearTimeout(rafStopTimeout);
      heroObserver?.disconnect();
      heroResizeObserver?.disconnect();
      window.removeEventListener('resize', onWindowResize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('load', onWindowResize);
      document.removeEventListener('visibilitychange', onVisibilityChange);

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles = [];
      sprites.length = 0;
    }
  };
}
