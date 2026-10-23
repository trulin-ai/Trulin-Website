/* ==========================================================================
   REACT BITS GALAXY COMPONENT (Vanilla WebGL2 Port)
   Interactive 3D starfield with mouse repulsion, rotational drift, and fixed
   brand orange (#FF9900) tint for a white background.
   ========================================================================== */

export const GALAXY_DEFAULTS = {
  starColors: ['#FF9900', '#FFAA33', '#FF7700'], // palette of luminous brand orange hues
  lightMode: true,              // colored light for a white page
  transparent: true,            // page background shows through
  opacity: 0.65,                // clearly visible & luminous, not washed out
  density: 0.85,                // full, rich star field
  layers: 4,                    // 4 layers for genuine 3D parallax depth
  starSize: 1.0,                // natural, well-defined star size
  glowIntensity: 0.35,          // warm, gentle star aura
  flareIntensity: 0.35,         // subtle cross-diffraction flare on brighter stars
  twinkleIntensity: 0.22,       // smooth, organic glimmer
  starSpeed: 0.40,              // calm, noticeable forward flight
  speed: 0.85,                  // natural animation speed
  rotationSpeed: 0.025,         // graceful axial tilt
  direction: 'forward',
  mouseInteraction: true,
  mouseRepulsion: true,         // stars smoothly part away from cursor
  repulsionStrength: 1.6,       // clear, tangible mouse push
  autoCenterRepulsion: 0,
  clickWarp: true,              // subtle surge on click
  intro: false,                 // no jarring zoom-in on page load
  focal: [0.5, 0.5],
  dpr: 1.0                      // crisp 1x resolution
};

const MAX_LAYERS = 8;
const MAX_COLORS = 4;
const INTRO_SECONDS = 2.2;

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

const VERTEX = `#version 300 es
in vec2 aPosition;
void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`;

