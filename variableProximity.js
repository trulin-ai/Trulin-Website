/**
 * VariableProximity.js
 * High-performance vanilla JS port of React Bits VariableProximity with smooth proximity interpolation & playful giggle micro-animation.
 * Dynamically interpolates font-variation-settings ('wght', 'opsz') based on cursor proximity.
 * Whenever cursor nears or hovers individual letters, they smoothly expand with an organic giggle animation.
 * When the cursor moves away, letters seamlessly ease back to normal.
 */

const GAUSSIAN_EDGE = Math.exp(-2);

function parseSettings(settings) {
  const map = new Map();
  if (!settings) return map;
  settings
    .split(',')
    .map(p => p.trim())
    .filter(Boolean)
    .forEach(part => {
      const tokens = part.split(/\s+/);
      if (tokens.length >= 2) {
        const axis = tokens[0].replace(/['"]/g, '');
        const val = parseFloat(tokens[1]);
        if (!isNaN(val)) map.set(axis, val);
      }
    });
  return map;
}

function strengthAt(distance, radius, falloff) {
  if (distance >= radius) return 0;
  const norm = 1 - distance / radius;
  switch (falloff) {
    case 'exponential':
      return norm * norm;
    case 'gaussian':
      return (Math.exp(-2 * Math.pow(distance / radius, 2)) - GAUSSIAN_EDGE) / (1 - GAUSSIAN_EDGE);
    case 'linear':
    default:
      return norm;
  }
}

export function initVariableProximity(options = {}) {
  const {
    selector = '.hero-title',
    containerSelector = null,
    label = null,
    fromFontVariationSettings = "'wght' 400, 'opsz' 9",
    toFontVariationSettings = "'wght' 1000, 'opsz' 40",
    radius = 100,
    falloff = 'linear',
    smoothing = 0.2,
    scale = 1,
    lift = 0,
    giggle = true,
    giggleIntensity = 1.0
  } = options;

  const targetEl = document.querySelector(selector);
  if (!targetEl) return null;

  const containerEl = containerSelector
    ? document.querySelector(containerSelector)
    : targetEl;

  // Reduced motion preference
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Parse font variation axes
  const fromMap = parseSettings(fromFontVariationSettings);
  const toMap = parseSettings(toFontVariationSettings);
  const axes = Array.from(fromMap.entries()).map(([axis, fromVal]) => ({
    axis,
    fromVal,
    toVal: toMap.has(axis) ? toMap.get(axis) : fromVal
  }));

  // Determine lines: use label if provided, otherwise parse innerHTML
  let rawLines = [];
  let accessibleText = '';

  if (label) {
    rawLines = label.split(/\r?\n/);
    accessibleText = label.replace(/\r?\n/g, ' ').trim();
  } else {
    const rawHtml = targetEl.innerHTML.replace(/<span class="sr-only">[\s\S]*?<\/span>/i, '');
    rawLines = rawHtml.split(/<br\s*\/?>/i);
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = rawHtml;
    accessibleText = tempDiv.textContent.trim().replace(/\s+/g, ' ');
  }

  // Clear and reconstruct DOM with semantic spans
  targetEl.innerHTML = '';
  targetEl.classList.add('variable-proximity-active');
  targetEl.setAttribute('aria-label', accessibleText);

  // Accessible screen reader hidden element (hidden from CSS text-clip layout)
  const srSpan = document.createElement('span');
  srSpan.className = 'sr-only';
  srSpan.textContent = accessibleText;
  srSpan.style.display = 'none';
  targetEl.appendChild(srSpan);

  // Visual container
  const wrapper = document.createElement('span');
  wrapper.setAttribute('aria-hidden', 'true');
  wrapper.className = 'vp-container';

  const letters = [];
  const anchors = []; // Stable relative offsets { relX, relY }
  const targets = [];
  const levels = [];
  let directHoverIdx = -1;

  rawLines.forEach((lineHtml) => {
    const lineSpan = document.createElement('span');
    lineSpan.className = 'vp-line';

    const tempLine = document.createElement('div');
    tempLine.innerHTML = lineHtml;
    const lineText = tempLine.textContent || '';
    const words = lineText.trim().split(/\s+/).filter(Boolean);

    words.forEach((word, wordIdx) => {
      const wordSpan = document.createElement('span');
      wordSpan.className = 'vp-word';

      Array.from(word).forEach(char => {
        const letterIdx = letters.length;
        const letterSpan = document.createElement('span');
        letterSpan.className = 'vp-letter';
        letterSpan.textContent = char;
        letterSpan.dataset.char = char;
        letterSpan.style.setProperty('--char-index', letterIdx);
        letterSpan.style.fontVariationSettings = fromFontVariationSettings;

        // Individual letter hover listeners
        letterSpan.addEventListener('mouseenter', () => {
          directHoverIdx = letterIdx;
          schedule();
        });
        letterSpan.addEventListener('mouseleave', () => {
          if (directHoverIdx === letterIdx) {
            directHoverIdx = -1;
          }
          schedule();
        });

        wordSpan.appendChild(letterSpan);
        letters.push(letterSpan);
        anchors.push({ relX: 0, relY: 0 });
        targets.push(0);
        levels.push(0);
      });

      lineSpan.appendChild(wordSpan);

      if (wordIdx < words.length - 1) {
        const space = document.createElement('span');
        space.className = 'vp-space';
        space.innerHTML = '&nbsp;';
        lineSpan.appendChild(space);
      }
    });

    wrapper.appendChild(lineSpan);
  });

  targetEl.appendChild(wrapper);

  // Measure stable letter centers relative to targetEl (unaffected by transforms)
  let metricsDirty = true;
  function measureAnchors() {
    // Temporarily clear any active transforms to measure true base layout
    letters.forEach(letter => {
      letter.style.transform = '';
    });

    const targetRect = targetEl.getBoundingClientRect();
    letters.forEach((letter, i) => {
      const rect = letter.getBoundingClientRect();
      anchors[i] = {
        relX: rect.left + rect.width / 2 - targetRect.left,
        relY: rect.top + rect.height / 2 - targetRect.top
      };
    });
    metricsDirty = false;
  }

  const pointer = {
    x: -9999,
    y: -9999,
    active: false
  };

  let animFrame = null;
  let lastTime = 0;
  let nearAny = false;

  function formatSettings(lvl) {
    return axes
      .map(({ axis, fromVal, toVal }) => {
        const val = fromVal + (toVal - fromVal) * lvl;
        return `'${axis}' ${val.toFixed(1)}`;
      })
      .join(', ');
  }

  function tick(now) {
    animFrame = null;
    const delta = lastTime ? Math.min(now - lastTime, 64) : 16;
    lastTime = now;

    if (metricsDirty) {
      measureAnchors();
    }

    nearAny = false;
    const targetRect = targetEl.getBoundingClientRect();

    if (pointer.active && containerEl) {
      const containerRect = containerEl.getBoundingClientRect();
      const margin = radius + 60;
      const insideBuffer =
        pointer.x >= containerRect.left - margin &&
        pointer.x <= containerRect.right + margin &&
        pointer.y >= containerRect.top - margin &&
        pointer.y <= containerRect.bottom + margin;

      if (!insideBuffer) {
        targets.fill(0);
        directHoverIdx = -1;
      } else {
        letters.forEach((_, i) => {
          if (directHoverIdx === i) {
            targets[i] = 1.0;
            nearAny = true;
            return;
          }
          const anchor = anchors[i];
          const cx = targetRect.left + anchor.relX;
          const cy = targetRect.top + anchor.relY;
          const dist = Math.hypot(pointer.x - cx, pointer.y - cy);
          const strength = strengthAt(dist, radius, falloff);
          targets[i] = strength;
          if (strength > 0) nearAny = true;
        });
      }
    } else {
      targets.fill(0);
      directHoverIdx = -1;
    }

    const ease = smoothing > 0 ? 1 - Math.exp(-delta / (smoothing * 400)) : 1;
    const timeSec = now / 1000;
    let settling = false;

    letters.forEach((letter, i) => {
      const target = targets[i];
      const current = levels[i];
      let next = current + (target - current) * ease;

      if (Math.abs(target - next) < 0.001) {
        next = target;
      } else {
        settling = true;
      }
      levels[i] = next;

      if (next <= 0.002) {
        // Returned to normal rest state
        letter.style.fontVariationSettings = fromFontVariationSettings;
        letter.style.fontWeight = '';
        letter.style.transform = '';
        letter.style.filter = '';
      } else {
        // Variable font interpolation
        letter.style.fontVariationSettings = formatSettings(next);

        // Fallback font-weight for browsers that don't support font-variation-settings
        const fromWght = fromMap.get('wght') || 400;
        const toWght = toMap.get('wght') || 1000;
        letter.style.fontWeight = Math.round(fromWght + (toWght - fromWght) * next);

        if (!reducedMotion) {
          const isDirect = directHoverIdx === i;
          const directBoost = isDirect ? 1.35 : 1.0;

          if (giggle) {
            // Smooth playful giggle micro-animation: sinusoidal rotation, vertical bounce, and scale pulse
            const freq = 18;
            const phase = i * 0.85;
            const rot = Math.sin(timeSec * freq + phase) * (3.6 * giggleIntensity * next * directBoost);
            const bounceY = -lift * next + Math.sin(timeSec * (freq * 1.15) + phase) * (3.2 * giggleIntensity * next * directBoost) - (2.5 * next * directBoost);
            const scaleVal = 1 + (scale - 1) * next + Math.sin(timeSec * (freq * 0.9) + phase) * (0.025 * giggleIntensity * next * directBoost);

            letter.style.transform = `translate3d(0, ${bounceY.toFixed(2)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${scaleVal.toFixed(3)})`;
            letter.style.filter = isDirect ? 'brightness(1.15) drop-shadow(0 2px 8px rgba(255, 153, 0, 0.45))' : '';
            settling = true;
          } else {
            const liftVal = -lift * next;
            const scaleVal = 1 + (scale - 1) * next;
            letter.style.transform = `translate3d(0, ${liftVal.toFixed(2)}px, 0) scale(${scaleVal.toFixed(3)})`;
          }
        }
      }
    });

    if (settling || (nearAny && pointer.active)) {
      animFrame = requestAnimationFrame(tick);
    } else {
      lastTime = 0;
    }
  }

  function schedule() {
    if (!animFrame) {
      animFrame = requestAnimationFrame(tick);
    }
  }

  function onPointerMove(x, y) {
    pointer.x = x;
    pointer.y = y;
    pointer.active = true;
    schedule();
  }

  function onPointerLeave() {
    pointer.active = false;
    directHoverIdx = -1;
    schedule();
  }

  const handleMouseMove = e => onPointerMove(e.clientX, e.clientY);
  const handleTouchMove = e => {
    if (e.touches && e.touches[0]) {
      onPointerMove(e.touches[0].clientX, e.touches[0].clientY);
    }
  };

  window.addEventListener('mousemove', handleMouseMove, { passive: true });
  window.addEventListener('touchmove', handleTouchMove, { passive: true });
  window.addEventListener('touchend', onPointerLeave, { passive: true });
  window.addEventListener('touchcancel', onPointerLeave, { passive: true });
  window.addEventListener('mouseleave', onPointerLeave);
  window.addEventListener('resize', () => {
    metricsDirty = true;
    schedule();
  });
  window.addEventListener('scroll', () => {
    metricsDirty = true;
    schedule();
  }, { passive: true, capture: true });

  // Initial measure after DOM paint & font load
  setTimeout(measureAnchors, 50);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      measureAnchors();
      schedule();
    });
  }

  measureAnchors();
  schedule();

  return {
    destroy: () => {
      if (animFrame) cancelAnimationFrame(animFrame);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', onPointerLeave);
      window.removeEventListener('touchcancel', onPointerLeave);
      window.removeEventListener('mouseleave', onPointerLeave);
      if (targetEl && targetEl.dataset.vpOriginalHtml) {
        targetEl.innerHTML = targetEl.dataset.vpOriginalHtml;
        targetEl.classList.remove('variable-proximity-active');
      }
    }
  };
}
