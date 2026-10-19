/* ==========================================================================
   TRULIN KINETIC PARTICLE & HEAT ENGINE
   Full-Page Centered Core Orange Blur, Granular Sand Dunes & Twinkling Glitters
   ========================================================================== */

export class HeatWave3D {
  constructor(canvas) {
    if (!canvas) return;
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    if (!this.ctx) return;

    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = 0;
    this.height = 0;
    this.time = 0;
    this.animId = null;

    // Mouse state
    this.mouse = {
      x: -1000,
      y: -1000,
      targetX: -1000,
      targetY: -1000,
      active: false,
      speed: 0
    };
    this.lastMouse = { x: 0, y: 0 };

    // Configuration: Sand Dots & Glitters with minimal opacity
    this.config = {
      sandCount: 2400,       // Number of granular sand dots
      glitterCount: 48,      // Twinkling sparkle glints
      baseCoreRadius: 420,   // Radius of centered core orange blur
      coreAlpha: 0.14,       // Minimal background opacity
      fov: 460
    };

    // Particle arrays
    this.sandDots = [];
    this.glitters = [];

    this.initSand();
    this.initGlitters();

    // Bind event handlers
    this.handleResize = this.handleResize.bind(this);
    this.handleMouseMove = this.handleMouseMove.bind(this);
    this.handleMouseLeave = this.handleMouseLeave.bind(this);
    this.handleVisibility = this.handleVisibility.bind(this);
    this.loop = this.loop.bind(this);

    this.init();
  }

  init() {
    this.handleResize();
    window.addEventListener('resize', this.handleResize, { passive: true });
    window.addEventListener('mousemove', this.handleMouseMove, { passive: true });
    window.addEventListener('mouseleave', this.handleMouseLeave, { passive: true });
    document.addEventListener('visibilitychange', this.handleVisibility);

    this.start();
  }

  // Generate 3D Structured Sand Dunes & Ripples
  initSand() {
    this.sandDots = [];
    const count = this.config.sandCount;
    const rings = 28; // Concentric / undulating sand ridges
    const dotsPerRing = Math.floor(count / rings);

    for (let r = 0; r < rings; r++) {
      const ringRatio = r / (rings - 1); // 0 (center) to 1 (outer)
      const baseRadius = 60 + ringRatio * 750;

      for (let i = 0; i < dotsPerRing; i++) {
        const angle = (i / dotsPerRing) * Math.PI * 2 + (r % 2 ? 0.05 : 0);
        
        // Granular sand dispersion jitter
        const jitterR = (Math.random() - 0.5) * 36;
        const jitterAngle = (Math.random() - 0.5) * 0.08;
        const radius = baseRadius + jitterR;
        const finalAngle = angle + jitterAngle;

        // Sand grain physical properties
        const type = Math.random();
        let size, baseAlpha;
        if (type < 0.65) {
          // Fine micro sand grain
          size = 0.75 + Math.random() * 0.7;
          baseAlpha = 0.12 + Math.random() * 0.22;
        } else if (type < 0.9) {
          // Medium granular sand dot
          size = 1.3 + Math.random() * 0.8;
          baseAlpha = 0.22 + Math.random() * 0.28;
        } else {
          // Luminescent accent sand grain
          size = 1.9 + Math.random() * 0.9;
          baseAlpha = 0.35 + Math.random() * 0.35;
        }

        // Color temperature (Core orange, amber, golden sand)
        const colorSeed = Math.random();
        let color;
        if (colorSeed < 0.45) {
          color = '255, 102, 0';   // Core vibrant orange
        } else if (colorSeed < 0.8) {
          color = '255, 153, 0';   // Trulin signature brand orange
        } else {
          color = '251, 191, 36';  // Golden amber heat
        }

        this.sandDots.push({
          origX: Math.cos(finalAngle) * radius,
          origY: Math.sin(finalAngle) * radius * 0.58, // 3D perspective ellipse
          origZ: (ringRatio - 0.5) * 400,
          x: 0,
          y: 0,
          z: 0,
          radius: radius,
          angle: finalAngle,
          ring: r,
          size: size,
          baseAlpha: baseAlpha,
          color: color,
          phase: Math.random() * Math.PI * 2,
          speed: 0.3 + Math.random() * 0.5
        });
      }
    }
  }

  // Initialize Twinkling Glitters
  initGlitters() {
    this.glitters = [];
    for (let i = 0; i < this.config.glitterCount; i++) {
      this.glitters.push(this.createGlitter(true));
    }
  }