const FRAGMENT = `#version 300 es
precision highp float;
precision highp int;
uniform float uTime;
uniform vec2 uResolution;
uniform vec2 uFocal;
uniform vec2 uRotation;
uniform float uGloss;
uniform float uDepth;
uniform float uDensity;
uniform float uHueShift;
uniform float uSpeed;
uniform vec2 uMouse;
uniform float uStarGlow;
uniform float uFlareGain;
uniform float uSquash;
uniform float uSaturation;
uniform float uMouseRepulsion;
uniform float uTwinkleIntensity;
uniform float uRotationAngle;
uniform float uRepulsionStrength;
uniform float uMouseActiveFactor;
uniform float uAutoCenterRepulsion;
uniform int uLayers;
uniform vec3 uColors[${MAX_COLORS}];
uniform int uColorCount;
uniform float uWarp;
uniform float uReveal;
uniform float uMode;
uniform vec3 uBackground;
uniform float uOpacity;
out vec4 outColor;

#define STAR_COLOR_CUTOFF 0.2
#define MAT45 mat2(0.7071, -0.7071, 0.7071, 0.7071)
#define PERIOD 3.0

float Hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float tri(float x) {
  return abs(fract(x) * 2.0 - 1.0);
}

float tris(float x) {
  float t = fract(x);
  return 1.0 - smoothstep(0.0, 1.0, abs(2.0 * t - 1.0));
}

float trisn(float x) {
  float t = fract(x);
  return 2.0 * (1.0 - smoothstep(0.0, 1.0, abs(2.0 * t - 1.0))) - 1.0;
}

vec3 hsv2rgb(vec3 c) {
  vec4 K = vec4(1.0, 2.0 / 3.0, 1.0 / 3.0, 3.0);
  vec3 p = abs(fract(c.xxx + K.xyz) * 6.0 - K.www);
  return c.z * mix(K.xxx, clamp(p - K.xxx, 0.0, 1.0), c.y);
}

float Star(vec2 uv, float flare, vec2 radial, float invReach) {
#ifdef WARP
  float along = dot(uv, radial);
  float d = sqrt(max(dot(uv, uv) - uSquash * along * along, 0.0));
#else
  float d = length(uv);
#endif
  float m = uStarGlow / d;
  float rays = smoothstep(0.0, 1.0, 1.0 - abs(uv.x * uv.y * 1000.0));
  m += rays * flare * uFlareGain;
  uv *= MAT45;
  rays = smoothstep(0.0, 1.0, 1.0 - abs(uv.x * uv.y * 1000.0));
  m += rays * 0.3 * flare * uFlareGain;
  m *= smoothstep(1.0, 0.2, d * invReach);
#ifdef WARP
  m *= mix(1.0, smoothstep(1.0, 0.55, length(uv) * invReach), min(uWarp * 4.0, 1.0));
#endif
  return m;
}

vec3 StarLayer(vec2 uv, vec2 radial, vec2 repelAt, float pushCells, float spread) {
  vec3 col = vec3(0.0);
  vec2 gv = fract(uv) - 0.5;
  vec2 id = floor(uv);
  for (int y = -1; y <= 1; y++) {
    for (int x = -1; x <= 1; x++) {
      vec2 offset = vec2(float(x), float(y));
      vec2 si = id + offset;
      float seed = Hash21(si);
      float size = fract(seed * 345.32);
      float glossLocal = tri(uGloss / (PERIOD * seed + 1.0));
      float flareSize = smoothstep(0.9, 1.0, size) * glossLocal;

#ifdef PALETTE
      float pick = Hash21(si + 7.0) * float(uColorCount);
      vec3 base = uColors[int(min(floor(pick), float(uColorCount - 1)))];
#else
      float red = smoothstep(STAR_COLOR_CUTOFF, 1.0, Hash21(si + 1.0)) + STAR_COLOR_CUTOFF;
      float blu = smoothstep(STAR_COLOR_CUTOFF, 1.0, Hash21(si + 3.0)) + STAR_COLOR_CUTOFF;
      float grn = min(red, blu) * seed;
      vec3 base = vec3(red, grn, blu);
      float hue = atan(base.g - base.r, base.b - base.r) / (2.0 * 3.14159) + 0.5;
      hue = fract(hue + uHueShift / 360.0);
      float sat = length(base - vec3(dot(base, vec3(0.299, 0.587, 0.114)))) * uSaturation;
      float val = max(max(base.r, base.g), base.b);
      base = hsv2rgb(vec3(hue, sat, val));
#endif

      vec2 pad = vec2(tris(seed * 34.0 + uTime * uSpeed / 10.0), tris(seed * 38.0 + uTime * uSpeed / 30.0)) - 0.5;
      vec2 shift = vec2(0.0);
      float invReach = 1.0;
#ifdef REPEL
      vec2 away = si + 0.5 + pad - repelAt;
      float dist = length(away);
      float q = dist * spread;
      float cells = pushCells * exp(-q * q);
      float moved = cells * inversesqrt(1.0 + cells * cells * 2.78);
      shift = away * (moved / max(dist, 0.0001));
      invReach = 1.0 / (1.0 - moved);
#endif
      float star = Star(gv - offset - pad - shift, flareSize, radial, invReach);
      float twinkle = trisn(uTime * uSpeed + seed * 6.2831) * 0.5 + 1.0;
      twinkle = mix(1.0, twinkle, uTwinkleIntensity);
      col += star * twinkle * size * base;
    }
  }
  return col;
}

void main() {
  vec2 focalPx = uFocal * uResolution;
  vec2 uv = (gl_FragCoord.xy - focalPx) / uResolution.y;
  vec2 mouseNorm = uMouse - vec2(0.5);

  vec2 repelAt = vec2(0.0);
  float strength = 0.0;
  float push = 0.0;
  if (uAutoCenterRepulsion > 0.0) {
    strength = uAutoCenterRepulsion;
    push = strength * 0.05;
  } else if (uMouseRepulsion > 0.5) {
    repelAt = (uMouse * uResolution - focalPx) / uResolution.y;
    strength = max(uRepulsionStrength, 0.0);
    push = strength * 0.05 * uMouseActiveFactor;
  } else {
    uv += mouseNorm * 0.1 * uMouseActiveFactor;
  }
  float radius = 0.16 + 0.04 * strength;

  vec2 radial = length(uv) > 0.0001 ? normalize(uv) : vec2(1.0, 0.0);
  float angle = uRotationAngle;
  uv = mat2(cos(angle), -sin(angle), sin(angle), cos(angle)) * uv;
  uv = mat2(uRotation.x, -uRotation.y, uRotation.y, uRotation.x) * uv;
  radial = mat2(cos(angle), -sin(angle), sin(angle), cos(angle)) * radial;
  radial = mat2(uRotation.x, -uRotation.y, uRotation.y, uRotation.x) * radial;
  repelAt = mat2(cos(angle), -sin(angle), sin(angle), cos(angle)) * repelAt;
  repelAt = mat2(uRotation.x, -uRotation.y, uRotation.y, uRotation.x) * repelAt;

  vec3 col = vec3(0.0);
  float layers = float(uLayers);
  for (int k = 0; k < ${MAX_LAYERS}; k++) {
    if (k >= uLayers) break;
    float i = float(k) / layers;
    float depth = fract(i + uDepth);
    float scale = mix(20.0 * uDensity, 0.5 * uDensity, depth);
    float fade = depth * smoothstep(1.0, 0.9, depth);
    vec2 offset = vec2(i * 453.32);
    col += StarLayer(uv * scale + offset, radial, repelAt * scale + offset, push * scale, 1.0 / (scale * radius)) * fade;
  }
  col *= uReveal;

  if (uMode > 1.5) {
    vec3 lit = col * smoothstep(0.0, 0.18, length(col));
    // Fixed pure brand orange (#FF9900) tint with premultiplied alpha:
    // Replaces the luma ink computation which converted orange into dark brown on a white page.
    const vec3 TINT = vec3(1.0, 0.60, 0.0);
    float energy = max(max(lit.r, lit.g), lit.b);
    float coverage = pow(min(energy * 1.4, 1.0), 1.15) * 0.95 * uOpacity;
    outColor = vec4(TINT * coverage, coverage);
  } else if (uMode > 0.5) {
    float alpha = min(smoothstep(0.0, 0.3, length(col)), 1.0) * uOpacity;
    outColor = vec4(col * alpha, alpha);
  } else {
    outColor = vec4(mix(uBackground, col, uOpacity), 1.0);
  }
}`;

