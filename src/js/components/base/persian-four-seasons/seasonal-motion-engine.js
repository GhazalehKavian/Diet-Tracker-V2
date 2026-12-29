/* =========================================================================
   SeasonalMotionEngine: موتور انیمیشن Canvas شفاف پشت محتوا
   ========================================================================= */
export class SeasonalMotionEngine {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.width = 400;
    this.height = 500;
    this.effect = 'blossom';
    this.subItem = null;
    this.particles = [];
    this.time = 0;
    this.rafId = null;

    this._onResize = () => this.resize();
    this.resize();
    window.addEventListener('resize', this._onResize);
    this.start();
  }

  resize() {
    if (!this.canvas || !this.canvas.parentElement) return;
    const rect = this.canvas.parentElement.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = Math.max(rect.width, 320);
    this.height = Math.max(rect.height, 420);
    this.canvas.width = Math.round(this.width * dpr);
    this.canvas.height = Math.round(this.height * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  setEffect(effect, subItem = null) {
    if (this.effect === effect && this.subItem === subItem) return;
    this.effect = effect;
    this.subItem = subItem;
    this.initParticles();
  }

  rand(min, max) {
    return Math.random() * (max - min) + min;
  }

  drawRoundedRectPath(ctx, x, y, w, h, r) {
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

  initParticles() {
    this.particles = [];
    const eff = this.effect;

    if (eff === 'blossom' || eff === 'nowruz') {
      for (let i = 0; i < 24; i++) {
        this.particles.push(this.createPetal('#f9a8d4', '#f472b6', true));
      }
      if (eff === 'nowruz' && this.subItem) {
        const count = this.subItem === 'colored_eggs' ? 9 : 6;
        for (let i = 0; i < count; i++) {
          this.particles.push({
            kind: 'haftsin',
            item: this.subItem,
            x: this.rand(38, this.width - 38),
            y: this.rand(55, this.height - 55),
            vx: this.rand(-0.35, 0.35),
            vy: this.rand(-0.18, 0.25),
            size: this.rand(24, 32),
            rot: this.rand(-0.28, 0.28),
            rotSpeed: this.rand(-0.006, 0.006),
            colorIdx: i % 7,
            phase: this.rand(0, Math.PI * 2),
          });
        }
      }
    } else if (eff === 'springRainFlowers') {
      for (let i = 0; i < 42; i++) {
        this.particles.push({
          kind: 'rain',
          x: this.rand(0, this.width),
          y: this.rand(0, this.height),
          len: this.rand(12, 22),
          speed: this.rand(4.2, 6.8),
          alpha: this.rand(0.25, 0.5),
        });
      }
      for (let i = 0; i < 16; i++) {
        this.particles.push(this.createPetal('#fde047', '#34d399', false));
      }
    } else if (eff === 'butterflies') {
      const colors = ['#0ea5e9', '#14b8a6', '#f472b6', '#f59e0b', '#a855f7'];
      for (let i = 0; i < 12; i++) {
        this.particles.push({
          kind: 'butterfly',
          x: this.rand(20, this.width - 20),
          y: this.rand(30, this.height - 30),
          vx: this.rand(-1.0, 1.0),
          vy: this.rand(-0.45, 0.45),
          size: this.rand(10, 15),
          color: colors[i % colors.length],
          phase: this.rand(0, Math.PI * 2),
        });
      }
    } else if (eff === 'goldenSparkle') {
      for (let i = 0; i < 36; i++) {
        this.particles.push({
          kind: 'sparkle',
          x: this.rand(0, this.width),
          y: this.rand(0, this.height),
          vx: this.rand(-0.45, 0.45),
          vy: this.rand(-0.35, 0.35),
          size: this.rand(2.5, 6),
          phase: this.rand(0, Math.PI * 2),
        });
      }
    } else if (eff === 'summerVacation') {
      const vacationItems = ['umbrella', 'sunglasses', 'icecream', 'starfish', 'beachball', 'shell'];
      for (let i = 0; i < 12; i++) {
        this.particles.push({
          kind: 'summer_item',
          item: vacationItems[i % vacationItems.length],
          x: this.rand(30, this.width - 30),
          y: this.rand(45, this.height - 65),
          vx: this.rand(-0.45, 0.45),
          vy: this.rand(-0.18, 0.18),
          size: this.rand(20, 26),
          rot: this.rand(-0.22, 0.22),
          rotSpeed: this.rand(-0.006, 0.006),
          phase: this.rand(0, Math.PI * 2),
        });
      }
    } else if (eff === 'dandelions') {
      for (let i = 0; i < 18; i++) {
        this.particles.push({
          kind: 'dandelion',
          x: this.rand(0, this.width),
          y: this.rand(0, this.height),
          vx: this.rand(0.55, 1.15),
          vy: this.rand(-0.22, 0.22),
          size: this.rand(8, 13),
          phase: this.rand(0, Math.PI * 2),
        });
      }
    } else if (eff === 'autumnLeaves' || eff === 'crimsonLeaves') {
      const colors = eff === 'crimsonLeaves'
        ? ['#dc2626', '#ef4444', '#ea580c', '#f59e0b']
        : ['#ea580c', '#f59e0b', '#e11d48', '#fb923c'];
      for (let i = 0; i < 24; i++) {
        this.particles.push({
          kind: 'leaf',
          x: this.rand(0, this.width),
          y: this.rand(0, this.height),
          vx: this.rand(0.3, 1.0),
          vy: this.rand(0.7, 1.5),
          size: this.rand(11, 18),
          rot: this.rand(0, Math.PI * 2),
          rotSpeed: this.rand(-0.03, 0.03),
          color: colors[i % colors.length],
          phase: this.rand(0, Math.PI * 2),
        });
      }
    } else if (eff === 'autumnRain') {
      for (let i = 0; i < 65; i++) {
        this.particles.push({
          kind: 'rain',
          x: this.rand(0, this.width),
          y: this.rand(0, this.height),
          len: this.rand(14, 24),
          speed: this.rand(4.5, 7.2),
          alpha: this.rand(0.28, 0.55),
        });
      }
    } else if (eff === 'snowXmas' || eff === 'blizzard') {
      const count = eff === 'blizzard' ? 78 : 54;
      for (let i = 0; i < count; i++) {
        this.particles.push({
          kind: 'snow',
          x: this.rand(0, this.width),
          y: this.rand(0, this.height),
          r: this.rand(1.6, 4.4),
          vx: eff === 'blizzard' ? this.rand(0.9, 2.2) : this.rand(-0.4, 0.5),
          vy: this.rand(0.7, 1.85),
          alpha: this.rand(0.55, 0.95),
        });
      }
    } else if (eff === 'sprout') {
      const colors = ['#22c55e', '#4ade80', '#38bdf8', '#86efac'];
      for (let i = 0; i < 24; i++) {
        this.particles.push(this.createPetal(colors[i % colors.length], '#0ea5e9', false));
      }
    } else if (eff === 'arbor_day') {
      const items = ['sapling', 'tree', 'watering_can'];
      for (let i = 0; i < 9; i++) {
        this.particles.push({
          kind: 'arbor_item',
          item: items[i % items.length],
          x: this.rand(36, this.width - 36),
          y: this.rand(65, this.height - 45),
          vx: this.rand(-0.18, 0.18),
          vy: this.rand(-0.1, 0.1),
          size: this.rand(24, 34),
          phase: this.rand(0, Math.PI * 2),
        });
      }
      for (let i = 0; i < 16; i++) {
        this.particles.push({
          kind: 'leaf',
          x: this.rand(0, this.width),
          y: this.rand(0, this.height),
          vx: this.rand(0.2, 0.7),
          vy: this.rand(0.55, 1.15),
          size: this.rand(10, 15),
          rot: this.rand(0, Math.PI * 2),
          rotSpeed: this.rand(-0.025, 0.025),
          color: i % 2 === 0 ? '#16a34a' : '#4ade80',
          phase: this.rand(0, Math.PI * 2),
        });
      }
    } else if (eff === 'sizdah') {
      for (let i = 0; i < 6; i++) {
        this.particles.push({
          kind: 'sabzeh_tied',
          x: this.rand(45, this.width - 45),
          y: this.rand(65, this.height - 55),
          vx: this.rand(-0.25, 0.25),
          size: this.rand(24, 30),
          phase: this.rand(0, Math.PI * 2),
        });
      }
      for (let i = 0; i < 8; i++) {
        this.particles.push({
          kind: 'butterfly',
          x: this.rand(20, this.width - 20),
          y: this.rand(30, this.height - 30),
          vx: this.rand(-0.85, 0.85),
          vy: this.rand(-0.45, 0.45),
          size: this.rand(10, 14),
          color: i % 2 === 0 ? '#ef4444' : '#22c55e',
          phase: this.rand(0, Math.PI * 2),
        });
      }
      for (let i = 0; i < 12; i++) {
        this.particles.push({
          kind: 'leaf',
          x: this.rand(0, this.width),
          y: this.rand(0, this.height),
          vx: this.rand(0.25, 0.8),
          vy: this.rand(0.55, 1.15),
          size: this.rand(11, 15),
          rot: this.rand(0, Math.PI * 2),
          rotSpeed: this.rand(-0.025, 0.025),
          color: '#16a34a',
          phase: this.rand(0, Math.PI * 2),
        });
      }
    } else if (eff === 'yalda') {
      const items = ['watermelon', 'pomegranate', 'seed', 'nuts', 'hafez'];
      for (let i = 0; i < 14; i++) {
        this.particles.push({
          kind: 'yalda_item',
          item: items[i % items.length],
          x: this.rand(32, this.width - 32),
          y: this.rand(45, this.height - 45),
          vx: this.rand(-0.3, 0.3),
          vy: this.rand(0.22, 0.52),
          size: this.rand(22, 30),
          rot: this.rand(-0.3, 0.3),
          rotSpeed: this.rand(-0.008, 0.008),
          phase: this.rand(0, Math.PI * 2),
        });
      }
      for (let i = 0; i < 24; i++) {
        this.particles.push({
          kind: 'star',
          x: this.rand(0, this.width),
          y: this.rand(0, this.height),
          size: this.rand(2, 4.5),
          phase: this.rand(0, Math.PI * 2),
        });
      }
    } else if (eff === 'newyear') {
      for (let i = 0; i < 48; i++) {
        this.particles.push({
          kind: 'snow',
          x: this.rand(0, this.width),
          y: this.rand(0, this.height),
          r: this.rand(1.5, 3.8),
          vx: this.rand(-0.35, 0.35),
          vy: this.rand(0.6, 1.5),
          alpha: this.rand(0.55, 0.95),
        });
      }
      const confettiColors = ['#f472b6', '#38bdf8', '#fde047', '#4ade80', '#c084fc', '#fb923c'];
      for (let i = 0; i < 26; i++) {
        this.particles.push({
          kind: 'confetti',
          x: this.rand(0, this.width),
          y: this.rand(0, this.height),
          w: this.rand(6, 10),
          h: this.rand(4, 7),
          vy: this.rand(0.9, 1.9),
          vx: this.rand(-0.6, 0.6),
          rot: this.rand(0, Math.PI * 2),
          rotSpeed: this.rand(-0.08, 0.08),
          color: confettiColors[i % confettiColors.length],
        });
      }
    } else if (eff === 'halloween') {
      const hItems = ['pumpkin', 'ghost', 'witch_hat', 'spider'];
      for (let i = 0; i < 12; i++) {
        this.particles.push({
          kind: 'halloween_item',
          item: hItems[i % hItems.length],
          x: this.rand(36, this.width - 36),
          y: this.rand(55, this.height - 45),
          vx: this.rand(-0.35, 0.35),
          vy: this.rand(-0.22, 0.22),
          size: this.rand(22, 30),
          phase: this.rand(0, Math.PI * 2),
        });
      }
      for (let i = 0; i < 8; i++) {
        this.particles.push({
          kind: 'bat',
          x: this.rand(0, this.width),
          y: this.rand(20, this.height - 60),
          vx: this.rand(0.85, 1.75) * (Math.random() > 0.5 ? 1 : -1),
          size: this.rand(12, 18),
          phase: this.rand(0, Math.PI * 2),
        });
      }
      for (let i = 0; i < 18; i++) {
        this.particles.push({
          kind: 'star',
          x: this.rand(0, this.width),
          y: this.rand(0, this.height * 0.6),
          size: this.rand(1.6, 3.2),
          phase: this.rand(0, Math.PI * 2),
        });
      }
    } else if (eff === 'womens_day') {
      const colors = ['#ec4899', '#d946ef', '#a855f7', '#f472b6'];
      for (let i = 0; i < 16; i++) {
        this.particles.push({
          kind: 'flower',
          x: this.rand(20, this.width - 20),
          y: this.rand(30, this.height - 30),
          vy: this.rand(0.25, 0.6),
          vx: this.rand(-0.25, 0.25),
          size: this.rand(13, 21),
          color: colors[i % colors.length],
          rot: this.rand(0, Math.PI * 2),
          rotSpeed: this.rand(-0.015, 0.015),
        });
      }
      for (let i = 0; i < 14; i++) {
        this.particles.push(this.createPetal('#f9a8d4', '#c084fc', false));
      }
    } else if (eff === 'mens_day') {
      const items = ['gift', 'tie', 'glasses', 'watch'];
      const dirs = [
        { vx: 0.75, vy: 0.1 },
        { vx: -0.75, vy: 0.1 },
        { vx: 0.12, vy: 0.65 },
        { vx: -0.12, vy: -0.65 },
      ];
      for (let i = 0; i < 16; i++) {
        const d = dirs[i % dirs.length];
        this.particles.push({
          kind: 'mens_item',
          item: items[i % items.length],
          x: this.rand(25, this.width - 25),
          y: this.rand(35, this.height - 35),
          vx: d.vx * this.rand(0.75, 1.2),
          vy: d.vy * this.rand(0.75, 1.2),
          size: this.rand(22, 29),
          rot: this.rand(-0.25, 0.25),
          phase: this.rand(0, Math.PI * 2),
        });
      }
      for (let i = 0; i < 16; i++) {
        this.particles.push({
          kind: 'sparkle',
          x: this.rand(0, this.width),
          y: this.rand(0, this.height),
          vx: this.rand(-0.4, 0.4),
          vy: this.rand(-0.3, 0.3),
          size: this.rand(2.5, 4.8),
          phase: this.rand(0, Math.PI * 2),
        });
      }
    } else if (eff === 'sepandarmazgan') {
      const heartColors = ['#ec4899', '#f43f5e', '#a855f7', '#fb7185', '#d946ef', '#f97316', '#38bdf8', '#e11d48'];
      for (let i = 0; i < 24; i++) {
        this.particles.push({
          kind: 'heart',
          x: this.rand(20, this.width - 20),
          y: this.rand(20, this.height - 20),
          vy: this.rand(-0.7, -0.3),
          vx: this.rand(-0.25, 0.25),
          size: this.rand(12, 22),
          color: heartColors[i % heartColors.length],
          outlined: i % 3 === 0,
          phase: this.rand(0, Math.PI * 2),
        });
      }
    } else if (eff === 'chaharshanbe') {
      for (let i = 0; i < 58; i++) {
        this.particles.push({
          kind: 'ember',
          x: this.width * 0.5 + this.rand(-70, 70),
          y: this.rand(this.height * 0.25, this.height - 25),
          vx: this.rand(-0.85, 0.85),
          vy: this.rand(-2.5, -1.0),
          r: this.rand(1.8, 5.2),
          color: Math.random() > 0.4 ? '#f97316' : (Math.random() > 0.5 ? '#facc15' : '#ef4444'),
          phase: this.rand(0, Math.PI * 2),
        });
      }
    }
  }

  createPetal(c1, c2, diagonal) {
    return {
      kind: 'petal',
      x: this.rand(-20, this.width + 20),
      y: this.rand(-20, this.height),
      vx: diagonal ? this.rand(0.75, 1.55) : this.rand(-0.4, 0.8),
      vy: diagonal ? this.rand(0.7, 1.35) : this.rand(0.6, 1.25),
      size: this.rand(7, 13),
      rot: this.rand(0, Math.PI * 2),
      rotSpeed: this.rand(-0.04, 0.04),
      color: Math.random() > 0.4 ? c1 : c2,
      phase: this.rand(0, Math.PI * 2),
    };
  }

  drawPetal(ctx, p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.fillStyle = p.color;
    ctx.globalAlpha = 0.78;
    ctx.beginPath();
    ctx.moveTo(0, -p.size);
    ctx.bezierCurveTo(p.size * 0.9, -p.size * 0.6, p.size * 0.8, p.size * 0.7, 0, p.size);
    ctx.bezierCurveTo(-p.size * 0.8, p.size * 0.7, -p.size * 0.9, -p.size * 0.6, 0, -p.size);
    ctx.fill();
    ctx.restore();
  }

  drawBackgroundXmasTree(ctx, isColorfulNewYear) {
    const cx = this.width * 0.5;
    const baseY = this.height * 0.92;
    const treeH = Math.min(this.height * 0.64, 305);
    const topY = baseY - treeH;
    const maxW = Math.min(this.width * 0.36, 138);

    ctx.save();

    ctx.fillStyle = isColorfulNewYear ? '#5c3a21' : '#784828';
    this.drawRoundedRectPath(ctx, cx - 12, baseY - 26, 24, 34, 4);
    ctx.fill();

    const tiers = [
      { yTop: topY + treeH * 0.0, yBot: topY + treeH * 0.34, w: maxW * 0.44, c: '#15803d' },
      { yTop: topY + treeH * 0.22, yBot: topY + treeH * 0.56, w: maxW * 0.66, c: '#166534' },
      { yTop: topY + treeH * 0.42, yBot: topY + treeH * 0.76, w: maxW * 0.86, c: '#14532d' },
      { yTop: topY + treeH * 0.62, yBot: topY + treeH * 0.92, w: maxW * 1.0, c: '#166534' },
    ];

    tiers.forEach((t) => {
      ctx.fillStyle = t.c;
      ctx.globalAlpha = isColorfulNewYear ? 0.85 : 0.72;
      ctx.beginPath();
      ctx.moveTo(cx, t.yTop);
      ctx.lineTo(cx + t.w, t.yBot);
      ctx.quadraticCurveTo(cx, t.yBot + 10, cx - t.w, t.yBot);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = 'rgba(255, 255, 255, 0.86)';
      ctx.beginPath();
      ctx.moveTo(cx, t.yTop);
      ctx.lineTo(cx + t.w * 0.52, t.yTop + (t.yBot - t.yTop) * 0.52);
      ctx.quadraticCurveTo(cx + t.w * 0.25, t.yTop + (t.yBot - t.yTop) * 0.4, cx, t.yTop + (t.yBot - t.yTop) * 0.5);
      ctx.quadraticCurveTo(cx - t.w * 0.25, t.yTop + (t.yBot - t.yTop) * 0.4, cx - t.w * 0.52, t.yTop + (t.yBot - t.yTop) * 0.52);
      ctx.closePath();
      ctx.fill();
    });

    ctx.globalAlpha = 0.85;
    ctx.strokeStyle = isColorfulNewYear ? '#fde047' : '#eab308';
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let i = 0; i <= 60; i++) {
      const tt = i / 60;
      const y = topY + 28 + tt * (treeH - 65);
      const span = maxW * tt * 0.82;
      const x = cx + Math.sin(tt * Math.PI * 5) * span;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    const lights = [
      { t: 0.24, s: -0.35, c: '#ef4444' },
      { t: 0.34, s: 0.42, c: '#38bdf8' },
      { t: 0.45, s: -0.52, c: '#facc15' },
      { t: 0.53, s: 0.25, c: '#f472b6' },
      { t: 0.64, s: -0.3, c: '#4ade80' },
      { t: 0.70, s: 0.58, c: '#ef4444' },
      { t: 0.80, s: -0.62, c: '#38bdf8' },
      { t: 0.83, s: 0.32, c: '#facc15' },
      { t: 0.86, s: -0.1, c: '#f472b6' },
    ];

    lights.forEach((l, idx) => {
      const lx = cx + maxW * l.t * l.s;
      const ly = topY + treeH * l.t;
      const pulse = 0.65 + 0.35 * Math.sin(this.time * 0.06 + idx * 1.3);
      ctx.fillStyle = l.c;
      ctx.globalAlpha = pulse;
      ctx.beginPath();
      ctx.arc(lx, ly, 5.2, 0, Math.PI * 2);
      ctx.fill();

      if (isColorfulNewYear) {
        ctx.globalAlpha = pulse * 0.35;
        ctx.beginPath();
        ctx.arc(lx, ly, 11, 0, Math.PI * 2);
        ctx.fill();
      }
    });

    ctx.globalAlpha = 0.98;
    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const angle = (i * Math.PI) / 4 - Math.PI / 2;
      const r = i % 2 === 0 ? 15 : 5;
      const sx = cx + Math.cos(angle) * r;
      const sy = (topY - 2) + Math.sin(angle) * r;
      if (i === 0) ctx.moveTo(sx, sy);
      else ctx.lineTo(sx, sy);
    }
    ctx.closePath();
    ctx.fill();

    ctx.restore();
  }

  drawNewYearSkyGlow(ctx) {
    const orbs = [
      { x: 0.2, y: 0.22, r: 120, c: 'rgba(244,114,182,0.24)' },
      { x: 0.8, y: 0.28, r: 135, c: 'rgba(56,189,248,0.24)' },
      { x: 0.5, y: 0.16, r: 110, c: 'rgba(250,204,21,0.18)' },
      { x: 0.25, y: 0.72, r: 120, c: 'rgba(168,85,247,0.22)' },
    ];
    orbs.forEach((o, i) => {
      const gx = o.x * this.width + Math.sin(this.time * 0.015 + i) * 14;
      const gy = o.y * this.height + Math.cos(this.time * 0.015 + i) * 10;
      const grad = ctx.createRadialGradient(gx, gy, 10, gx, gy, o.r);
      grad.addColorStop(0, o.c);
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(gx, gy, o.r, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  drawBonfire(ctx) {
    const cx = this.width * 0.5;
    const baseY = this.height - 26;
    const sway = Math.sin(this.time * 0.14) * 9;
    const flicker = Math.sin(this.time * 0.28) * 6;

    ctx.save();

    const glow = ctx.createRadialGradient(cx, baseY - 45, 12, cx, baseY - 45, 155 + flicker);
    glow.addColorStop(0, 'rgba(249, 115, 22, 0.42)');
    glow.addColorStop(0.5, 'rgba(239, 68, 68, 0.18)');
    glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(cx, baseY - 45, 155 + flicker, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#ea580c';
    ctx.beginPath();
    ctx.moveTo(cx - 56, baseY);
    ctx.quadraticCurveTo(cx - 64, baseY - 58, cx + sway, baseY - 135 - flicker);
    ctx.quadraticCurveTo(cx + 64, baseY - 58, cx + 56, baseY);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#f97316';
    ctx.beginPath();
    ctx.moveTo(cx - 40, baseY);
    ctx.quadraticCurveTo(cx - 44, baseY - 48, cx - sway * 0.6, baseY - 102 - flicker * 0.8);
    ctx.quadraticCurveTo(cx + 44, baseY - 48, cx + 40, baseY);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    ctx.moveTo(cx - 24, baseY);
    ctx.quadraticCurveTo(cx - 22, baseY - 34, cx + sway * 0.4, baseY - 72 - flicker * 0.5);
    ctx.quadraticCurveTo(cx + 22, baseY - 34, cx + 24, baseY);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#5c2d16';
    ctx.save();
    ctx.translate(cx, baseY + 4);
    ctx.rotate(0.26);
    this.drawRoundedRectPath(ctx, -64, -7, 128, 14, 6);
    ctx.fill();
    ctx.restore();

    ctx.fillStyle = '#3f1f10';
    ctx.save();
    ctx.translate(cx, baseY + 4);
    ctx.rotate(-0.26);
    this.drawRoundedRectPath(ctx, -64, -7, 128, 14, 6);
    ctx.fill();
    ctx.restore();

    ctx.restore();
  }

  drawHalloweenBackground(ctx) {
    ctx.save();
    ctx.fillStyle = '#fef08a';
    ctx.globalAlpha = 0.85;
    ctx.beginPath();
    ctx.arc(52, 48, 24, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#1a0b2e';
    ctx.beginPath();
    ctx.arc(62, 42, 21, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = 'rgba(255,255,255,0.22)';
    ctx.lineWidth = 1.2;
    const wx = this.width;
    const wy = 0;
    for (let r = 24; r <= 96; r += 24) {
      ctx.beginPath();
      ctx.arc(wx, wy, r, Math.PI * 0.5, Math.PI);
      ctx.stroke();
    }
    for (let i = 0; i <= 4; i++) {
      const ang = Math.PI * 0.5 + (i * Math.PI * 0.5) / 4;
      ctx.beginPath();
      ctx.moveTo(wx, wy);
      ctx.lineTo(wx + Math.cos(ang) * 100, wy + Math.sin(ang) * 100);
      ctx.stroke();
    }
    ctx.restore();
  }

  drawHalloweenItem(ctx, p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    const s = p.size;

    if (p.item === 'pumpkin') {
      ctx.fillStyle = '#f97316';
      ctx.beginPath();
      ctx.ellipse(0, 0, s * 0.5, s * 0.4, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#15803d';
      ctx.fillRect(-3, -s * 0.54, 6, 8);
      ctx.fillStyle = '#fef08a';
      ctx.beginPath();
      ctx.moveTo(-7, -3); ctx.lineTo(-3, -7); ctx.lineTo(-1, -1); ctx.fill();
      ctx.beginPath();
      ctx.moveTo(7, -3); ctx.lineTo(3, -7); ctx.lineTo(1, -1); ctx.fill();
      ctx.fillRect(-7, 5, 14, 3);
    } else if (p.item === 'ghost') {
      ctx.fillStyle = 'rgba(255,255,255,0.88)';
      ctx.beginPath();
      ctx.arc(0, -s * 0.12, s * 0.36, Math.PI, 0);
      ctx.lineTo(s * 0.36, s * 0.38);
      ctx.lineTo(s * 0.15, s * 0.25);
      ctx.lineTo(0, s * 0.4);
      ctx.lineTo(-s * 0.15, s * 0.25);
      ctx.lineTo(-s * 0.36, s * 0.38);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.arc(-5, -4, 2.5, 0, Math.PI * 2);
      ctx.arc(5, -4, 2.5, 0, Math.PI * 2);
      ctx.fill();
    } else if (p.item === 'witch_hat') {
      ctx.fillStyle = '#581c87';
      ctx.beginPath();
      ctx.ellipse(0, s * 0.24, s * 0.55, s * 0.14, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(-s * 0.28, s * 0.22);
      ctx.lineTo(4, -s * 0.52);
      ctx.lineTo(s * 0.28, s * 0.22);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#f97316';
      ctx.fillRect(-s * 0.24, s * 0.08, s * 0.48, 5);
    } else if (p.item === 'spider') {
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 1.6;
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.arc(0, 0, s * 0.24, 0, Math.PI * 2);
      ctx.fill();
      for (let j = -1; j <= 1; j++) {
        ctx.beginPath();
        ctx.moveTo(-s * 0.2, j * 4);
        ctx.lineTo(-s * 0.5, j * 8 - 2);
        ctx.moveTo(s * 0.2, j * 4);
        ctx.lineTo(s * 0.5, j * 8 - 2);
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  drawArborItem(ctx, p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    const s = p.size;

    if (p.item === 'tree') {
      ctx.fillStyle = '#78350f';
      ctx.fillRect(-3.5, 2, 7, s * 0.42);
      ctx.fillStyle = '#15803d';
      ctx.beginPath();
      ctx.arc(0, -s * 0.12, s * 0.36, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#22c55e';
      ctx.beginPath();
      ctx.arc(-8, -2, s * 0.24, 0, Math.PI * 2);
      ctx.arc(8, -4, s * 0.22, 0, Math.PI * 2);
      ctx.fill();
    } else if (p.item === 'sapling') {
      ctx.strokeStyle = '#15803d';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(0, s * 0.38);
      ctx.lineTo(0, -s * 0.28);
      ctx.stroke();
      ctx.fillStyle = '#4ade80';
      ctx.beginPath();
      ctx.ellipse(-9, -s * 0.1, 10, 5.5, -0.5, 0, Math.PI * 2);
      ctx.ellipse(9, -s * 0.18, 10, 5.5, 0.5, 0, Math.PI * 2);
      ctx.fill();
    } else if (p.item === 'watering_can') {
      ctx.fillStyle = '#0284c7';
      this.drawRoundedRectPath(ctx, -s * 0.3, -s * 0.15, s * 0.6, s * 0.45, 6);
      ctx.fill();
      ctx.strokeStyle = '#0369a1';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(s * 0.28, s * 0.12);
      ctx.lineTo(s * 0.58, -s * 0.12);
      ctx.stroke();
    }
    ctx.restore();
  }

  drawHeart(ctx, x, y, size, color, outlined) {
    ctx.save();
    ctx.translate(x, y);
    ctx.beginPath();
    const s = size * 0.55;
    ctx.moveTo(0, s * 0.4);
    ctx.bezierCurveTo(s, -s * 0.55, s * 1.45, s * 0.4, 0, s * 1.35);
    ctx.bezierCurveTo(-s * 1.45, s * 0.4, -s, -s * 0.55, 0, s * 0.4);
    ctx.closePath();
    if (outlined) {
      ctx.strokeStyle = color;
      ctx.lineWidth = 2.4;
      ctx.stroke();
    } else {
      ctx.fillStyle = color;
      ctx.fill();
    }
    ctx.restore();
  }

  drawHaftSinItem(ctx, p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot + Math.sin(this.time * 0.03 + p.phase) * 0.06);
    const s = p.size;

    if (p.item === 'apple_hyacinth') {
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(0, 2, s * 0.44, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#16a34a';
      ctx.beginPath();
      ctx.ellipse(5, -s * 0.44, 6, 3, -0.5, 0, Math.PI * 2);
      ctx.fill();
    } else if (p.item === 'sumac_jasmine') {
      ctx.fillStyle = '#991b1b';
      ctx.beginPath();
      ctx.arc(0, 0, s * 0.42, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fef9c3';
      for (let i = 0; i < 5; i++) {
        const a = (i * Math.PI * 2) / 5;
        ctx.beginPath();
        ctx.arc(Math.cos(a) * 6, Math.sin(a) * 6, 4.5, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (p.item === 'samanu_maryam') {
      ctx.fillStyle = '#b45309';
      this.drawRoundedRectPath(ctx, -s * 0.45, -s * 0.1, s * 0.9, s * 0.45, 8);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(s * 0.35, -s * 0.25, 6, 0, Math.PI * 2);
      ctx.fill();
    } else if (p.item === 'senjed') {
      ctx.fillStyle = '#a16207';
      ctx.beginPath();
      ctx.ellipse(0, 0, s * 0.42, s * 0.32, 0.3, 0, Math.PI * 2);
      ctx.fill();
    } else if (p.item === 'sabzeh') {
      ctx.strokeStyle = '#16a34a';
      ctx.lineWidth = 3;
      for (let i = -3; i <= 3; i++) {
        ctx.beginPath();
        ctx.moveTo(i * 3, s * 0.35);
        ctx.quadraticCurveTo(i * 5, 0, i * 4, -s * 0.45);
        ctx.stroke();
      }
    } else if (p.item === 'coin') {
      ctx.fillStyle = '#eab308';
      ctx.strokeStyle = '#a16207';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(-6, 5, s * 0.32, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#fde047';
      ctx.beginPath();
      ctx.arc(6, -4, s * 0.34, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
      ctx.strokeStyle = '#ca8a04';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(6, -4, s * 0.2, 0, Math.PI * 2);
      ctx.stroke();
    } else if (p.item === 'vinegar') {
      ctx.fillStyle = '#b91c1c';
      this.drawRoundedRectPath(ctx, -s * 0.3, -s * 0.14, s * 0.6, s * 0.66, 9);
      ctx.fill();
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(-s * 0.11, -s * 0.44, s * 0.22, s * 0.32);
      ctx.fillStyle = '#a16207';
      this.drawRoundedRectPath(ctx, -s * 0.13, -s * 0.52, s * 0.26, s * 0.1, 2);
      ctx.fill();
      ctx.fillStyle = '#fef3c7';
      this.drawRoundedRectPath(ctx, -s * 0.22, s * 0.06, s * 0.44, s * 0.24, 3);
      ctx.fill();
    } else if (p.item === 'garlic') {
      ctx.fillStyle = '#f8fafc';
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.ellipse(-s * 0.15, 2, s * 0.22, s * 0.34, -0.2, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(s * 0.15, 2, s * 0.22, s * 0.34, 0.2, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(0, 3, s * 0.2, s * 0.38, 0, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
      ctx.strokeStyle = '#cbd5e1';
      ctx.beginPath();
      ctx.moveTo(0, -s * 0.34); ctx.lineTo(0, -s * 0.56); ctx.stroke();
      ctx.strokeStyle = '#94a3b8';
      for (let r = -2; r <= 2; r++) {
        ctx.beginPath();
        ctx.moveTo(r * 3, s * 0.4); ctx.lineTo(r * 5, s * 0.54); ctx.stroke();
      }
    } else if (p.item === 'mirror') {
      ctx.fillStyle = '#bae6fd';
      ctx.strokeStyle = '#d97706';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.ellipse(0, -2, s * 0.34, s * 0.46, 0, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
      ctx.strokeStyle = 'rgba(255,255,255,0.85)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-s * 0.14, -s * 0.22);
      ctx.lineTo(s * 0.1, -s * 0.36);
      ctx.moveTo(-s * 0.18, 0);
      ctx.lineTo(s * 0.14, -s * 0.18);
      ctx.stroke();
      ctx.fillStyle = '#b45309';
      this.drawRoundedRectPath(ctx, -s * 0.24, s * 0.4, s * 0.48, s * 0.14, 4);
      ctx.fill();
    } else if (p.item === 'colored_eggs') {
      const eggColors = ['#ef4444', '#f59e0b', '#10b981', '#0ea5e9', '#8b5cf6', '#ec4899', '#14b8a6'];
      ctx.fillStyle = eggColors[p.colorIdx % eggColors.length];
      ctx.beginPath();
      ctx.ellipse(0, 0, s * 0.36, s * 0.48, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(-s * 0.34, 0); ctx.lineTo(s * 0.34, 0); ctx.stroke();
      ctx.fillStyle = '#fde047';
      ctx.beginPath();
      ctx.arc(-s * 0.14, -s * 0.2, 2.3, 0, Math.PI * 2);
      ctx.arc(s * 0.14, s * 0.2, 2.3, 0, Math.PI * 2);
      ctx.fill();
    } else if (p.item === 'goldfish') {
      ctx.fillStyle = '#f97316';
      ctx.beginPath();
      ctx.ellipse(0, 0, s * 0.45, s * 0.26, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(-s * 0.42, 0);
      ctx.lineTo(-s * 0.72, -s * 0.22);
      ctx.lineTo(-s * 0.72, s * 0.22);
      ctx.closePath();
      ctx.fill();
    } else if (p.item === 'candle_flower') {
      ctx.fillStyle = '#fef3c7';
      ctx.strokeStyle = '#d97706';
      ctx.lineWidth = 1.4;
      this.drawRoundedRectPath(ctx, -10, -s * 0.08, 12, s * 0.56, 3);
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#f97316';
      ctx.beginPath();
      ctx.ellipse(-4, -s * 0.28, 5, 9, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fef08a';
      ctx.beginPath();
      ctx.ellipse(-4, -s * 0.26, 2.5, 5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ec4899';
      for (let k = 0; k < 5; k++) {
        const a = (k * Math.PI * 2) / 5;
        ctx.beginPath();
        ctx.arc(9 + Math.cos(a) * 5, s * 0.26 + Math.sin(a) * 5, 3.8, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = '#fde047';
      ctx.beginPath();
      ctx.arc(9, s * 0.26, 2.8, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  drawYaldaItem(ctx, p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    const s = p.size;

    if (p.item === 'watermelon') {
      ctx.fillStyle = '#16a34a';
      ctx.beginPath();
      ctx.arc(0, 0, s * 0.56, 0, Math.PI);
      ctx.fill();
      ctx.fillStyle = '#f43f5e';
      ctx.beginPath();
      ctx.arc(0, 0, s * 0.46, 0, Math.PI);
      ctx.fill();
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.arc(-5, 6, 1.8, 0, Math.PI * 2);
      ctx.arc(5, 6, 1.8, 0, Math.PI * 2);
      ctx.fill();
    } else if (p.item === 'pomegranate') {
      ctx.fillStyle = '#be123c';
      ctx.beginPath();
      ctx.arc(0, 2, s * 0.44, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(-6, -s * 0.35);
      ctx.lineTo(-3, -s * 0.58);
      ctx.lineTo(0, -s * 0.42);
      ctx.lineTo(3, -s * 0.58);
      ctx.lineTo(6, -s * 0.35);
      ctx.closePath();
      ctx.fill();
    } else if (p.item === 'seed') {
      ctx.fillStyle = '#e11d48';
      ctx.beginPath();
      ctx.ellipse(0, 0, 5, 7, 0.4, 0, Math.PI * 2);
      ctx.fill();
    } else if (p.item === 'nuts') {
      ctx.fillStyle = '#d97706';
      ctx.beginPath();
      ctx.ellipse(-5, 0, 7, 4.5, -0.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#84cc16';
      ctx.beginPath();
      ctx.ellipse(6, 2, 5.5, 4, 0.5, 0, Math.PI * 2);
      ctx.fill();
    } else if (p.item === 'hafez') {
      ctx.fillStyle = '#7f1d1d';
      this.drawRoundedRectPath(ctx, -s * 0.36, -s * 0.46, s * 0.72, s * 0.92, 4);
      ctx.fill();
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 2;
      this.drawRoundedRectPath(ctx, -s * 0.28, -s * 0.36, s * 0.56, s * 0.72, 2);
      ctx.stroke();
    }

    ctx.restore();
  }

  drawMensItem(ctx, p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    const s = p.size;

    if (p.item === 'gift') {
      ctx.fillStyle = '#2563eb';
      this.drawRoundedRectPath(ctx, -s * 0.42, -s * 0.32, s * 0.84, s * 0.72, 5);
      ctx.fill();
      ctx.fillStyle = '#facc15';
      ctx.fillRect(-3, -s * 0.32, 6, s * 0.72);
      ctx.fillRect(-s * 0.42, -3, s * 0.84, 6);
    } else if (p.item === 'tie') {
      ctx.fillStyle = '#1e293b';
      ctx.beginPath();
      ctx.moveTo(-4, -s * 0.42);
      ctx.lineTo(4, -s * 0.42);
      ctx.lineTo(8, s * 0.2);
      ctx.lineTo(0, s * 0.48);
      ctx.lineTo(-8, s * 0.2);
      ctx.closePath();
      ctx.fill();
    } else if (p.item === 'glasses') {
      ctx.fillStyle = '#0f172a';
      this.drawRoundedRectPath(ctx, -s * 0.52, -s * 0.16, s * 0.44, s * 0.3, 4);
      ctx.fill();
      this.drawRoundedRectPath(ctx, s * 0.08, -s * 0.16, s * 0.44, s * 0.3, 4);
      ctx.fill();
      ctx.fillRect(-s * 0.08, -2, s * 0.16, 4);
    } else if (p.item === 'watch') {
      ctx.fillStyle = '#475569';
      ctx.fillRect(-4, -s * 0.52, 8, s * 1.04);
      ctx.fillStyle = '#e2e8f0';
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(0, 0, s * 0.28, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
    }

    ctx.restore();
  }

  drawSummerBackground(ctx) {
    const sunX = 28;
    const sunY = 26;
    const pulse = 1 + 0.06 * Math.sin(this.time * 0.03);
    ctx.save();
    const sunGlow = ctx.createRadialGradient(sunX, sunY, 10, sunX, sunY, 155 * pulse);
    sunGlow.addColorStop(0, 'rgba(251, 191, 36, 0.38)');
    sunGlow.addColorStop(0.45, 'rgba(253, 224, 71, 0.18)');
    sunGlow.addColorStop(1, 'rgba(253, 224, 71, 0)');
    ctx.fillStyle = sunGlow;
    ctx.beginPath();
    ctx.arc(sunX, sunY, 155 * pulse, 0, Math.PI * 2);
    ctx.fill();

    ctx.translate(sunX, sunY);
    ctx.rotate(this.time * 0.0025);
    ctx.strokeStyle = 'rgba(245, 158, 11, 0.16)';
    ctx.lineWidth = 8;
    for (let i = 0; i < 8; i++) {
      const ang = (i * Math.PI) / 4;
      ctx.beginPath();
      ctx.moveTo(Math.cos(ang) * 28, Math.sin(ang) * 28);
      ctx.lineTo(Math.cos(ang) * 140, Math.sin(ang) * 140);
      ctx.stroke();
    }
    ctx.restore();

    ctx.save();
    for (let w = 0; w < 2; w++) {
      ctx.beginPath();
      const baseY = this.height - 22 - w * 12;
      ctx.moveTo(0, this.height);
      for (let x = 0; x <= this.width; x += 12) {
        const y = baseY + Math.sin(x * 0.025 + this.time * 0.04 + w * 2) * 5.5;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(this.width, this.height);
      ctx.closePath();
      ctx.fillStyle = w === 0 ? 'rgba(14, 165, 233, 0.16)' : 'rgba(56, 189, 248, 0.12)';
      ctx.fill();
    }
    ctx.restore();
  }

  drawSummerItem(ctx, p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot + Math.sin(this.time * 0.025 + p.phase) * 0.08);
    const s = p.size;

    if (p.item === 'umbrella') {
      ctx.strokeStyle = '#92400e';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(0, -s * 0.25); ctx.lineTo(0, s * 0.58); ctx.stroke();
      ctx.fillStyle = '#f97316';
      ctx.beginPath();
      ctx.arc(0, 0, s * 0.52, Math.PI, 0); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#fef08a';
      ctx.beginPath();
      ctx.moveTo(0, -s * 0.52);
      ctx.arc(0, 0, s * 0.52, Math.PI * 1.32, Math.PI * 1.68);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#0ea5e9';
      ctx.beginPath();
      ctx.moveTo(0, -s * 0.52);
      ctx.arc(0, 0, s * 0.52, Math.PI * 1.68, Math.PI * 2);
      ctx.closePath(); ctx.fill();
    } else if (p.item === 'sunglasses') {
      ctx.fillStyle = '#0f172a';
      ctx.strokeStyle = '#f97316';
      ctx.lineWidth = 2;
      this.drawRoundedRectPath(ctx, -s * 0.58, -s * 0.2, s * 0.48, s * 0.34, 6);
      ctx.fill(); ctx.stroke();
      this.drawRoundedRectPath(ctx, s * 0.1, -s * 0.2, s * 0.48, s * 0.34, 6);
      ctx.fill(); ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-s * 0.1, -s * 0.04); ctx.lineTo(s * 0.1, -s * 0.04); ctx.stroke();
    } else if (p.item === 'icecream') {
      ctx.fillStyle = '#d97706';
      ctx.beginPath();
      ctx.moveTo(-s * 0.28, 0); ctx.lineTo(s * 0.28, 0); ctx.lineTo(0, s * 0.62);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#fb7185';
      ctx.beginPath();
      ctx.arc(0, -s * 0.14, s * 0.32, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fef08a';
      ctx.beginPath();
      ctx.arc(0, -s * 0.38, s * 0.2, 0, Math.PI * 2); ctx.fill();
    } else if (p.item === 'starfish') {
      ctx.fillStyle = '#f97316';
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const r = i % 2 === 0 ? s * 0.5 : s * 0.2;
        const ang = (i * Math.PI) / 5 - Math.PI / 2;
        const x = Math.cos(ang) * r;
        const y = Math.sin(ang) * r;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath(); ctx.fill();
    } else if (p.item === 'beachball') {
      const r = s * 0.42;
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill();
      const slices = ['#ef4444', '#38bdf8', '#facc15'];
      for (let i = 0; i < 3; i++) {
        ctx.fillStyle = slices[i];
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.arc(0, 0, r, (i * Math.PI * 2) / 3, (i * Math.PI * 2) / 3 + Math.PI / 3);
        ctx.closePath(); ctx.fill();
      }
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.arc(0, 0, r * 0.2, 0, Math.PI * 2); ctx.fill();
    } else if (p.item === 'shell') {
      ctx.fillStyle = '#fda4af';
      ctx.beginPath();
      ctx.arc(0, s * 0.1, s * 0.42, Math.PI, 0);
      ctx.lineTo(0, s * 0.42);
      ctx.closePath(); ctx.fill();
    }
    ctx.restore();
  }

  updateAndDraw() {
    const ctx = this.ctx;
    this.time += 1;
    ctx.clearRect(0, 0, this.width, this.height);

    if (this.effect === 'snowXmas') {
      this.drawBackgroundXmasTree(ctx, false);
    } else if (this.effect === 'newyear') {
      this.drawNewYearSkyGlow(ctx);
      this.drawBackgroundXmasTree(ctx, true);
    } else if (this.effect === 'summerVacation') {
      this.drawSummerBackground(ctx);
    } else if (this.effect === 'halloween') {
      this.drawHalloweenBackground(ctx);
    } else if (this.effect === 'chaharshanbe') {
      this.drawBonfire(ctx);
    }

    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];

      if (p.kind === 'petal') {
        p.x += p.vx + Math.sin(this.time * 0.03 + p.phase) * 0.35;
        p.y += p.vy;
        p.rot += p.rotSpeed;
        if (p.y > this.height + 20 || p.x > this.width + 25) {
          p.y = -15;
          p.x = this.rand(-20, this.width * 0.9);
        }
        this.drawPetal(ctx, p);
      } else if (p.kind === 'rain') {
        p.y += p.speed;
        p.x += 0.6;
        if (p.y > this.height + 25) {
          p.y = -20;
          p.x = this.rand(-10, this.width);
        }
        ctx.strokeStyle = this.effect === 'springRainFlowers'
          ? `rgba(16, 185, 129, ${p.alpha})`
          : `rgba(71, 85, 105, ${p.alpha})`;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p.x - 2, p.y - p.len);
        ctx.stroke();
      } else if (p.kind === 'snow') {
        p.x += p.vx + Math.sin(this.time * 0.02 + p.r) * 0.25;
        p.y += p.vy;
        if (p.y > this.height + 10) {
          p.y = -10;
          p.x = this.rand(0, this.width);
        }
        if (p.x > this.width + 10) p.x = -10;
        ctx.fillStyle = `rgba(255, 255, 255, ${p.alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.kind === 'butterfly') {
        p.x += p.vx + Math.sin(this.time * 0.04 + p.phase) * 0.6;
        p.y += p.vy + Math.cos(this.time * 0.03 + p.phase) * 0.5;
        if (p.x < 15 || p.x > this.width - 15) p.vx *= -1;
        if (p.y < 15 || p.y > this.height - 15) p.vy *= -1;
        const wing = Math.abs(Math.sin(this.time * 0.22 + p.phase)) * p.size;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = 0.78;
        ctx.beginPath();
        ctx.ellipse(-wing * 0.55, 0, wing * 0.6, p.size * 0.45, -0.3, 0, Math.PI * 2);
        ctx.ellipse(wing * 0.55, 0, wing * 0.6, p.size * 0.45, 0.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else if (p.kind === 'sparkle') {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < -10) p.x = this.width + 10;
        if (p.x > this.width + 10) p.x = -10;
        if (p.y < -10) p.y = this.height + 10;
        if (p.y > this.height + 10) p.y = -10;
        const a = 0.45 + 0.5 * Math.sin(this.time * 0.08 + p.phase);
        ctx.fillStyle = `rgba(245, 158, 11, ${a})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.kind === 'summer_item') {
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.rotSpeed;
        if (p.x < 24 || p.x > this.width - 24) p.vx *= -1;
        if (p.y < 36 || p.y > this.height - 50) p.vy *= -1;
        ctx.globalAlpha = 0.76;
        this.drawSummerItem(ctx, p);
        ctx.globalAlpha = 1;
      } else if (p.kind === 'dandelion') {
        p.x += p.vx;
        p.y += Math.sin(this.time * 0.03 + p.phase) * 0.55;
        if (p.x > this.width + 20) {
          p.x = -20;
          p.y = this.rand(20, this.height - 20);
        }
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.strokeStyle = 'rgba(180, 83, 9, 0.45)';
        ctx.lineWidth = 1;
        for (let k = 0; k < 8; k++) {
          const ang = (k * Math.PI) / 4;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(Math.cos(ang) * p.size, Math.sin(ang) * p.size);
          ctx.stroke();
        }
        ctx.restore();
      } else if (p.kind === 'leaf') {
        p.x += p.vx + Math.sin(this.time * 0.03 + p.phase) * 0.45;
        p.y += p.vy;
        p.rot += p.rotSpeed;
        if (p.y > this.height + 20) {
          p.y = -20;
          p.x = this.rand(0, this.width);
        }
        this.drawPetal(ctx, p);
      } else if (p.kind === 'haftsin') {
        p.x += p.vx;
        p.y += p.vy + Math.sin(this.time * 0.03 + p.phase) * 0.25;
        if (p.x < 30 || p.x > this.width - 30) p.vx *= -1;
        if (p.y < 40 || p.y > this.height - 40) p.vy *= -1;
        ctx.globalAlpha = 0.8;
        this.drawHaftSinItem(ctx, p);
        ctx.globalAlpha = 1;
      } else if (p.kind === 'arbor_item') {
        p.x += p.vx;
        p.y += Math.sin(this.time * 0.025 + p.phase) * 0.2;
        if (p.x < 30 || p.x > this.width - 30) p.vx *= -1;
        ctx.globalAlpha = 0.78;
        this.drawArborItem(ctx, p);
        ctx.globalAlpha = 1;
      } else if (p.kind === 'sabzeh_tied') {
        p.x += p.vx;
        p.y += Math.sin(this.time * 0.03 + p.phase) * 0.25;
        if (p.x < 35 || p.x > this.width - 35) p.vx *= -1;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.strokeStyle = '#16a34a';
        ctx.lineWidth = 3.2;
        for (let j = -2; j <= 2; j++) {
          ctx.beginPath();
          ctx.moveTo(j * 4, p.size * 0.45);
          ctx.quadraticCurveTo(j * 2, 0, j * 5, -p.size * 0.45);
          ctx.stroke();
        }
        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(-12, 0); ctx.lineTo(12, 0); ctx.stroke();
        ctx.restore();
      } else if (p.kind === 'yalda_item') {
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.rotSpeed;
        if (p.y > this.height + 30) {
          p.y = -25;
          p.x = this.rand(30, this.width - 30);
        }
        ctx.globalAlpha = 0.82;
        this.drawYaldaItem(ctx, p);
        ctx.globalAlpha = 1;
      } else if (p.kind === 'star') {
        const a = 0.35 + 0.65 * Math.sin(this.time * 0.06 + p.phase);
        ctx.fillStyle = `rgba(253, 224, 71, ${a})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.kind === 'confetti') {
        p.y += p.vy;
        p.x += p.vx;
        p.rot += p.rotSpeed;
        if (p.y > this.height + 15) {
          p.y = -15;
          p.x = this.rand(0, this.width);
        }
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      } else if (p.kind === 'halloween_item') {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 30 || p.x > this.width - 30) p.vx *= -1;
        if (p.y < 45 || p.y > this.height - 40) p.vy *= -1;
        ctx.globalAlpha = 0.85;
        this.drawHalloweenItem(ctx, p);
        ctx.globalAlpha = 1;
      } else if (p.kind === 'bat') {
        p.x += p.vx;
        p.y += Math.sin(this.time * 0.08 + p.phase) * 0.6;
        if (p.x > this.width + 25) p.x = -25;
        if (p.x < -25) p.x = this.width + 25;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.fillStyle = '#0f172a';
        const f = Math.sin(this.time * 0.3 + p.phase) * 5;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(-p.size, -6 + f);
        ctx.lineTo(-p.size * 0.4, 5);
        ctx.lineTo(0, 2);
        ctx.lineTo(p.size * 0.4, 5);
        ctx.lineTo(p.size, -6 + f);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      } else if (p.kind === 'flower') {
        p.y += p.vy;
        p.x += p.vx;
        p.rot += p.rotSpeed;
        if (p.y > this.height + 25) {
          p.y = -20;
          p.x = this.rand(20, this.width - 20);
        }
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = 0.72;
        for (let k = 0; k < 5; k++) {
          const a = (k * Math.PI * 2) / 5;
          ctx.beginPath();
          ctx.arc(Math.cos(a) * p.size * 0.42, Math.sin(a) * p.size * 0.42, p.size * 0.32, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = '#fde047';
        ctx.beginPath();
        ctx.arc(0, 0, p.size * 0.22, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else if (p.kind === 'mens_item') {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x > this.width + 30) p.x = -30;
        if (p.x < -30) p.x = this.width + 30;
        if (p.y > this.height + 30) p.y = -30;
        if (p.y < -30) p.y = this.height + 30;
        ctx.globalAlpha = 0.72;
        this.drawMensItem(ctx, p);
        ctx.globalAlpha = 1;
      } else if (p.kind === 'heart') {
        p.y += p.vy;
        p.x += Math.sin(this.time * 0.03 + p.phase) * 0.4;
        if (p.y < -30) {
          p.y = this.height + 30;
          p.x = this.rand(20, this.width - 20);
        }
        const beat = 1 + 0.12 * Math.sin(this.time * 0.1 + p.phase);
        this.drawHeart(ctx, p.x, p.y, p.size * beat, p.color, p.outlined);
      } else if (p.kind === 'ember') {
        p.y += p.vy;
        p.x += p.vx + Math.sin(this.time * 0.08 + p.phase) * 0.55;
        if (p.y < -15) {
          p.y = this.height - 40;
          p.x = this.width * 0.5 + this.rand(-45, 45);
        }
        ctx.fillStyle = p.color;
        ctx.globalAlpha = 0.88;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }
    }
  }

  start() {
    if (this.rafId) return;
    const loop = () => {
      this.updateAndDraw();
      this.rafId = requestAnimationFrame(loop);
    };
    this.rafId = requestAnimationFrame(loop);
  }

  stop() {
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    window.removeEventListener('resize', this._onResize);
  }
}