  createGlitter(randomProgress = false) {
    const angle = Math.random() * Math.PI * 2;
    // Glitters clustered towards the warm center but spread throughout
    const dist = Math.pow(Math.random(), 0.6) * 580;

    return {
      x: Math.cos(angle) * dist,
      y: Math.sin(angle) * dist * 0.62,
      size: 2.2 + Math.random() * 3.8,
      flareLength: 6 + Math.random() * 12,
      progress: randomProgress ? Math.random() : 0,
      speed: 0.008 + Math.random() * 0.016, // Twinkle speed
      rotation: Math.random() * Math.PI,
      rotSpeed: (Math.random() - 0.5) * 0.02
    };
  }

  handleResize() {
    this.width = window.innerWidth;
    this.height = window.innerHeight;

    this.canvas.width = Math.floor(this.width * this.dpr);
    this.canvas.height = Math.floor(this.height * this.dpr);
    this.canvas.style.width = `${this.width}px`;
    this.canvas.style.height = `${this.height}px`;

    this.ctx.scale(this.dpr, this.dpr);
  }

  handleMouseMove(e) {
    this.mouse.targetX = e.clientX;
    this.mouse.targetY = e.clientY;
    this.mouse.active = true;

    const dx = this.mouse.targetX - this.lastMouse.x;
    const dy = this.mouse.targetY - this.lastMouse.y;
    this.mouse.speed = Math.min(Math.hypot(dx, dy), 40);
    this.lastMouse.x = this.mouse.targetX;
    this.lastMouse.y = this.mouse.targetY;
  }

  handleMouseLeave() {
    this.mouse.active = false;
  }

  handleVisibility() {
    if (document.hidden) {
      this.stop();
    } else {
      this.start();
    }
  }

  start() {
    if (!this.animId) {
      this.animId = requestAnimationFrame(this.loop);
    }
  }

  stop() {
    if (this.animId) {
      cancelAnimationFrame(this.animId);
      this.animId = null;
    }
  }

