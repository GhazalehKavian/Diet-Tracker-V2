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
    this.fireworks = [];
    this.fireworkSparks = [];
    this.groundLeaves = [];
    this.bikeX = this.width + 130;
    this.bikeWheelAngle = 0;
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
    this.fireworks = [];
    this.fireworkSparks = [];
    this.groundLeaves = [];
    const eff = this.effect;

    if (eff === 'blossom' || eff === 'nowruz') {
      const petalCount = this.subItem === 'haftsin_full' ? 14 : 22;
      const blossomPalettes = [
        { stroke: '#ec4899', vein: '#f472b6', stamen: '#db2777', fill: '#fff1f2' },
        { stroke: '#f43f5e', vein: '#fb7185', stamen: '#e11d48', fill: '#ffffff' },
        { stroke: '#fb923c', vein: '#fdba74', stamen: '#ea580c', fill: '#fff7ed' },
        { stroke: '#c084fc', vein: '#d8b4fe', stamen: '#9333ea', fill: '#faf5ff' },
        { stroke: '#e879f9', vein: '#f0abfc', stamen: '#c026d3', fill: '#fdf4ff' },
      ];
      for (let i = 0; i < petalCount; i += 1) {
        const p = this.createPetal('#f9a8d4', '#f472b6', true);
        p.isBlossom = true;
        p.size = this.rand(10, 17);
        p.pal = blossomPalettes[i % blossomPalettes.length];
        p.rotSpeed = this.rand(-0.02, 0.02);
        this.particles.push(p);
      }

      let itemsList = [];
      if (this.subItem === 'day2_combo') itemsList = ['coin', 'mirror', 'colored_eggs', 'jasmine_pink'];
      else if (this.subItem === 'day3_combo') itemsList = ['apple', 'hyacinth_pot', 'vinegar'];
      else if (this.subItem === 'day4_combo') itemsList = ['samanu', 'maryam_flower', 'senjed', 'sabzeh'];

      if (itemsList.length > 0) {
        for (let i = 0; i < 10; i += 1) {
          this.particles.push({
            kind: 'haftsin',
            item: itemsList[i % itemsList.length],
            x: this.rand(38, this.width - 38),
            y: this.rand(55, this.height - 55),
            vx: this.rand(-0.32, 0.32),
            vy: this.rand(-0.18, 0.24),
            size: this.rand(24, 31),
            rot: this.rand(-0.24, 0.24),
            rotSpeed: this.rand(-0.005, 0.005),
            colorIdx: i % 7,
            phase: this.rand(0, Math.PI * 2),
          });
        }
      }
    } else if (eff === 'springRainFlowers') {
      for (let i = 0; i < 38; i += 1) {
        this.particles.push({
          kind: 'rain',
          x: this.rand(0, this.width),
          y: this.rand(42, this.height),
          len: this.rand(10, 18),
          speed: this.rand(3.4, 5.2),
          alpha: this.rand(0.24, 0.48),
        });
      }
      const greenShades = ['#16a34a', '#22c55e', '#4ade80'];
      for (let i = 0; i < 10; i += 1) {
        this.particles.push({
          kind: 'leaf',
          x: this.rand(0, this.width),
          y: this.rand(35, this.height),
          vx: this.rand(0.35, 0.85),
          vy: this.rand(0.5, 1.05),
          size: this.rand(9, 13),
          rot: this.rand(0, Math.PI * 2),
          rotSpeed: this.rand(-0.025, 0.025),
          color: greenShades[i % greenShades.length],
          phase: this.rand(0, Math.PI * 2),
        });
      }
      for (let i = 0; i < 7; i += 1) {
        this.particles.push({
          kind: 'breeze',
          x: this.rand(0, this.width),
          y: this.rand(70, this.height - 40),
          len: this.rand(38, 72),
          vx: this.rand(1.4, 2.5),
          alpha: this.rand(0.16, 0.28),
          phase: this.rand(0, Math.PI * 2),
        });
      }
    } else if (eff === 'butterflies') {
      const palettes = [
        { wingTop: '#f472b6', wingBot: '#a855f7', spot: '#fde047', body: '#fbbf24', stroke: '#9d174d' },
        { wingTop: '#38bdf8', wingBot: '#2dd4bf', spot: '#fef08a', body: '#fb923c', stroke: '#0369a1' },
        { wingTop: '#4ade80', wingBot: '#f472b6', spot: '#ffffff', body: '#3b82f6', stroke: '#15803d' },
        { wingTop: '#c084fc', wingBot: '#fb7185', spot: '#67e8f9', body: '#facc15', stroke: '#6b21a8' },
        { wingTop: '#fde047', wingBot: '#f97316', spot: '#f472b6', body: '#38bdf8', stroke: '#b45309' },
        { wingTop: '#2dd4bf', wingBot: '#818cf8', spot: '#fde047', body: '#f472b6', stroke: '#0f766e' },
      ];
      for (let i = 0; i < 12; i += 1) {
        const pal = palettes[i % palettes.length];
        this.particles.push({
          kind: 'butterfly',
          x: this.rand(26, this.width - 26),
          y: this.rand(36, this.height - 36),
          vx: this.rand(-0.9, 0.9),
          vy: this.rand(-0.4, 0.4),
          size: this.rand(14, 20),
          color: pal.wingTop,
          palette: pal,
          cute: true,
          phase: this.rand(0, Math.PI * 2),
        });
      }
    } else if (eff === 'goldenSparkle') {
      for (let i = 0; i < 36; i += 1) {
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
      const vacationItems = [
        'flamingo', 'palm', 'coconut', 'crab',
        'watermelon', 'popsicle', 'sunglasses', 'sailboat',
        'starfish', 'beachball', 'umbrella', 'shell',
      ];
      for (let i = 0; i < vacationItems.length; i += 1) {
        this.particles.push({
          kind: 'summer_item',
          item: vacationItems[i],
          x: this.rand(30, this.width - 30),
          y: this.rand(45, this.height - 65),
          vx: this.rand(-0.45, 0.45),
          vy: this.rand(-0.18, 0.18),
          size: this.rand(22, 28),
          rot: this.rand(-0.18, 0.18),
          rotSpeed: this.rand(-0.005, 0.005),
          phase: this.rand(0, Math.PI * 2),
        });
      }
    } else if (eff === 'dandelions') {
      for (let i = 0; i < 18; i += 1) {
        this.particles.push({
          kind: 'dandelion',
          x: this.rand(20, this.width),
          y: this.rand(25, this.height - 40),
          vx: this.rand(0.55, 1.25),
          vy: this.rand(-0.35, -0.05),
          size: this.rand(9, 15),
          rot: this.rand(-0.6, 0.6),
          rotSpeed: this.rand(-0.015, 0.015),
          phase: this.rand(0, Math.PI * 2),
          seedStyle: i % 2,
        });
      }
      for (let i = 0; i < 4; i += 1) {
        this.particles.push({
          kind: 'dandelion_butterfly',
          x: this.rand(this.width * 0.25, this.width),
          y: this.rand(30, this.height * 0.68),
          vx: this.rand(0.45, 0.95),
          vy: this.rand(-0.22, 0.12),
          size: this.rand(8, 12),
          phase: this.rand(0, Math.PI * 2),
        });
      }
    } else if (eff === 'autumnLeaves' || eff === 'crimsonLeaves') {
      const leafDefs = [
        { leafType: 'oak', color: '#a85a3a' },
        { leafType: 'maple', color: '#f5a17d' },
        { leafType: 'narrow', color: '#5b3939' },
        { leafType: 'maple', color: '#a81c2c' },
      ];
      const count = eff === 'crimsonLeaves' ? 26 : 24;
      for (let i = 0; i < count; i += 1) {
        const def = leafDefs[i % leafDefs.length];
        this.particles.push({
          kind: 'leaf',
          leafType: def.leafType,
          x: this.rand(0, this.width),
          y: this.rand(0, this.height),
          vx: eff === 'crimsonLeaves' ? this.rand(1.1, 2.3) : this.rand(0.3, 1.0),
          vy: eff === 'crimsonLeaves' ? this.rand(0.85, 1.65) : this.rand(0.65, 1.35),
          size: this.rand(14, 22),
          rot: this.rand(0, Math.PI * 2),
          rotSpeed: eff === 'crimsonLeaves' ? this.rand(-0.05, 0.05) : this.rand(-0.03, 0.03),
          color: def.color,
          phase: this.rand(0, Math.PI * 2),
        });
      }
      if (eff === 'crimsonLeaves') {
        for (let i = 0; i < 12; i += 1) {
          this.particles.push({
            kind: 'autumn_wind',
            x: this.rand(0, this.width),
            y: this.rand(25, this.height - 50),
            len: this.rand(42, 86),
            vx: this.rand(2.8, 4.6),
            alpha: this.rand(0.16, 0.34),
            phase: this.rand(0, Math.PI * 2),
          });
        }
        for (let i = 0; i < 28; i += 1) {
          const def = leafDefs[i % leafDefs.length];
          this.groundLeaves.push({
            leafType: def.leafType,
            color: def.color,
            xRatio: i / 27 + this.rand(-0.03, 0.03),
            yOffset: this.rand(4, 18),
            size: this.rand(13, 21),
            rot: this.rand(-0.6, 0.6),
          });
        }
      }
    } else if (eff === 'autumnRain') {
      for (let i = 0; i < 65; i += 1) {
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
      const count = eff === 'blizzard' ? 46 : 34;
      for (let i = 0; i < count; i += 1) {
        this.particles.push({
          kind: 'snow',
          x: this.rand(0, this.width),
          y: this.rand(0, this.height),
          r: this.rand(5.5, 11.5),
          vx: eff === 'blizzard' ? this.rand(0.9, 2.2) : this.rand(-0.4, 0.5),
          vy: this.rand(0.65, 1.55),
          alpha: this.rand(0.68, 0.96),
          rot: this.rand(0, Math.PI * 2),
          rotSpeed: this.rand(-0.02, 0.02),
          flakeType: i % 6,
        });
      }
    } else if (eff === 'dey_18_19') {
      for (let i = 0; i < 42; i += 1) {
        this.particles.push({
          kind: 'ember',
          x: this.width * 0.5 + this.rand(-110, 110),
          y: this.rand(0, this.height),
          vx: this.rand(-0.35, 0.35),
          vy: this.rand(-1.2, -0.35),
          r: this.rand(1.4, 3.8),
          color: i % 2 === 0 ? '#facc15' : '#d97706',
          phase: this.rand(0, Math.PI * 2),
        });
      }
    } else if (eff === 'sprout') {
      const colors = ['#22c55e', '#4ade80', '#38bdf8', '#86efac'];
      for (let i = 0; i < 18; i += 1) this.particles.push(this.createPetal(colors[i % colors.length], '#0ea5e9', false));
      for (let i = 0; i < 24; i += 1) {
        this.particles.push({
          kind: 'snow',
          x: this.rand(0, this.width),
          y: this.rand(0, this.height),
          r: this.rand(5, 9.5),
          vx: this.rand(0.4, 1.0),
          vy: this.rand(0.6, 1.25),
          alpha: this.rand(0.55, 0.9),
          rot: this.rand(0, Math.PI * 2),
          rotSpeed: this.rand(-0.018, 0.018),
          flakeType: i % 6,
        });
      }
      for (let i = 0; i < 10; i += 1) {
        this.particles.push({
          kind: 'breeze',
          x: this.rand(0, this.width),
          y: this.rand(25, this.height - 25),
          len: this.rand(36, 72),
          vx: this.rand(2.0, 3.4),
          alpha: this.rand(0.16, 0.32),
          phase: this.rand(0, Math.PI * 2),
        });
      }
    } else if (eff === 'arbor_day') {
      const items = ['sapling', 'tree', 'watering_can'];
      for (let i = 0; i < 9; i += 1) {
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
      for (let i = 0; i < 16; i += 1) {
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
      for (let i = 0; i < 6; i += 1) {
        this.particles.push({
          kind: 'sabzeh_tied',
          x: this.rand(45, this.width - 45),
          y: this.rand(65, this.height - 55),
          vx: this.rand(-0.25, 0.25),
          size: this.rand(24, 30),
          phase: this.rand(0, Math.PI * 2),
        });
      }
      for (let i = 0; i < 8; i += 1) {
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
      for (let i = 0; i < 12; i += 1) {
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
      for (let i = 0; i < 14; i += 1) {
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
      for (let i = 0; i < 24; i += 1) {
        this.particles.push({
          kind: 'star',
          x: this.rand(0, this.width),
          y: this.rand(0, this.height),
          size: this.rand(2, 4.5),
          phase: this.rand(0, Math.PI * 2),
        });
      }
    } else if (eff === 'newyear') {
      for (let i = 0; i < 48; i += 1) {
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
      for (let i = 0; i < 26; i += 1) {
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
      this.spawnFirework();
      this.spawnFirework();
    } else if (eff === 'halloween') {
      const hItems = ['pumpkin', 'ghost', 'witch_hat', 'spider'];
      for (let i = 0; i < 12; i += 1) {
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
      for (let i = 0; i < 8; i += 1) {
        this.particles.push({
          kind: 'bat',
          x: this.rand(0, this.width),
          y: this.rand(20, this.height - 60),
          vx: this.rand(0.85, 1.75) * (Math.random() > 0.5 ? 1 : -1),
          size: this.rand(12, 18),
          phase: this.rand(0, Math.PI * 2),
        });
      }
      for (let i = 0; i < 18; i += 1) {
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
      for (let i = 0; i < 16; i += 1) {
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
      for (let i = 0; i < 14; i += 1) this.particles.push(this.createPetal('#f9a8d4', '#c084fc', false));
    } else if (eff === 'mens_day') {
      const items = ['gift', 'tie', 'glasses', 'watch'];
      const dirs = [
        { vx: 0.75, vy: 0.1 }, { vx: -0.75, vy: 0.1 },
        { vx: 0.12, vy: 0.65 }, { vx: -0.12, vy: -0.65 },
      ];
      for (let i = 0; i < 16; i += 1) {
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
      for (let i = 0; i < 16; i += 1) {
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
      for (let i = 0; i < 24; i += 1) {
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
      for (let i = 0; i < 58; i += 1) {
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

  drawSpringBlossom(ctx, p) {
    const pal = p.pal || { stroke: '#ec4899', vein: '#f472b6', stamen: '#db2777', fill: '#fff1f2' };
    const s = p.size;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.globalAlpha = 0.84;
    for (let k = 0; k < 5; k += 1) {
      ctx.save();
      ctx.rotate((k * Math.PI * 2) / 5);
      ctx.fillStyle = pal.fill;
      ctx.strokeStyle = pal.stroke;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(s * 0.42, -s * 0.55, 0, -s * 0.85);
      ctx.quadraticCurveTo(-s * 0.42, -s * 0.55, 0, 0);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
    ctx.fillStyle = pal.stamen;
    ctx.beginPath();
    ctx.arc(0, 0, s * 0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  drawFarvardinBicycle(ctx) {
    this.bikeX -= 0.75;
    this.bikeWheelAngle -= 0.045;
    if (this.bikeX < -120) this.bikeX = this.width + 120;

    const baseY = this.height - 26;
    const x = this.bikeX;
    ctx.save();
    ctx.globalAlpha = 0.36;
    ctx.strokeStyle = '#059669';
    ctx.lineWidth = 2.4;

    [-26, 26].forEach((wx) => {
      ctx.beginPath();
      ctx.arc(x + wx, baseY, 15, 0, Math.PI * 2);
      ctx.stroke();
      for (let s = 0; s < 4; s += 1) {
        const ang = this.bikeWheelAngle + (s * Math.PI) / 4;
        ctx.beginPath();
        ctx.moveTo(x + wx + Math.cos(ang) * 14, baseY + Math.sin(ang) * 14);
        ctx.lineTo(x + wx - Math.cos(ang) * 14, baseY - Math.sin(ang) * 14);
        ctx.stroke();
      }
    });

    ctx.beginPath();
    ctx.moveTo(x - 26, baseY);
    ctx.lineTo(x - 2, baseY - 18);
    ctx.lineTo(x + 18, baseY - 18);
    ctx.lineTo(x + 26, baseY);
    ctx.moveTo(x - 2, baseY - 18);
    ctx.lineTo(x - 8, baseY - 28);
    ctx.moveTo(x + 18, baseY - 18);
    ctx.lineTo(x + 22, baseY - 29);
    ctx.stroke();

    ctx.fillStyle = '#f472b6';
    ctx.beginPath();
    ctx.arc(x + 24, baseY - 22, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  drawSpringClouds(ctx) {
    ctx.save();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.52)';
    const clouds = [
      { x: ((this.time * 0.18) % (this.width + 120)) - 60, y: 28, r: 22 },
      { x: ((this.time * 0.12 + this.width * 0.5) % (this.width + 120)) - 60, y: 42, r: 18 },
    ];
    clouds.forEach((c) => {
      ctx.beginPath();
      ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
      ctx.arc(c.x + c.r * 0.9, c.y + 2, c.r * 0.78, 0, Math.PI * 2);
      ctx.arc(c.x - c.r * 0.85, c.y + 4, c.r * 0.72, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.restore();
  }

  drawOrdibeheshtUmbrella(ctx) {
    const ux = this.width - 44;
    const uy = this.height - 46 + Math.sin(this.time * 0.04) * 4;
    ctx.save();
    ctx.globalAlpha = 0.42;
    ctx.strokeStyle = '#047857';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(ux, uy);
    ctx.lineTo(ux, uy + 28);
    ctx.arc(ux - 4, uy + 28, 4, 0, Math.PI);
    ctx.stroke();

    ctx.fillStyle = '#eab308';
    ctx.beginPath();
    ctx.arc(ux, uy, 24, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  drawCuteButterfly(ctx, p) {
    const pal = p.palette || { wingTop: p.color, wingBot: p.color, spot: '#fff', body: '#fbbf24', stroke: '#334155' };
    const flap = 0.35 + 0.65 * Math.abs(Math.sin(this.time * 0.2 + p.phase));
    const s = p.size;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.globalAlpha = 0.8;

    [-1, 1].forEach((dir) => {
      ctx.save();
      ctx.scale(dir * flap, 1);
      ctx.fillStyle = pal.wingTop;
      ctx.beginPath();
      ctx.ellipse(s * 0.48, -s * 0.18, s * 0.52, s * 0.34, -0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = pal.wingBot;
      ctx.beginPath();
      ctx.ellipse(s * 0.38, s * 0.24, s * 0.38, s * 0.26, 0.35, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = pal.spot;
      ctx.beginPath();
      ctx.arc(s * 0.5, -s * 0.18, s * 0.12, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    ctx.fillStyle = pal.body;
    this.drawRoundedRectPath(ctx, -2, -s * 0.42, 4, s * 0.84, 2);
    ctx.fill();
    ctx.restore();
  }

  drawTirArashScene(ctx) {
    const cx = this.width * 0.5;
    const cy = this.height * 0.48;
    ctx.save();
    ctx.globalAlpha = 0.22;
    const g = ctx.createRadialGradient(cx, cy, 12, cx, cy, 150);
    g.addColorStop(0, '#f59e0b');
    g.addColorStop(1, 'rgba(245,158,11,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(cx, cy, 150, 0, Math.PI * 2);
    ctx.fill();

    // کمان و تیر طلایی
    ctx.strokeStyle = '#b45309';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(36, this.height - 44, 48, -Math.PI * 0.45, Math.PI * 0.05);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(36, this.height - 44);
    ctx.lineTo(108, this.height - 84);
    ctx.stroke();
    ctx.restore();
  }

  drawDandelionStems(ctx) {
    ctx.save();
    ctx.globalAlpha = 0.4;
    ctx.strokeStyle = '#9a3412';
    ctx.lineWidth = 2;
    const stems = [
      { x: 46, h: 95 },
      { x: 84, h: 122 },
    ];
    stems.forEach((st) => {
      const topY = this.height - st.h;
      ctx.beginPath();
      ctx.moveTo(st.x, this.height);
      ctx.quadraticCurveTo(st.x + 8, this.height - st.h * 0.5, st.x + 4, topY);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(st.x + 4, topY, 16, 0, Math.PI * 2);
      ctx.stroke();
    });
    ctx.restore();
  }

  drawDandelionSeed(ctx, p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot || 0);
    ctx.strokeStyle = 'rgba(180, 83, 9, 0.55)';
    ctx.lineWidth = 1.1;
    if (p.seedStyle === 0) {
      for (let k = 0; k < 8; k += 1) {
        const ang = (k * Math.PI) / 4;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(ang) * p.size, Math.sin(ang) * p.size);
        ctx.stroke();
      }
    } else {
      ctx.beginPath();
      ctx.moveTo(0, p.size * 0.5);
      ctx.lineTo(0, -p.size * 0.4);
      ctx.stroke();
      for (let k = -2; k <= 2; k += 1) {
        ctx.beginPath();
        ctx.moveTo(0, -p.size * 0.4);
        ctx.lineTo(k * 3.5, -p.size * 0.85);
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  drawAutumnLeaf(ctx, p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.fillStyle = p.color;
    ctx.globalAlpha = 0.82;
    const s = p.size * 0.6;
    ctx.beginPath();
    if (p.leafType === 'maple') {
      ctx.moveTo(0, -s);
      ctx.lineTo(s * 0.45, -s * 0.45);
      ctx.lineTo(s, -s * 0.25);
      ctx.lineTo(s * 0.55, s * 0.25);
      ctx.lineTo(s * 0.35, s * 0.85);
      ctx.lineTo(0, s * 0.55);
      ctx.lineTo(-s * 0.35, s * 0.85);
      ctx.lineTo(-s * 0.55, s * 0.25);
      ctx.lineTo(-s, -s * 0.25);
      ctx.lineTo(-s * 0.45, -s * 0.45);
    } else {
      ctx.moveTo(0, -s);
      ctx.quadraticCurveTo(s * 0.8, 0, 0, s);
      ctx.quadraticCurveTo(-s * 0.8, 0, 0, -s);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  drawAzarGroundLeaves(ctx) {
    if (!this.groundLeaves || this.groundLeaves.length === 0) return;
    ctx.save();
    ctx.globalAlpha = 0.62;
    this.groundLeaves.forEach((gl) => {
      this.drawAutumnLeaf(ctx, {
        x: gl.xRatio * this.width,
        y: this.height - gl.yOffset,
        size: gl.size,
        rot: gl.rot,
        color: gl.color,
        leafType: gl.leafType,
      });
    });
    ctx.restore();
  }

  drawFullHaftSinScene(ctx) {
    const cx = this.width * 0.5;
    const baseY = this.height - 26;
    ctx.save();
    ctx.globalAlpha = 0.48;

    // سفره
    ctx.fillStyle = '#0d9488';
    this.drawRoundedRectPath(ctx, cx - 105, baseY - 12, 210, 20, 8);
    ctx.fill();

    // آینه وسط
    ctx.fillStyle = '#bae6fd';
    ctx.strokeStyle = '#d97706';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(cx, baseY - 38, 22, 30, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // دو شمع کنار آینه
    [-46, 46].forEach((dx) => {
      ctx.fillStyle = '#dc2626';
      this.drawRoundedRectPath(ctx, cx + dx - 5, baseY - 34, 10, 24, 3);
      ctx.fill();
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.ellipse(cx + dx, baseY - 40, 4, 7 + Math.sin(this.time * 0.2) * 1.5, 0, 0, Math.PI * 2);
      ctx.fill();
    });

    // سبزه و دیوان حافظ
    ctx.fillStyle = '#22c55e';
    ctx.beginPath();
    ctx.ellipse(cx - 76, baseY - 18, 18, 10, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#7f1d1d';
    this.drawRoundedRectPath(ctx, cx + 62, baseY - 24, 24, 16, 3);
    ctx.fill();
    ctx.restore();
  }

  spawnFirework() {
    const colors = ['#f472b6', '#38bdf8', '#fde047', '#4ade80', '#c084fc', '#fb923c'];
    const cx = this.rand(this.width * 0.18, this.width * 0.82);
    const cy = this.rand(this.height * 0.16, this.height * 0.48);
    const color = colors[Math.floor(Math.random() * colors.length)];
    for (let i = 0; i < 20; i += 1) {
      const ang = (i * Math.PI * 2) / 20;
      const spd = this.rand(1.2, 2.8);
      this.fireworkSparks.push({
        x: cx,
        y: cy,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        alpha: 1,
        color,
      });
    }
  }

  updateAndDrawFireworks(ctx) {
    if (this.time % 55 === 0) this.spawnFirework();
    for (let i = this.fireworkSparks.length - 1; i >= 0; i -= 1) {
      const sp = this.fireworkSparks[i];
      sp.x += sp.vx;
      sp.y += sp.vy;
      sp.vy += 0.03;
      sp.alpha -= 0.018;
      if (sp.alpha <= 0) {
        this.fireworkSparks.splice(i, 1);
        continue;
      }
      ctx.fillStyle = sp.color;
      ctx.globalAlpha = sp.alpha;
      ctx.beginPath();
      ctx.arc(sp.x, sp.y, 2.3, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  drawDey1819Background(ctx) {
    const cx = this.width * 0.5;
    const cy = this.height * 0.62;
    const pulse = Math.sin(this.time * 0.08) * 6;

    ctx.save();
    const glow = ctx.createRadialGradient(cx, cy, 12, cx, cy, 155 + pulse);
    glow.addColorStop(0, 'rgba(250, 204, 21, 0.24)');
    glow.addColorStop(0.5, 'rgba(217, 119, 6, 0.1)');
    glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(cx, cy, 155 + pulse, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#451a03';
    this.drawRoundedRectPath(ctx, cx - 14, cy + 16, 28, 64, 6);
    ctx.fill();
    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    ctx.ellipse(cx, cy + 2, 6, 15 + Math.sin(this.time * 0.18) * 2.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fef9c3';
    ctx.beginPath();
    ctx.ellipse(cx, cy + 6, 3, 7, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  drawSnowflake(ctx, p) {
    const r = p.r;
    const type = p.flakeType % 6;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot || 0);
    ctx.globalAlpha = p.alpha;
    ctx.strokeStyle = '#ffffff';
    ctx.fillStyle = '#ffffff';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = Math.max(1, r * 0.14);

    ctx.beginPath();
    ctx.arc(0, 0, r * 0.18, 0, Math.PI * 2);
    ctx.stroke();

    for (let i = 0; i < 6; i += 1) {
      ctx.save();
      ctx.rotate((i * Math.PI) / 3);
      ctx.beginPath();
      ctx.moveTo(0, -r * 0.18);
      ctx.lineTo(0, -r);
      ctx.stroke();

      if (type === 0) {
        [0.48, 0.76].forEach((pos, idx) => {
          const len = idx === 0 ? r * 0.34 : r * 0.24;
          ctx.beginPath();
          ctx.moveTo(-len, -r * (pos + 0.14));
          ctx.lineTo(0, -r * pos);
          ctx.lineTo(len, -r * (pos + 0.14));
          ctx.stroke();
        });
      } else if (type === 1) {
        ctx.beginPath();
        ctx.arc(0, -r * 1.05, r * 0.12, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(-r * 0.24, -r * 0.7);
        ctx.lineTo(0, -r * 0.56);
        ctx.lineTo(r * 0.24, -r * 0.7);
        ctx.stroke();
      } else if (type === 2) {
        ctx.beginPath();
        ctx.moveTo(0, -r * 0.58);
        ctx.lineTo(-r * 0.16, -r * 0.78);
        ctx.lineTo(0, -r * 0.98);
        ctx.lineTo(r * 0.16, -r * 0.78);
        ctx.closePath();
        ctx.fill();
      } else if (type === 3) {
        ctx.beginPath();
        ctx.moveTo(-r * 0.26, -r * 0.56);
        ctx.lineTo(0, -r * 0.42);
        ctx.lineTo(r * 0.26, -r * 0.56);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(0, -r * 0.74, r * 0.1, 0, Math.PI * 2);
        ctx.fill();
      } else if (type === 4) {
        ctx.beginPath();
        ctx.ellipse(0, -r * 0.54, r * 0.18, r * 0.26, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(-r * 0.18, -r * 0.92);
        ctx.lineTo(0, -r * 0.78);
        ctx.lineTo(r * 0.18, -r * 0.92);
        ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.moveTo(-r * 0.28, -r * 0.64);
        ctx.lineTo(0, -r * 0.48);
        ctx.lineTo(r * 0.28, -r * 0.64);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(0, -r * 0.98, r * 0.1, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    ctx.restore();
  }

  drawBackgroundXmasTree(ctx, isNewYear = false) {
    const cx = this.width * 0.5;
    const baseY = this.height - 20;
    ctx.save();
    ctx.globalAlpha = isNewYear ? 0.55 : 0.38;

    ctx.fillStyle = '#78350f';
    ctx.fillRect(cx - 14, baseY - 28, 28, 28);

    const tiers = [
      { y: baseY - 26, w: 120, h: 95 },
      { y: baseY - 92, w: 94, h: 80 },
      { y: baseY - 148, w: 66, h: 68 },
    ];
    tiers.forEach((t) => {
      ctx.fillStyle = isNewYear ? '#15803d' : '#0f766e';
      ctx.beginPath();
      ctx.moveTo(cx, t.y - t.h);
      ctx.lineTo(cx - t.w / 2, t.y);
      ctx.lineTo(cx + t.w / 2, t.y);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = 'rgba(255,255,255,0.75)';
      ctx.beginPath();
      ctx.moveTo(cx, t.y - t.h);
      ctx.lineTo(cx - t.w * 0.24, t.y - t.h * 0.58);
      ctx.quadraticCurveTo(cx, t.y - t.h * 0.48, cx + t.w * 0.24, t.y - t.h * 0.58);
      ctx.closePath();
      ctx.fill();
    });

    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    ctx.arc(cx, baseY - 220, isNewYear ? 11 : 9, 0, Math.PI * 2);
    ctx.fill();

    const lights = [
      { dx: -26, dy: -52, c: '#f43f5e' },
      { dx: 24, dy: -58, c: '#38bdf8' },
      { dx: -8, dy: -74, c: '#facc15' },
      { dx: -20, dy: -115, c: '#a855f7' },
      { dx: 18, dy: -118, c: '#f97316' },
      { dx: 0, dy: -165, c: '#f472b6' },
    ];
    lights.forEach((l, i) => {
      const glow = 0.65 + 0.35 * Math.sin(this.time * 0.12 + i);
      ctx.globalAlpha = (isNewYear ? 0.9 : 0.6) * glow;
      ctx.fillStyle = l.c;
      ctx.beginPath();
      ctx.arc(cx + l.dx, baseY + l.dy, isNewYear ? 5.5 : 4.5, 0, Math.PI * 2);
      ctx.fill();
    });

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
    for (let i = 0; i <= 4; i += 1) {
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
      for (let j = -1; j <= 1; j += 1) {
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

    if (p.item === 'apple') {
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(0, 2, s * 0.42, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#16a34a';
      ctx.beginPath();
      ctx.ellipse(5, -s * 0.42, 6, 3, -0.5, 0, Math.PI * 2);
      ctx.fill();
    } else if (p.item === 'hyacinth_pot') {
      ctx.fillStyle = '#d97706';
      this.drawRoundedRectPath(ctx, -s * 0.28, s * 0.08, s * 0.56, s * 0.36, 5);
      ctx.fill();
      ctx.fillStyle = '#9333ea';
      for (let i = -1; i <= 1; i += 1) {
        ctx.beginPath();
        ctx.arc(i * 4, -s * 0.16 - Math.abs(i) * 2, 5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = '#a855f7';
      ctx.beginPath();
      ctx.arc(0, -s * 0.34, 5, 0, Math.PI * 2);
      ctx.fill();
    } else if (p.item === 'jasmine_pink') {
      ctx.fillStyle = '#f472b6';
      for (let i = 0; i < 5; i += 1) {
        const a = (i * Math.PI * 2) / 5;
        ctx.beginPath();
        ctx.arc(Math.cos(a) * 6, Math.sin(a) * 6, 4.8, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = '#fef08a';
      ctx.beginPath();
      ctx.arc(0, 0, 3, 0, Math.PI * 2);
      ctx.fill();
    } else if (p.item === 'samanu') {
      ctx.fillStyle = '#b45309';
      this.drawRoundedRectPath(ctx, -s * 0.42, -s * 0.08, s * 0.84, s * 0.42, 8);
      ctx.fill();
      ctx.fillStyle = '#fde68a';
      ctx.beginPath();
      ctx.ellipse(0, -s * 0.08, s * 0.38, s * 0.12, 0, 0, Math.PI * 2);
      ctx.fill();
    } else if (p.item === 'maryam_flower') {
      ctx.strokeStyle = '#16a34a';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, s * 0.42);
      ctx.lineTo(0, -s * 0.25);
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      for (let k = 0; k < 5; k += 1) {
        const a = (k * Math.PI * 2) / 5;
        ctx.beginPath();
        ctx.arc(Math.cos(a) * 5, -s * 0.26 + Math.sin(a) * 5, 4, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (p.item === 'senjed') {
      ctx.fillStyle = '#a16207';
      ctx.beginPath();
      ctx.ellipse(0, 0, s * 0.42, s * 0.32, 0.3, 0, Math.PI * 2);
      ctx.fill();
    } else if (p.item === 'sabzeh') {
      ctx.strokeStyle = '#16a34a';
      ctx.lineWidth = 3;
      for (let i = -3; i <= 3; i += 1) {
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
    } else if (p.item === 'vinegar') {
      ctx.fillStyle = '#b91c1c';
      this.drawRoundedRectPath(ctx, -s * 0.3, -s * 0.14, s * 0.6, s * 0.66, 9);
      ctx.fill();
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(-s * 0.11, -s * 0.44, s * 0.22, s * 0.32);
      ctx.fillStyle = '#a16207';
      this.drawRoundedRectPath(ctx, -s * 0.13, -s * 0.52, s * 0.26, s * 0.1, 2);
      ctx.fill();
    } else if (p.item === 'mirror') {
      ctx.fillStyle = '#bae6fd';
      ctx.strokeStyle = '#d97706';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.ellipse(0, -2, s * 0.34, s * 0.46, 0, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
    } else if (p.item === 'colored_eggs') {
      const eggColors = ['#ef4444', '#f59e0b', '#10b981', '#0ea5e9', '#8b5cf6', '#ec4899', '#14b8a6'];
      ctx.fillStyle = eggColors[p.colorIdx % eggColors.length];
      ctx.beginPath();
      ctx.ellipse(0, 0, s * 0.36, s * 0.48, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(-s * 0.34, 0); ctx.lineTo(s * 0.34, 0); ctx.stroke();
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
    for (let i = 0; i < 8; i += 1) {
      const ang = (i * Math.PI) / 4;
      ctx.beginPath();
      ctx.moveTo(Math.cos(ang) * 28, Math.sin(ang) * 28);
      ctx.lineTo(Math.cos(ang) * 140, Math.sin(ang) * 140);
      ctx.stroke();
    }
    ctx.restore();

    ctx.save();
    for (let w = 0; w < 2; w += 1) {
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
    } else if (p.item === 'popsicle') {
      ctx.fillStyle = '#d97706';
      ctx.fillRect(-3, s * 0.16, 6, s * 0.35);
      ctx.fillStyle = '#fb7185';
      this.drawRoundedRectPath(ctx, -s * 0.26, -s * 0.38, s * 0.52, s * 0.58, 8);
      ctx.fill();
    } else if (p.item === 'watermelon') {
      ctx.fillStyle = '#16a34a';
      ctx.beginPath(); ctx.arc(0, 0, s * 0.46, 0, Math.PI); ctx.fill();
      ctx.fillStyle = '#f43f5e';
      ctx.beginPath(); ctx.arc(0, 0, s * 0.36, 0, Math.PI); ctx.fill();
    } else if (p.item === 'flamingo') {
      ctx.strokeStyle = '#ec4899';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(0, s * 0.4); ctx.lineTo(0, 0);
      ctx.quadraticCurveTo(s * 0.22, -s * 0.36, s * 0.34, -s * 0.22);
      ctx.stroke();
      ctx.fillStyle = '#f472b6';
      ctx.beginPath();
      ctx.ellipse(-s * 0.08, s * 0.04, s * 0.28, s * 0.18, 0, 0, Math.PI * 2);
      ctx.fill();
    } else if (p.item === 'palm') {
      ctx.strokeStyle = '#92400e';
      ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.moveTo(0, s * 0.48); ctx.quadraticCurveTo(4, 0, 0, -s * 0.25); ctx.stroke();
      ctx.fillStyle = '#16a34a';
      for (let i = -2; i <= 2; i += 1) {
        ctx.beginPath();
        ctx.ellipse(i * 7, -s * 0.26 + Math.abs(i) * 3, 10, 4, i * 0.35, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (p.item === 'coconut') {
      ctx.fillStyle = '#78350f';
      ctx.beginPath(); ctx.arc(0, 4, s * 0.36, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#f43f5e'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(4, -4); ctx.lineTo(14, -s * 0.42); ctx.stroke();
    } else if (p.item === 'crab') {
      ctx.fillStyle = '#ef4444';
      ctx.beginPath(); ctx.ellipse(0, 2, s * 0.34, s * 0.24, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(-s * 0.36, -s * 0.18, 5, 0, Math.PI * 2); ctx.arc(s * 0.36, -s * 0.18, 5, 0, Math.PI * 2); ctx.fill();
    } else if (p.item === 'sailboat') {
      ctx.fillStyle = '#92400e';
      ctx.beginPath(); ctx.moveTo(-s * 0.4, s * 0.2); ctx.lineTo(s * 0.4, s * 0.2); ctx.lineTo(s * 0.25, s * 0.42); ctx.lineTo(-s * 0.25, s * 0.42); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.moveTo(0, s * 0.18); ctx.lineTo(0, -s * 0.42); ctx.lineTo(s * 0.32, s * 0.18); ctx.closePath(); ctx.fill();
    } else if (p.item === 'starfish') {
      ctx.fillStyle = '#f97316';
      ctx.beginPath();
      for (let i = 0; i < 10; i += 1) {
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
      for (let i = 0; i < 3; i += 1) {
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

    if (this.effect === 'blossom') {
      this.drawFarvardinBicycle(ctx);
    } else if (this.effect === 'snowXmas') {
      this.drawBackgroundXmasTree(ctx, false);
    } else if (this.effect === 'newyear') {
      this.drawNewYearSkyGlow(ctx);
      this.updateAndDrawFireworks(ctx);
      this.drawBackgroundXmasTree(ctx, true);
    } else if (this.effect === 'nowruz' && this.subItem === 'haftsin_full') {
      this.drawFullHaftSinScene(ctx);
    } else if (this.effect === 'dey_18_19') {
      this.drawDey1819Background(ctx);
    } else if (this.effect === 'summerVacation') {
      this.drawSummerBackground(ctx);
    } else if (this.effect === 'goldenSparkle') {
      this.drawTirArashScene(ctx);
    } else if (this.effect === 'halloween') {
      this.drawHalloweenBackground(ctx);
    } else if (this.effect === 'chaharshanbe') {
      this.drawBonfire(ctx);
    } else if (this.effect === 'crimsonLeaves') {
      this.drawAzarGroundLeaves(ctx);
    } else if (this.effect === 'dandelions') {
      this.drawDandelionStems(ctx);
    } else if (this.effect === 'springRainFlowers') {
      this.drawSpringClouds(ctx);
      this.drawOrdibeheshtUmbrella(ctx);
    }

    for (let i = 0; i < this.particles.length; i += 1) {
      const p = this.particles[i];
      if (p.kind === 'petal') {
        p.x += p.vx + Math.sin(this.time * 0.03 + p.phase) * 0.35;
        p.y += p.vy;
        p.rot += p.rotSpeed;
        if (p.y > this.height + 25 || p.x > this.width + 25) {
          p.y = this.effect === 'springRainFlowers' ? 42 : -15;
          p.x = this.rand(-20, this.width * 0.9);
        }
        if (p.isBlossom) this.drawSpringBlossom(ctx, p);
        else this.drawPetal(ctx, p);
      } else if (p.kind === 'rain') {
        p.y += p.speed; p.x += 0.6;
        if (p.y > this.height + 25) { p.y = -20; p.x = this.rand(-10, this.width); }
        ctx.strokeStyle = this.effect === 'springRainFlowers'
          ? `rgba(16, 185, 129, ${p.alpha})` : `rgba(71, 85, 105, ${p.alpha})`;
        ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - 2, p.y - p.len); ctx.stroke();
      } else if (p.kind === 'snow') {
        p.x += p.vx + Math.sin(this.time * 0.02 + p.r) * 0.25; p.y += p.vy;
        if (p.y > this.height + 10) { p.y = -10; p.x = this.rand(0, this.width); }
        if (p.x > this.width + 10) p.x = -10;
        if (p.flakeType !== undefined) {
          p.rot = (p.rot || 0) + (p.rotSpeed || 0);
          this.drawSnowflake(ctx, p);
        } else {
          ctx.fillStyle = `rgba(255, 255, 255, ${p.alpha})`;
          ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
        }
      } else if (p.kind === 'breeze') {
        p.x += p.vx;
        if (p.x > this.width + 80) { p.x = -80; p.y = this.rand(25, this.height - 25); }
        ctx.strokeStyle = `rgba(125, 211, 252, ${p.alpha})`; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(p.x, p.y);
        ctx.quadraticCurveTo(p.x + p.len * 0.5, p.y + Math.sin(this.time * 0.05 + p.phase) * 6, p.x + p.len, p.y);
        ctx.stroke();
      } else if (p.kind === 'butterfly') {
        p.x += p.vx + Math.sin(this.time * 0.04 + p.phase) * 0.6;
        p.y += p.vy + Math.cos(this.time * 0.03 + p.phase) * 0.5;
        if (p.x < 18 || p.x > this.width - 18) p.vx *= -1;
        if (p.y < 22 || p.y > this.height - 22) p.vy *= -1;
        if (p.cute) {
          this.drawCuteButterfly(ctx, p);
        } else {
          const wing = Math.abs(Math.sin(this.time * 0.22 + p.phase)) * p.size;
          ctx.save(); ctx.translate(p.x, p.y); ctx.fillStyle = p.color; ctx.globalAlpha = 0.78;
          ctx.beginPath();
          ctx.ellipse(-wing * 0.55, 0, wing * 0.6, p.size * 0.45, -0.3, 0, Math.PI * 2);
          ctx.ellipse(wing * 0.55, 0, wing * 0.6, p.size * 0.45, 0.3, 0, Math.PI * 2);
          ctx.fill(); ctx.restore();
        }
      } else if (p.kind === 'sparkle') {
        p.x += p.vx; p.y += p.vy;
        if (p.x < -10) p.x = this.width + 10; if (p.x > this.width + 10) p.x = -10;
        if (p.y < -10) p.y = this.height + 10; if (p.y > this.height + 10) p.y = -10;
        const a = 0.45 + 0.5 * Math.sin(this.time * 0.08 + p.phase);
        ctx.fillStyle = `rgba(245, 158, 11, ${a})`;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.fill();
      } else if (p.kind === 'summer_item') {
        p.x += p.vx; p.y += p.vy; p.rot += p.rotSpeed;
        if (p.x < 24 || p.x > this.width - 24) p.vx *= -1;
        if (p.y < 36 || p.y > this.height - 50) p.vy *= -1;
        ctx.globalAlpha = 0.76; this.drawSummerItem(ctx, p); ctx.globalAlpha = 1;
      } else if (p.kind === 'dandelion') {
        p.x += p.vx;
        p.y += p.vy + Math.sin(this.time * 0.03 + p.phase) * 0.45;
        p.rot = (p.rot || 0) + (p.rotSpeed || 0);
        if (p.x > this.width + 25 || p.y < -25) {
          p.x = this.rand(42, 118);
          p.y = this.rand(this.height * 0.34, this.height * 0.6);
        }
        this.drawDandelionSeed(ctx, p);
      } else if (p.kind === 'dandelion_butterfly') {
        p.x += p.vx;
        p.y += p.vy + Math.sin(this.time * 0.06 + p.phase) * 0.55;
        if (p.x > this.width + 25 || p.y < -20) {
          p.x = this.rand(60, 140);
          p.y = this.rand(this.height * 0.32, this.height * 0.62);
        }
        const wing = Math.abs(Math.sin(this.time * 0.24 + p.phase)) * p.size;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(-0.35);
        ctx.strokeStyle = 'rgba(67, 20, 7, 0.72)';
        ctx.fillStyle = 'rgba(67, 20, 7, 0.28)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.ellipse(-wing * 0.45, -2, Math.max(2, wing * 0.55), p.size * 0.4, -0.35, 0, Math.PI * 2);
        ctx.ellipse(wing * 0.45, -2, Math.max(2, wing * 0.55), p.size * 0.4, 0.35, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      } else if (p.kind === 'leaf') {
        p.x += p.vx + Math.sin(this.time * 0.03 + p.phase) * 0.45; p.y += p.vy; p.rot += p.rotSpeed;
        if (p.y > this.height + 20) { p.y = -20; p.x = this.rand(0, this.width); }
        if (p.x > this.width + 30) { p.x = -25; }
        if (p.leafType) this.drawAutumnLeaf(ctx, p);
        else this.drawPetal(ctx, p);
      } else if (p.kind === 'autumn_wind') {
        p.x += p.vx;
        if (p.x > this.width + 90) { p.x = -90; p.y = this.rand(25, this.height - 50); }
        ctx.strokeStyle = `rgba(185, 28, 28, ${p.alpha})`;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.quadraticCurveTo(p.x + p.len * 0.5, p.y + Math.sin(this.time * 0.07 + p.phase) * 7, p.x + p.len, p.y);
        ctx.stroke();
      } else if (p.kind === 'haftsin') {
        p.x += p.vx; p.y += p.vy + Math.sin(this.time * 0.03 + p.phase) * 0.25;
        if (p.x < 30 || p.x > this.width - 30) p.vx *= -1;
        if (p.y < 40 || p.y > this.height - 40) p.vy *= -1;
        ctx.globalAlpha = 0.82; this.drawHaftSinItem(ctx, p); ctx.globalAlpha = 1;
      } else if (p.kind === 'arbor_item') {
        p.x += p.vx; p.y += Math.sin(this.time * 0.025 + p.phase) * 0.2;
        if (p.x < 30 || p.x > this.width - 30) p.vx *= -1;
        ctx.globalAlpha = 0.78; this.drawArborItem(ctx, p); ctx.globalAlpha = 1;
      } else if (p.kind === 'sabzeh_tied') {
        p.x += p.vx; p.y += Math.sin(this.time * 0.03 + p.phase) * 0.25;
        if (p.x < 35 || p.x > this.width - 35) p.vx *= -1;
        ctx.save(); ctx.translate(p.x, p.y); ctx.strokeStyle = '#16a34a'; ctx.lineWidth = 3.2;
        for (let j = -2; j <= 2; j += 1) {
          ctx.beginPath(); ctx.moveTo(j * 4, p.size * 0.45); ctx.quadraticCurveTo(j * 2, 0, j * 5, -p.size * 0.45); ctx.stroke();
        }
        ctx.strokeStyle = '#ef4444'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(-12, 0); ctx.lineTo(12, 0); ctx.stroke();
        ctx.restore();
      } else if (p.kind === 'yalda_item') {
        p.x += p.vx; p.y += p.vy; p.rot += p.rotSpeed;
        if (p.y > this.height + 30) { p.y = -25; p.x = this.rand(30, this.width - 30); }
        ctx.globalAlpha = 0.82; this.drawYaldaItem(ctx, p); ctx.globalAlpha = 1;
      } else if (p.kind === 'star') {
        const a = 0.35 + 0.65 * Math.sin(this.time * 0.06 + p.phase);
        ctx.fillStyle = `rgba(253, 224, 71, ${a})`;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.fill();
      } else if (p.kind === 'confetti') {
        p.y += p.vy; p.x += p.vx; p.rot += p.rotSpeed;
        if (p.y > this.height + 15) { p.y = -15; p.x = this.rand(0, this.width); }
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
        ctx.fillStyle = p.color; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); ctx.restore();
      } else if (p.kind === 'halloween_item') {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 30 || p.x > this.width - 30) p.vx *= -1;
        if (p.y < 45 || p.y > this.height - 40) p.vy *= -1;
        ctx.globalAlpha = 0.85; this.drawHalloweenItem(ctx, p); ctx.globalAlpha = 1;
      } else if (p.kind === 'bat') {
        p.x += p.vx; p.y += Math.sin(this.time * 0.08 + p.phase) * 0.6;
        if (p.x > this.width + 25) p.x = -25; if (p.x < -25) p.x = this.width + 25;
        ctx.save(); ctx.translate(p.x, p.y); ctx.fillStyle = '#0f172a';
        const f = Math.sin(this.time * 0.3 + p.phase) * 5;
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-p.size, -6 + f); ctx.lineTo(-p.size * 0.4, 5);
        ctx.lineTo(0, 2); ctx.lineTo(p.size * 0.4, 5); ctx.lineTo(p.size, -6 + f); ctx.closePath(); ctx.fill(); ctx.restore();
      } else if (p.kind === 'flower') {
        p.y += p.vy; p.x += p.vx; p.rot += p.rotSpeed;
        if (p.y > this.height + 25) { p.y = -20; p.x = this.rand(20, this.width - 20); }
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.fillStyle = p.color; ctx.globalAlpha = 0.72;
        for (let k = 0; k < 5; k += 1) {
          const a = (k * Math.PI * 2) / 5;
          ctx.beginPath(); ctx.arc(Math.cos(a) * p.size * 0.42, Math.sin(a) * p.size * 0.42, p.size * 0.32, 0, Math.PI * 2); ctx.fill();
        }
        ctx.fillStyle = '#fde047'; ctx.beginPath(); ctx.arc(0, 0, p.size * 0.22, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      } else if (p.kind === 'mens_item') {
        p.x += p.vx; p.y += p.vy;
        if (p.x > this.width + 30) p.x = -30; if (p.x < -30) p.x = this.width + 30;
        if (p.y > this.height + 30) p.y = -30; if (p.y < -30) p.y = this.height + 30;
        ctx.globalAlpha = 0.72; this.drawMensItem(ctx, p); ctx.globalAlpha = 1;
      } else if (p.kind === 'heart') {
        p.y += p.vy; p.x += Math.sin(this.time * 0.03 + p.phase) * 0.4;
        if (p.y < -30) { p.y = this.height + 30; p.x = this.rand(20, this.width - 20); }
        const beat = 1 + 0.12 * Math.sin(this.time * 0.1 + p.phase);
        this.drawHeart(ctx, p.x, p.y, p.size * beat, p.color, p.outlined);
      } else if (p.kind === 'ember') {
        p.y += p.vy; p.x += p.vx + Math.sin(this.time * 0.08 + p.phase) * 0.55;
        if (p.y < -15) { p.y = this.height - 40; p.x = this.width * 0.5 + this.rand(-45, 45); }
        ctx.fillStyle = p.color; ctx.globalAlpha = 0.88;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1;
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