const keyOf = (palette, repel, warp) => (palette ? 4 : 0) + (repel ? 2 : 0) + (warp ? 1 : 0);

const start = (gl, palette, repel, warp) => {
  const defines = `${palette ? '#define PALETTE\n' : ''}${repel ? '#define REPEL\n' : ''}${warp ? '#define WARP\n' : ''}`;
  const program = gl.createProgram();
  const vertex = gl.createShader(gl.VERTEX_SHADER);
  const fragment = gl.createShader(gl.FRAGMENT_SHADER);
  if (!program || !vertex || !fragment) return null;
  gl.shaderSource(vertex, VERTEX);
  gl.shaderSource(fragment, FRAGMENT.replace('\n', `\n${defines}`));
  gl.compileShader(vertex);
  gl.compileShader(fragment);
  if (!gl.getShaderParameter(vertex, gl.COMPILE_STATUS)) {
    console.warn('Vertex shader compile failed:', gl.getShaderInfoLog(vertex));
    gl.deleteShader(vertex);
    gl.deleteShader(fragment);
    gl.deleteProgram(program);
    return null;
  }
  if (!gl.getShaderParameter(fragment, gl.COMPILE_STATUS)) {
    console.warn('Fragment shader compile failed:', gl.getShaderInfoLog(fragment));
    gl.deleteShader(vertex);
    gl.deleteShader(fragment);
    gl.deleteProgram(program);
    return null;
  }
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.bindAttribLocation(program, 0, 'aPosition');
  gl.linkProgram(program);
  gl.deleteShader(vertex);
  gl.deleteShader(fragment);
  return program;
};

const finish = (gl, program) => {
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  const uniforms = {};
  const count = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS);
  for (let i = 0; i < count; i++) {
    const info = gl.getActiveUniform(program, i);
    if (info) uniforms[info.name.replace(/\[0\]$/, '')] = gl.getUniformLocation(program, info.name);
  }
  return { program, uniforms };
};