  render() {
    const ctx = this.ctx;
    const w = this.width;
    const h = this.height;
    const cx = w * 0.5;
    const cy = h * 0.48; // Centered focal point
    const t = this.time;

    // Smooth mouse coordinates
    this.mouse.x += (this.mouse.targetX - this.mouse.x) * 0.08;
    this.mouse.y += (this.mouse.targetY - this.mouse.y) * 0.08;

    ctx.clearRect(0, 0, w, h);

    // =========================================================================
    // 1. CENTERED VOLUMETRIC HEAT BLUR (Minimal Opacity & Radiant Warmth)
    // =========================================================================
    const corePulse = 1 + Math.sin(t * 0.7) * 0.08;
    const baseR = Math.min(w * 0.42, 540) * corePulse;

    // Deep Inner Core Heat Bloom
    const innerGlow = ctx.createRadialGradient(cx, cy, 10, cx, cy, baseR * 0.45);
    innerGlow.addColorStop(0, 'rgba(255, 95, 0, 0.14)');     // Incandescent core orange
    innerGlow.addColorStop(0.5, 'rgba(255, 140, 0, 0.07)');  // Warm thermal aura
    innerGlow.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = innerGlow;
    ctx.fillRect(0, 0, w, h);

    // Broad Ambient Dispersion Glow
    const outerGlow = ctx.createRadialGradient(cx, cy, 30, cx, cy, baseR);
    outerGlow.addColorStop(0, 'rgba(255, 125, 0, 0.09)');
    outerGlow.addColorStop(0.4, 'rgba(255, 153, 0, 0.04)');
    outerGlow.addColorStop(0.75, 'rgba(245, 158, 11, 0.015)');
    outerGlow.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = outerGlow;
    ctx.fillRect(0, 0, w, h);

    // Floating breathing heat satellite blobs (creates organic fluid blur)
    const blob1X = cx + Math.sin(t * 0.6) * 140;
    const blob1Y = cy + Math.cos(t * 0.5) * 80;
    const blob1 = ctx.createRadialGradient(blob1X, blob1Y, 5, blob1X, blob1Y, 260);
    blob1.addColorStop(0, 'rgba(255, 110, 0, 0.07)');
    blob1.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = blob1;
    ctx.fillRect(0, 0, w, h);

    const blob2X = cx - Math.cos(t * 0.45) * 160;
    const blob2Y = cy + Math.sin(t * 0.55) * 90;
    const blob2 = ctx.createRadialGradient(blob2X, blob2Y, 5, blob2X, blob2Y, 240);
    blob2.addColorStop(0, 'rgba(255, 160, 20, 0.06)');
    blob2.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = blob2;
    ctx.fillRect(0, 0, w, h);

    // =========================================================================
    // 2. 3D STRUCTURED SAND-DOTS (Dunes, Harmonic Ripples & Granular Texture)
    // =========================================================================
    const dots = this.sandDots;
    const dotCount = dots.length;

    for (let i = 0; i < dotCount; i++) {
      const p = dots[i];

      // Harmonic kinetic wave undulation across the sand field
      const wave1 = Math.sin(p.radius * 0.012 - t * 1.4 + p.phase) * 14;
      const wave2 = Math.cos(p.angle * 3.0 + t * 0.8) * 8;
      const wave3 = Math.sin(p.origX * 0.005 + p.origY * 0.005 + t * 1.2) * 10;

      let currentX = cx + p.origX;
      let currentY = cy + p.origY + wave1 + wave2 + wave3;

      // Mouse interactive sand disturbance
      if (this.mouse.active) {
        const mdx = currentX - this.mouse.x;
        const mdy = currentY - this.mouse.y;
        const mdist = Math.hypot(mdx, mdy);
        const maxDist = 200;
        if (mdist < maxDist && mdist > 0.1) {
          const push = (1 - mdist / maxDist) * 32;
          currentX += (mdx / mdist) * push;
          currentY += (mdy / mdist) * push;
        }
      }

      // Shimmering granular opacity
      const shimmer = Math.sin(t * p.speed * 2.5 + p.phase) * 0.25 + 0.75;
      const alpha = Math.min(p.baseAlpha * shimmer, 0.65);

      // Draw Granular Sand Dot
      ctx.beginPath();
      ctx.arc(currentX, currentY, p.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.color}, ${alpha})`;
      ctx.fill();
    }

    // =========================================================================
    // 3. TWINKLING GLITTERS & SPARKLES (4-Point Diamond Flare Glints)
    // =========================================================================
    const glitters = this.glitters;
    for (let i = 0; i < glitters.length; i++) {
      const g = glitters[i];

      // Advance twinkle cycle
      g.progress += g.speed;
      g.rotation += g.rotSpeed;

      if (g.progress >= 1) {
        this.glitters[i] = this.createGlitter(false);
        continue;
      }

      // Bell curve for twinkle intensity: 0 -> peak 1.0 -> 0
      const intensity = Math.sin(g.progress * Math.PI);
      if (intensity < 0.02) continue;

      const gx = cx + g.x;
      const gy = cy + g.y;

      // Draw Twinkling Flare
      ctx.save();
      ctx.translate(gx, gy);
      ctx.rotate(g.rotation);

      const flareL = g.flareLength * intensity;
      const flareAlpha = intensity * 0.85;

      // Outer soft glowing aura
      const sparkGlow = ctx.createRadialGradient(0, 0, 0, 0, 0, g.size * 3.5 * intensity);
      sparkGlow.addColorStop(0, `rgba(255, 235, 180, ${flareAlpha * 0.6})`);
      sparkGlow.addColorStop(0.5, `rgba(255, 153, 0, ${flareAlpha * 0.25})`);
      sparkGlow.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = sparkGlow;
      ctx.beginPath();
      ctx.arc(0, 0, g.size * 3.5 * intensity, 0, Math.PI * 2);
      ctx.fill();

      // 4-Point cross glint lines
      ctx.strokeStyle = `rgba(255, 255, 240, ${flareAlpha})`;
      ctx.lineWidth = 1.0;
      ctx.beginPath();
      // Horizontal flare
      ctx.moveTo(-flareL, 0);
      ctx.lineTo(flareL, 0);
      // Vertical flare
      ctx.moveTo(0, -flareL);
      ctx.lineTo(0, flareL);
      ctx.stroke();

      // Core diamond point
      ctx.fillStyle = `rgba(255, 255, 255, ${flareAlpha})`;
      ctx.beginPath();
      ctx.arc(0, 0, g.size * 0.6 * intensity, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }
  }

  loop() {
    this.time += 0.016;
    this.render();
    this.animId = requestAnimationFrame(this.loop);
  }

  destroy() {
    this.stop();
    window.removeEventListener('resize', this.handleResize);
    window.removeEventListener('mousemove', this.handleMouseMove);
    window.removeEventListener('mouseleave', this.handleMouseLeave);
    document.removeEventListener('visibilitychange', this.handleVisibility);
  }
}

// Auto-initializer helper
export function initHeatWave() {
  const canvas = document.getElementById('heatWaveCanvas');
  if (canvas) {
    return new HeatWave3D(canvas);
  }
  return null;
}
