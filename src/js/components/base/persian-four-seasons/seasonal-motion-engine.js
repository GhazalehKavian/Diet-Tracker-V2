/**
 * Transparent HTML5 Canvas overlay rendering 12-month & special-occasion motions.
 * Never uses ctx.roundRect (uses manual roundedRectPath for full compatibility).
 */
function roundedRectPath(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

export class SeasonalMotionEngine {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.rafId = null;
    this.motionKey = 'blossoms';
    this.occasionKey = null;
    this.particles = [];
    this.tick = 0;
  }

  setScene(motionKey, occasionKey = null) {
    this.motionKey = motionKey;
    this.occasionKey = occasionKey;
    this._seedParticles();
  }

  resize() {
    if (!this.canvas.parentElement) return;
    const rect = this.canvas.parentElement.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = Math.max(rect.width, 320);
    this.height = Math.max(rect.height, 420);
    this.canvas.width = this.width * dpr;
    this.canvas.height = this.height * dpr;
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  start() {
    this.resize();
    this._seedParticles();
    if (this.rafId) cancelAnimationFrame(this.rafId);
    const loop = () => {
      this._render();
      this.rafId = requestAnimationFrame(loop);
    };
    this.rafId = requestAnimationFrame(loop);
  }

  stop() {
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  _seedParticles() {
    const w = this.width || 360;
    const h = this.height || 460;
    const count = this.motionKey === 'autumnRain' || this.motionKey === 'deySnowTree' ? 38 : 22;
    this.particles = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      size: 4 + Math.random() * 6,
      vx: (Math.random() - 0.5) * 1.1,
      vy: 0.5 + Math.random() * 1.2,
      phase: Math.random() * Math.PI * 2,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.03,
      variant: i % 8,
    }));
  }

  drawPetal(ctx, x, y, size, rot, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.ellipse(0, 0, size, size * 0.55, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  drawStar4(ctx, x, y, r, color, alpha = 0.85) {
    ctx.save();
    ctx.translate(x, y);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.beginPath();
    for (let i = 0; i < 4; i += 1) {
      const a = (i * Math.PI) / 2;
      ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      ctx.lineTo(Math.cos(a + Math.PI / 4) * (r * 0.35), Math.sin(a + Math.PI / 4) * (r * 0.35));
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  drawHeart(ctx, x, y, size, color, outline = false, alpha = 0.85) {
    ctx.save();
    ctx.translate(x, y);
    ctx.globalAlpha = alpha;
    ctx.beginPath();
    ctx.moveTo(0, size * 0.3);
    ctx.bezierCurveTo(-size * 0.6, -size * 0.3, -size, size * 0.25, 0, size);
    ctx.bezierCurveTo(size, size * 0.25, size * 0.6, -size * 0.3, 0, size * 0.3);
    if (outline) {
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      ctx.stroke();
    } else {
      ctx.fillStyle = color;
      ctx.fill();
    }
    ctx.restore();
  }

  drawBackgroundXmasTree(ctx, cx, baseY, scale = 1, isWinterTree = true) {
    ctx.save();
    ctx.translate(cx, baseY);
    ctx.scale(scale, scale);

    // Trunk
    ctx.fillStyle = '#78350f';
    roundedRectPath(ctx, -10, -24, 20, 26, 4);
    ctx.fill();

    // Layered green pine tiers with snow resting on branches
    const tiers = [
      { y: -22, w: 68, h: 48, fill: '#15803d' },
      { y: -56, w: 54, h: 44, fill: '#16a34a' },
      { y: -88, w: 40, h: 40, fill: '#22c55e' },
    ];
    tiers.forEach((t) => {
      ctx.fillStyle = t.fill;
      ctx.beginPath();
      ctx.moveTo(0, t.y - t.h);
      ctx.lineTo(-t.w, t.y);
      ctx.lineTo(t.w, t.y);
      ctx.closePath();
      ctx.fill();

      if (isWinterTree) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.88)';
        ctx.beginPath();
        ctx.moveTo(0, t.y - t.h);
        ctx.lineTo(-t.w * 0.42, t.y - t.h * 0.48);
        ctx.quadraticCurveTo(0, t.y - t.h * 0.35, t.w * 0.42, t.y - t.h * 0.48);
        ctx.closePath();
        ctx.fill();
      }
    });

    // Fine gold garland
    ctx.strokeStyle = '#fbbf24';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-42, -32);
    ctx.quadraticCurveTo(0, -18, 42, -32);
    ctx.moveTo(-30, -64);
    ctx.quadraticCurveTo(0, -52, 30, -64);
    ctx.stroke();

    // Warm/colored twinkling lights (single declaration)
    const treeLights = [
      { x: -24, y: -34, c: '#f43f5e' },
      { x: 18, y: -30, c: '#38bdf8' },
      { x: -14, y: -62, c: '#fde047' },
      { x: 16, y: -66, c: '#fb923c' },
      { x: 0, y: -92, c: '#a855f7' },
    ];
    treeLights.forEach((lt, idx) => {
      const pulse = 0.45 + 0.55 * Math.sin(this.tick * 0.08 + idx);
      ctx.fillStyle = lt.c;
      ctx.globalAlpha = pulse;
      ctx.beginPath();
      ctx.arc(lt.x, lt.y, 3.8, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;

    // 4-point star on top
    this.drawStar4(ctx, 0, -134, 11, '#fde047', 0.95);
    ctx.restore();
  }

  _renderOccasionBackdrop(ctx, w, h) {
    const key = this.occasionKey;
    if (!key) return;
    ctx.save();
    ctx.globalAlpha = 0.58;

    if (key.startsWith('nowruz_')) {
      const day = Number(key.split('_')[1]);
      this._renderHaftSinItem(ctx, w * 0.78, h * 0.74, day);
      // Floating golden Nowruz sparkles
      this.drawStar4(ctx, w * 0.18, h * 0.25, 8, '#fbbf24', 0.75);
      this.drawStar4(ctx, w * 0.84, h * 0.28, 7, '#f472b6', 0.7);
    } else if (key === 'sizdah_bedar') {
      // Knotted sabzeh with red ribbon + butterflies + green leaves
      ctx.fillStyle = '#16a34a';
      roundedRectPath(ctx, w * 0.68, h * 0.62, 46, 62, 16);
      ctx.fill();
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(w * 0.66, h * 0.74);
      ctx.lineTo(w * 0.84, h * 0.74);
      ctx.stroke();
      this.drawPetal(ctx, w * 0.22, h * 0.34, 10, Math.sin(this.tick * 0.15) * 0.5, '#0ea5e9');
      this.drawPetal(ctx, w * 0.28, h * 0.34, 10, -Math.sin(this.tick * 0.15) * 0.5, '#38bdf8');
      this.drawPetal(ctx, w * 0.18, h * 0.76, 12, -0.4, '#22c55e');
    } else if (key === 'arbor_day') {
      // Fresh green saplings
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(w * 0.82, h * 0.88);
      ctx.lineTo(w * 0.82, h * 0.68);
      ctx.stroke();
      ctx.fillStyle = '#22c55e';
      ctx.beginPath();
      ctx.arc(w * 0.82, h * 0.64, 22, 0, Math.PI * 2);
      ctx.fill();
    } else if (key === 'yalda') {
      // Watermelon slice + pomegranate + nuts + Hafez
      ctx.fillStyle = '#16a34a';
      ctx.beginPath();
      ctx.arc(w * 0.22, h * 0.78, 36, 0, Math.PI);
      ctx.fill();
      ctx.fillStyle = '#f43f5e';
      ctx.beginPath();
      ctx.arc(w * 0.22, h * 0.78, 29, 0, Math.PI);
      ctx.fill();
      ctx.fillStyle = '#be123c';
      ctx.beginPath();
      ctx.arc(w * 0.78, h * 0.76, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#78350f';
      roundedRectPath(ctx, w * 0.44, h * 0.74, 34, 42, 4);
      ctx.fill();
    } else if (key === 'new_year') {
      this.drawBackgroundXmasTree(ctx, w * 0.8, h * 0.9, 0.9, true);
    } else if (key === 'halloween') {
      // Jack-o'-lantern + witch hat
      ctx.fillStyle = '#f97316';
      ctx.beginPath();
      ctx.ellipse(w * 0.78, h * 0.78, 28, 24, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#1e1b4b';
      ctx.beginPath();
      ctx.moveTo(w * 0.22, h * 0.68);
      ctx.lineTo(w * 0.12, h * 0.84);
      ctx.lineTo(w * 0.32, h * 0.84);
      ctx.closePath();
      ctx.fill();
    } else if (key === 'chaharshanbe_suri') {
      // Multi-layered animated fire over firewood at bottom
      ctx.fillStyle = '#78350f';
      roundedRectPath(ctx, w * 0.25, h * 0.88, w * 0.5, 14, 5);
      ctx.fill();
      const flicker = Math.sin(this.tick * 0.16) * 8;
      ctx.fillStyle = '#ea580c';
      ctx.beginPath();
      ctx.moveTo(w * 0.32, h * 0.88);
      ctx.quadraticCurveTo(w * 0.5, h * 0.58 + flicker, w * 0.68, h * 0.88);
      ctx.fill();
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.moveTo(w * 0.4, h * 0.88);
      ctx.quadraticCurveTo(w * 0.5, h * 0.68 - flicker * 0.6, w * 0.6, h * 0.88);
      ctx.fill();
    }

    ctx.restore();
  }

  _renderHaftSinItem(ctx, cx, cy, day) {
    if (day === 1) {
      // Red apple + purple hyacinth (Sonbol)
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(cx - 26, cy + 8, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#16a34a';
      ctx.beginPath();
      ctx.ellipse(cx - 20, cy - 16, 8, 4, -0.4, 0, Math.PI * 2);
      ctx.fill();
      // Purple hyacinth cluster
      [0, -10, 10].forEach((dy, idx) => {
        ctx.fillStyle = idx % 2 === 0 ? '#a855f7' : '#c084fc';
        ctx.beginPath();
        ctx.arc(cx + 18 + (idx % 2) * 6, cy - 12 + dy, 9, 0, Math.PI * 2);
        ctx.fill();
      });
    } else if (day === 2) {
      // Crimson sumac bowl + white jasmine flowers
      ctx.fillStyle = '#991b1b';
      ctx.beginPath();
      ctx.arc(cx - 16, cy + 12, 22, 0, Math.PI);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      [0, 1, 2, 3, 4].forEach((i) => {
        const a = (i * Math.PI * 2) / 5;
        ctx.beginPath();
        ctx.arc(cx + 18 + Math.cos(a) * 8, cy - 6 + Math.sin(a) * 8, 5, 0, Math.PI * 2);
        ctx.fill();
      });
    } else if (day === 3) {
      // Golden-brown samanu bowl + white tuberose
      ctx.fillStyle = '#b45309';
      ctx.beginPath();
      ctx.arc(cx - 14, cy + 12, 24, 0, Math.PI);
      ctx.fill();
      ctx.fillStyle = '#fef3c7';
      ctx.beginPath();
      ctx.arc(cx + 18, cy - 16, 9, 0, Math.PI * 2);
      ctx.arc(cx + 22, cy - 2, 8, 0, Math.PI * 2);
      ctx.fill();
    } else if (day === 4) {
      // Senjed berries + silvery-green leaves
      ctx.fillStyle = '#92400e';
      [-14, 0, 14].forEach((dx, i) => {
        ctx.beginPath();
        ctx.ellipse(cx + dx, cy + (i % 2) * 10, 10, 13, 0.2, 0, Math.PI * 2);
        ctx.fill();
      });
      this.drawPetal(ctx, cx - 22, cy - 14, 12, -0.5, '#86efac');
    } else if (day === 5) {
      // Lush sprouting green sabzeh
      ctx.fillStyle = '#fef3c7';
      roundedRectPath(ctx, cx - 26, cy + 14, 52, 16, 6);
      ctx.fill();
      ctx.fillStyle = '#16a34a';
      roundedRectPath(ctx, cx - 22, cy - 24, 44, 40, 14);
      ctx.fill();
    } else if (day === 6) {
      // Gold coins
      [0, 14, -12].forEach((dx, i) => {
        ctx.fillStyle = '#eab308';
        ctx.beginPath();
        ctx.arc(cx + dx, cy - i * 11, 16, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#fef08a';
        ctx.lineWidth = 2.5;
        ctx.stroke();
      });
    } else if (day === 7) {
      // Red vinegar bottle
      ctx.fillStyle = '#dc2626';
      roundedRectPath(ctx, cx - 16, cy - 28, 32, 48, 9);
      ctx.fill();
      ctx.fillStyle = '#991b1b';
      roundedRectPath(ctx, cx - 7, cy - 44, 14, 18, 3);
      ctx.fill();
      ctx.fillStyle = '#fef3c7';
      roundedRectPath(ctx, cx - 11, cy - 10, 22, 14, 3);
      ctx.fill();
    } else if (day === 8) {
      // Multi-clove garlic bulb with green shoots
      ctx.fillStyle = '#fef3c7';
      ctx.beginPath();
      ctx.ellipse(cx, cy + 4, 22, 17, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#16a34a';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(cx, cy - 13);
      ctx.lineTo(cx, cy - 30);
      ctx.stroke();
    } else if (day === 9) {
      // Framed mirror with glass reflection
      ctx.fillStyle = '#b45309';
      roundedRectPath(ctx, cx - 22, cy - 34, 44, 56, 9);
      ctx.fill();
      ctx.fillStyle = '#bae6fd';
      roundedRectPath(ctx, cx - 16, cy - 28, 32, 44, 6);
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(cx - 10, cy - 18);
      ctx.lineTo(cx + 8, cy);
      ctx.stroke();
    } else if (day === 10) {
      // 7 colored eggs with bands/dots
      const eggColors = ['#ef4444', '#f59e0b', '#22c55e', '#3b82f6', '#a855f7', '#ec4899', '#14b8a6'];
      eggColors.forEach((c, idx) => {
        ctx.fillStyle = c;
        ctx.beginPath();
        ctx.ellipse(cx - 38 + idx * 12, cy + (idx % 2) * 9, 8, 11, 0, 0, Math.PI * 2);
        ctx.fill();
      });
    } else if (day === 11) {
      // Goldfish bowl with gentle swimming motion
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(cx, cy, 25, 0, Math.PI * 2);
      ctx.stroke();
      const swim = Math.sin(this.tick * 0.08) * 5;
      ctx.fillStyle = '#fb923c';
      ctx.beginPath();
      ctx.ellipse(cx + swim, cy, 11, 6, 0, 0, Math.PI * 2);
      ctx.fill();
    } else if (day === 12) {
      // Candle with flickering flame & flower
      ctx.fillStyle = '#fef3c7';
      roundedRectPath(ctx, cx - 10, cy - 24, 20, 44, 5);
      ctx.fill();
      ctx.fillStyle = '#f59e0b';
      const flameH = 9 + Math.sin(this.tick * 0.2) * 2;
      ctx.beginPath();
      ctx.ellipse(cx, cy - 33, 5, flameH, 0, 0, Math.PI * 2);
      ctx.fill();
      this.drawPetal(ctx, cx + 22, cy + 10, 10, 0.3, '#f472b6');
    }
  }

  _render() {
    const ctx = this.ctx;
    const w = this.width || 360;
    const h = this.height || 460;
    this.tick += 1;

    ctx.clearRect(0, 0, w, h);

    // Month-specific static/ambient background scenes
    if (this.motionKey === 'deySnowTree') {
      this.drawBackgroundXmasTree(ctx, w * 0.2, h * 0.92, 0.95, true);
    } else if (this.motionKey === 'summerVacation') {
      // Sun rays + gentle bottom sea waves + beach umbrella
      ctx.save();
      ctx.globalAlpha = 0.45;
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.arc(w * 0.16, h * 0.16, 26, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.moveTo(0, h - 22);
      for (let x = 0; x <= w; x += 20) {
        ctx.lineTo(x, h - 20 + Math.sin(x * 0.04 + this.tick * 0.05) * 6);
      }
      ctx.lineTo(w, h);
      ctx.lineTo(0, h);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    this._renderOccasionBackdrop(ctx, w, h);

    // Animate particles
    this.particles.forEach((p, idx) => {
      if (this.occasionKey === 'sepandarmazgan') {
        const colors = ['#e11d48', '#f43f5e', '#ec4899', '#a855f7', '#fb7185', '#f97316', '#38bdf8', '#22c55e'];
        p.y -= p.vy * 0.5;
        if (p.y < -20) p.y = h + 20;
        this.drawHeart(ctx, p.x, p.y, p.size * 1.1, colors[p.variant], idx % 3 === 0, 0.65);
        return;
      }

      if (this.occasionKey === 'mens_day') {
        // Multi-directional: L->R, R->L, diagonal, top->bottom
        const dir = idx % 4;
        if (dir === 0) p.x += 0.9;
        else if (dir === 1) p.x -= 0.9;
        else if (dir === 2) { p.x += 0.7; p.y += 0.7; }
        else p.y += 0.9;
        if (p.x > w + 20) p.x = -20;
        if (p.x < -20) p.x = w + 20;
        if (p.y > h + 20) p.y = -20;
        ctx.fillStyle = idx % 2 === 0 ? '#1d4ed8' : '#475569';
        ctx.globalAlpha = 0.45;
        roundedRectPath(ctx, p.x, p.y, 10, 10, 3);
        ctx.fill();
        ctx.globalAlpha = 1;
        return;
      }

      switch (this.motionKey) {
        case 'blossoms':
          p.x += 0.65;
          p.y += 0.85;
          p.rot += p.vrot;
          if (p.x > w + 15 || p.y > h + 15) { p.x = Math.random() * w * 0.7; p.y = -15; }
          this.drawPetal(ctx, p.x, p.y, p.size, p.rot, 'rgba(244, 114, 182, 0.55)');
          break;
        case 'springRain':
        case 'autumnRain':
          p.x -= 0.7;
          p.y += 3.4;
          if (p.y > h + 15) { p.y = -15; p.x = Math.random() * (w + 40); }
          ctx.strokeStyle = this.motionKey === 'springRain' ? 'rgba(16, 185, 129, 0.45)' : 'rgba(71, 85, 105, 0.45)';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x - 4, p.y + 12);
          ctx.stroke();
          break;
        case 'butterflies':
          p.x += Math.cos(this.tick * 0.02 + p.phase) * 1.1;
          p.y += Math.sin(this.tick * 0.025 + p.phase) * 0.9;
          if (p.x < 0) p.x = w;
          if (p.x > w) p.x = 0;
          if (p.y < 0) p.y = h;
          if (p.y > h) p.y = 0;
          this.drawPetal(ctx, p.x, p.y, p.size * 0.9, Math.sin(this.tick * 0.2), 'rgba(13, 148, 136, 0.5)');
          break;
        case 'summerSparkles':
          p.y -= 0.55;
          if (p.y < -15) p.y = h + 15;
          this.drawStar4(ctx, p.x, p.y, p.size * 0.9, '#f59e0b', 0.45 + 0.35 * Math.sin(this.tick * 0.08 + p.phase));
          break;
        case 'dandelion':
          p.x += 0.95;
          p.y += Math.sin(this.tick * 0.03 + p.phase) * 0.4;
          if (p.x > w + 15) { p.x = -15; p.y = Math.random() * h; }
          ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
          ctx.beginPath();
          ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
          ctx.fill();
          break;
        case 'autumnLeaves':
        case 'crimsonLeaves': {
          const leafColors = this.motionKey === 'crimsonLeaves'
            ? ['rgba(185, 28, 28, 0.55)', 'rgba(217, 119, 6, 0.55)']
            : ['rgba(234, 88, 12, 0.55)', 'rgba(245, 158, 11, 0.55)'];
          p.x += Math.sin(this.tick * 0.03 + p.phase) * 0.9;
          p.y += 1.0;
          p.rot += p.vrot;
          if (p.y > h + 15) { p.y = -15; p.x = Math.random() * w; }
          this.drawPetal(ctx, p.x, p.y, p.size * 1.1, p.rot, leafColors[idx % 2]);
          break;
        }
        case 'deySnowTree':
        case 'bahmanSnow':
          p.x += 0.4;
          p.y += 1.3;
          if (p.y > h + 15) { p.y = -15; p.x = Math.random() * w; }
          ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 0.45, 0, Math.PI * 2);
          ctx.fill();
          break;
        case 'esfandSprouts':
          p.x += Math.sin(this.tick * 0.02 + p.phase) * 0.5;
          p.y += 0.6;
          p.rot += p.vrot;
          if (p.y > h + 15) { p.y = -15; p.x = Math.random() * w; }
          this.drawPetal(ctx, p.x, p.y, p.size, p.rot, 'rgba(34, 197, 94, 0.5)');
          break;
        default:
          this.drawStar4(ctx, p.x, p.y, p.size * 0.7, '#fbbf24', 0.5);
          break;
      }
    });
  }
}