/**
 * Creates and initializes the React Bits Galaxy WebGL2 starfield inside a container.
 * @param {HTMLElement|string} container - Container element or selector
 * @param {Object} options - Override options merged with GALAXY_DEFAULTS
 * @returns {Object} { update(options), pause(), resume(), destroy() }
 */
export function createGalaxy(container, options = {}) {
  const targetContainer = typeof container === 'string' ? document.querySelector(container) : container;
  if (!targetContainer) {
    return { update() {}, pause() {}, resume() {}, destroy() {} };
  }

  if (!targetContainer.classList.contains('galaxy-container')) {
    targetContainer.classList.add('galaxy-container');
  }

  let canvas = targetContainer.querySelector('.galaxy-canvas');
  let createdCanvas = false;
  if (!canvas) {
    canvas = document.createElement('canvas');
    canvas.className = 'galaxy-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    targetContainer.appendChild(canvas);
    createdCanvas = true;
  }

  const rawOptions = { ...GALAXY_DEFAULTS, ...options };
  const settings = {};

  const normalizeSettings = (opts) => {
    const isMobile = typeof window !== 'undefined' && (
      window.innerWidth < 768 ||
      ('ontouchstart' in window) ||
      (navigator.maxTouchPoints > 0)
    );

    const palette = Array.isArray(opts.starColors)
      ? opts.starColors.filter(Boolean).slice(0, MAX_COLORS)
      : ['#FF9900'];

    const base = {
      focal: Array.isArray(opts.focal) ? opts.focal : [0.5, 0.5],
      rotation: Array.isArray(opts.rotation) ? opts.rotation : [1, 0],
      starSpeed: typeof opts.starSpeed === 'number' ? opts.starSpeed : 0.40,
      density: Math.max(0.01, opts.density ?? 0.85),
      hueShift: opts.hueShift ?? 140,
      disableAnimation: !!opts.disableAnimation,
      speed: typeof opts.speed === 'number' ? opts.speed : 0.85,
      mouseInteraction: typeof opts.mouseInteraction === 'boolean' ? opts.mouseInteraction : true,
      glowIntensity: Math.max(0, opts.glowIntensity ?? 0.35),
      saturation: Math.max(0, opts.saturation ?? 0.0),
      mouseRepulsion: typeof opts.mouseRepulsion === 'boolean' ? opts.mouseRepulsion : true,
      repulsionStrength: Math.max(0, opts.repulsionStrength ?? 1.6),
      twinkleIntensity: clamp(opts.twinkleIntensity ?? 0.22, 0, 1),
      rotationSpeed: typeof opts.rotationSpeed === 'number' ? opts.rotationSpeed : 0.025,
      autoCenterRepulsion: Math.max(0, opts.autoCenterRepulsion ?? 0),
      transparent: typeof opts.transparent === 'boolean' ? opts.transparent : true,
      lightMode: typeof opts.lightMode === 'boolean' ? opts.lightMode : true,
      palette,
      starSize: Math.max(0, opts.starSize ?? 1.0),
      flareIntensity: Math.max(0, opts.flareIntensity ?? 0.35),
      layers: clamp(Math.round(opts.layers ?? 4), 2, MAX_LAYERS),
      reverse: opts.direction === 'backward',
      clickWarp: typeof opts.clickWarp === 'boolean' ? opts.clickWarp : true,
      intro: false,
      backgroundColor: opts.backgroundColor,
      opacity: clamp(opts.opacity ?? 0.65, 0, 0.85),
      dpr: Math.min(opts.dpr ?? 1.0, 1.5),
      paused: !!opts.paused
    };

    if (isMobile) {
      base.layers = 3;
      base.density = 0.65;
      base.dpr = 0.85;
      base.mouseInteraction = false;
      base.opacity = Math.min(base.opacity, 0.50);
      base.clickWarp = false;
    }

    Object.assign(settings, base);
  };

  normalizeSettings(rawOptions);

  let gl = null;
  let cleanUpContext = null;
  let isDestroyed = false;
  let wakeFn = null;

  function initWebGL() {
    try {
      gl = canvas.getContext('webgl2', {
        alpha: true,
        premultipliedAlpha: true,
        antialias: false,
        depth: false,
        stencil: false,
        powerPreference: 'high-performance'
      });
    } catch {
      gl = null;
    }

    if (!gl) return false;

    const parallel = gl.getExtension('KHR_parallel_shader_compile');
    const programs = new Map();

    const entry = (paletteMode, repel, warp) => {
      const key = keyOf(paletteMode, repel, warp);
      let found = programs.get(key);
      if (!found) {
        found = { program: start(gl, paletteMode, repel, warp), linked: null, done: false };
        programs.set(key, found);
      }
      return found;
    };

    const variant = (paletteMode, repel, warp, wait) => {
      const found = entry(paletteMode, repel, warp);
      if (!found.done && found.program) {
        if (!wait && parallel && !gl.getProgramParameter(found.program, parallel.COMPLETION_STATUS_KHR)) return null;
        found.linked = finish(gl, found.program);
        found.done = true;
      }
      return found.linked;
    };

    if (!variant(settings.palette.length > 0, false, false, true)) {
      programs.forEach(found => found.program && gl.deleteProgram(found.program));
      return false;
    }

    const buffer = gl.createBuffer();
    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

    const probe = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    const cache = new Map();

    const parse = (value, fallback) => {
      if (!value) return fallback;
      const key = String(value);
      if (cache.has(key)) return cache.get(key);
      let rgb = fallback;
      if (probe) {
        probe.clearRect(0, 0, 1, 1);
        probe.fillStyle = '#000000';
        probe.fillStyle = key;
        probe.fillRect(0, 0, 1, 1);
        const [r, g, b] = probe.getImageData(0, 0, 1, 1).data;
        rgb = [r / 255, g / 255, b / 255];
      }
      cache.set(key, rgb);
      return rgb;
    };

    const colors = new Float32Array(MAX_COLORS * 3);
    const pointer = { x: 0.5, y: 0.5, inside: false };
    const state = {
      time: 0,
      gloss: 0,
      depth: 0,
      angle: 0,
      mx: 0.5,
      my: 0.5,
      active: 0,
      boost: 0,
      reveal: settings.intro && !reduce ? 0 : 1
    };

    let raf = 0;
    let last = 0;
    let visible = true;

    // Performance watchdog: degrade once if average frame time > 20ms for 2s
    let slowDuration = 0;
    let fallbackTriggered = false;

    const render = () => {
      if (!gl || gl.isContextLost()) return;
      const s = settings;
      s.palette.forEach((value, index) => colors.set(parse(value, [1, 0.6, 0]), index * 3));
      const mode = s.lightMode ? (s.transparent ? 3 : 2) : s.transparent ? 1 : 0;
      const background = parse(s.backgroundColor, s.lightMode ? [1, 1, 1] : [0, 0, 0]);
      const reveal = state.reveal;
      const paletteMode = s.palette.length > 0;
      const repel = s.autoCenterRepulsion > 0 || (s.mouseRepulsion && s.repulsionStrength > 0 && state.active > 0);
      const warp = state.boost > 0;
      const base = variant(paletteMode, false, false, true);
      if (!base) return;

      const program = (repel || warp ? variant(paletteMode, repel, warp, false) : null) ?? base;
      const u = program.uniforms;

      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.useProgram(program.program);
      gl.bindVertexArray(vao);
      gl.uniform1f(u.uTime, state.time);
      gl.uniform2f(u.uResolution, canvas.width, canvas.height);
      gl.uniform2f(u.uFocal, s.focal[0], s.focal[1]);
      gl.uniform2f(u.uRotation, s.rotation[0], s.rotation[1]);
      gl.uniform1f(u.uGloss, state.gloss);
      gl.uniform1f(u.uDepth, state.depth);
      gl.uniform1f(u.uDensity, s.density);
      gl.uniform1f(u.uHueShift, s.hueShift);
      gl.uniform1f(u.uSpeed, s.speed);
      gl.uniform2f(u.uMouse, state.mx, state.my);
      const stretch = 1 + state.boost * 5;
      gl.uniform1f(u.uStarGlow, (0.05 * s.glowIntensity * s.starSize) / Math.pow(stretch, 0.6));
      gl.uniform1f(u.uFlareGain, s.glowIntensity * s.flareIntensity);
      gl.uniform1f(u.uSquash, 1 - 1 / (stretch * stretch));
      gl.uniform1f(u.uSaturation, s.saturation);
      gl.uniform1f(u.uMouseRepulsion, s.mouseRepulsion ? 1 : 0);
      gl.uniform1f(u.uTwinkleIntensity, s.twinkleIntensity);
      gl.uniform1f(u.uRotationAngle, state.angle);
      gl.uniform1f(u.uRepulsionStrength, s.repulsionStrength);
      gl.uniform1f(u.uMouseActiveFactor, state.active);
      gl.uniform1f(u.uAutoCenterRepulsion, s.autoCenterRepulsion);
      gl.uniform1i(u.uLayers, s.layers);
      gl.uniform3fv(u.uColors, colors);
      gl.uniform1i(u.uColorCount, s.palette.length);
      gl.uniform1f(u.uWarp, state.boost);
      const fade = Math.min(1, reveal / 0.35);
      gl.uniform1f(u.uReveal, fade * fade * (3 - 2 * fade));
      gl.uniform1f(u.uMode, mode);
      gl.uniform3fv(u.uBackground, background);
      gl.uniform1f(u.uOpacity, s.opacity);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const frame = (now) => {
      raf = 0;
      if (!visible || document.hidden || isDestroyed) return;
      const s = settings;
      const dt = last ? clamp((now - last) / 1000, 0.0005, 0.05) : 1 / 60;

      // Auto-degrade watchdog
      if (!fallbackTriggered && last) {
        const deltaMs = now - last;
        if (deltaMs > 20) {
          slowDuration += deltaMs;
          if (slowDuration >= 2000) {
            settings.layers = 2;
            settings.dpr = 0.6;
            settings.opacity = Math.min(settings.opacity, 0.30);
            fallbackTriggered = true;
            resize();
          }
        } else {
          slowDuration = Math.max(0, slowDuration - deltaMs * 0.5);
        }
      }

      last = now;
      const motion = s.disableAnimation || s.paused || reduce ? 0 : 1;
      if (s.intro && !reduce && state.reveal < 1) {
        state.reveal = Math.min(1, state.reveal + dt / INTRO_SECONDS);
        state.boost = Math.max(state.boost, Math.pow(1 - state.reveal, 2) * 1.4);
      } else if (!s.intro || reduce) {
        state.reveal = 1;
      }
      const flight = (s.starSpeed / 10) * (s.reverse ? -1 : 1);
      state.time += dt * motion;
      state.gloss += dt * flight * motion;
      state.depth += dt * flight * s.speed * motion * (1 + state.boost * 14);
      state.angle += dt * s.rotationSpeed * motion;
      state.boost *= Math.exp(-dt * 1.3);
      if (state.boost < 0.001) state.boost = 0;

      const follow = 1 - Math.exp(-dt / 0.325);
      const engaged = s.mouseInteraction && pointer.inside && !reduce;
      if (engaged) {
        state.mx += (pointer.x - state.mx) * follow;
        state.my += (pointer.y - state.my) * follow;
      }
      const target = engaged ? 1 : 0;
      state.active += (target - state.active) * follow;
      if (Math.abs(target - state.active) < 0.001) state.active = target;

      render();

      // If prefers-reduced-motion is active, render only one static frame and exit
      if (reduce) {
        last = 0;
        return;
      }

      const busy = motion > 0 || state.boost > 0 || state.active !== target || state.reveal < 1;
      if (busy) raf = requestAnimationFrame(frame);
      else last = 0;
    };

    const wake = () => {
      if (reduce) return;
      if (!raf && visible && !document.hidden && !isDestroyed) {
        raf = requestAnimationFrame(frame);
      }
    };

    wakeFn = wake;

    const resize = () => {
      if (isDestroyed) return;
      const s = settings;
      const width = Math.max(1, targetContainer.clientWidth);
      const height = Math.max(1, targetContainer.clientHeight);
      const ratio = Math.min(s.dpr || 0.75, 1.5);
      canvas.width = Math.max(1, Math.round(width * ratio));
      canvas.height = Math.max(1, Math.round(height * ratio));
      render();
      if (!reduce) wake();
    };

    const locate = (event) => {
      const rect = targetContainer.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const inside = x >= 0 && y >= 0 && x <= rect.width && y <= rect.height;
      return {
        x: x / Math.max(1, rect.width),
        y: 1 - y / Math.max(1, rect.height),
        inside
      };
    };

    const onPointerMove = (event) => {
      if (reduce) return;
      const point = locate(event);
      if (!point.inside) {
        if (pointer.inside) {
          pointer.inside = false;
          wake();
        }
        return;
      }
      pointer.x = point.x;
      pointer.y = point.y;
      pointer.inside = true;
      wake();
    };

    const onPointerDown = (event) => {
      if (reduce) return;
      const s = settings;
      const point = locate(event);
      if (!point.inside || !s.clickWarp) return;
      state.boost = Math.min(1.6, state.boost + 1);
      wake();
    };

    const onPointerUp = (event) => {
      if (event.pointerType !== 'mouse') pointer.inside = false;
    };

    const onPointerLeave = () => {
      pointer.inside = false;
    };

    const onVisibility = () => {
      if (document.hidden) {
        if (raf) {
          cancelAnimationFrame(raf);
          raf = 0;
        }
      } else {
        last = 0;
        wake();
      }
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(targetContainer);

    const intersection = new IntersectionObserver((entries) => {
      visible = entries.some(entry => entry.isIntersecting);
      if (visible) {
        last = 0;
        wake();
      } else {
        if (raf) {
          cancelAnimationFrame(raf);
          raf = 0;
        }
      }
    });
    intersection.observe(targetContainer);

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    window.addEventListener('pointercancel', onPointerUp, { passive: true });
    document.documentElement.addEventListener('pointerleave', onPointerLeave);
    document.addEventListener('visibilitychange', onVisibility);

    resize();

    // Precompile common program variants
    const repelling = settings.autoCenterRepulsion > 0 || (settings.mouseInteraction && settings.mouseRepulsion);
    const tinted = settings.palette.length > 0;
    if (settings.clickWarp || settings.intro) entry(tinted, false, true);
    if (repelling) entry(tinted, true, false);
    if (repelling && settings.clickWarp) entry(tinted, true, true);

    cleanUpContext = () => {
      if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
      resizeObserver.disconnect();
      intersection.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
      document.documentElement.removeEventListener('pointerleave', onPointerLeave);
      document.removeEventListener('visibilitychange', onVisibility);
      programs.forEach(found => found.program && gl.deleteProgram(found.program));
      programs.clear();
      gl.deleteBuffer(buffer);
      gl.deleteVertexArray(vao);
      if (!gl.isContextLost()) {
        gl.getExtension('WEBGL_lose_context')?.loseContext();
      }
    };

    return true;
  }

  const success = initWebGL();
  if (!success) {
    if (createdCanvas && canvas.parentNode) {
      canvas.parentNode.removeChild(canvas);
    }
    return {
      update() {},
      pause() {},
      resume() {},
      destroy() {}
    };
  }

  return {
    update(newOptions) {
      if (isDestroyed || !newOptions || typeof newOptions !== 'object') return;
      Object.assign(rawOptions, newOptions);
      normalizeSettings(rawOptions);
      if (wakeFn) wakeFn();
    },
    pause() {
      if (isDestroyed) return;
      settings.paused = true;
    },
    resume() {
      if (isDestroyed) return;
      settings.paused = false;
      if (wakeFn) wakeFn();
    },
    destroy() {
      if (isDestroyed) return;
      isDestroyed = true;
      if (cleanUpContext) {
        cleanUpContext();
        cleanUpContext = null;
      }
      if (createdCanvas && canvas.parentNode) {
        canvas.parentNode.removeChild(canvas);
      }
    }
  };
}
