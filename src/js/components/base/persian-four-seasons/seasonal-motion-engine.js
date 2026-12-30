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
    const s = p.size || 13;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot || 0);
    ctx.globalAlpha = 0.88;
    for (let k = 0; k < 5; k += 1) {
      ctx.save();
      ctx.rotate((k * Math.PI * 2) / 5);
      ctx.fillStyle = pal.fill;
      ctx.strokeStyle = pal.stroke;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(-s * 0.55, -s * 0.35, -s * 0.62, -s * 1.05, -s * 0.12, -s * 1.08);
      ctx.quadraticCurveTo(0, -s * 0.9, s * 0.12, -s * 1.08);
      ctx.bezierCurveTo(s * 0.62, -s * 1.05, s * 0.55, -s * 0.35, 0, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = pal.vein;
      ctx.lineWidth = 0.7;
      ctx.beginPath();
      ctx.moveTo(0, -s * 0.12); ctx.lineTo(0, -s * 0.68);
      ctx.moveTo(0, -s * 0.12); ctx.lineTo(-s * 0.22, -s * 0.55);
      ctx.moveTo(0, -s * 0.12); ctx.lineTo(s * 0.22, -s * 0.55);
      ctx.stroke();
      ctx.restore();
    }
    ctx.strokeStyle = pal.stamen;
    ctx.fillStyle = pal.stamen;
    ctx.lineWidth = 0.9;
    for (let m = 0; m < 10; m += 1) {
      const a = (m * Math.PI * 2) / 10;
      const len = s * (m % 2 === 0 ? 0.42 : 0.32);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(a) * len, Math.sin(a) * len);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(Math.cos(a) * len, Math.sin(a) * len, 1.3, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  drawFarvardinBicycle(ctx) {
    const y = this.height - 26;
    this.bikeX -= 0.95;
    this.bikeWheelAngle -= 0.055;
    if (this.bikeX < -150) this.bikeX = this.width + 130;

    ctx.save();
    ctx.translate(this.bikeX, y);
    const s = 0.92;
    ctx.scale(s, s);

    const drawWheel = (wx, wy) => {
      ctx.save();
      ctx.translate(wx, wy);
      ctx.rotate(this.bikeWheelAngle);
      ctx.strokeStyle = '#d4af37';
      ctx.lineWidth = 1.1;
      for (let i = 0; i < 10; i += 1) {
        const a = (i * Math.PI * 2) / 10;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(a) * 20, Math.sin(a) * 20);
        ctx.stroke();
      }
      ctx.strokeStyle = '#fef3c7';
      ctx.lineWidth = 6.5;
      ctx.beginPath();
      ctx.arc(0, 0, 21, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(0, 0, 18.2, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    };

    drawWheel(-38, -22);
    drawWheel(38, -22);

    ctx.strokeStyle = '#ec4899';
    ctx.lineWidth = 4.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-38, -22); ctx.lineTo(-22, -58);
    ctx.moveTo(38, -22); ctx.lineTo(2, -22); ctx.lineTo(18, -54);
    ctx.moveTo(2, -22); ctx.quadraticCurveTo(-8, -38, -24, -44);
    ctx.moveTo(14, -44); ctx.quadraticCurveTo(-6, -42, -26, -50);
    ctx.stroke();

    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(18, -46); ctx.lineTo(52, -46);
    ctx.moveTo(42, -46); ctx.lineTo(38, -22);
    ctx.stroke();

    ctx.fillStyle = '#f472b6';
    ctx.beginPath();
    ctx.ellipse(16, -22, 16, 6, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(-22, -58); ctx.quadraticCurveTo(-20, -68, -10, -68);
    ctx.stroke();
    ctx.strokeStyle = '#b45309';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(-12, -68); ctx.lineTo(-4, -66);
    ctx.stroke();

    ctx.strokeStyle = '#94a3b8';
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(18, -52); ctx.lineTo(20, -60); ctx.stroke();
    ctx.fillStyle = '#b45309';
    ctx.beginPath();
    ctx.ellipse(22, -61, 13, 5, -0.1, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#d97706';
    ctx.strokeStyle = '#92400e';
    ctx.lineWidth = 1.2;
    this.drawRoundedRectPath(ctx, -48, -62, 26, 17, 3);
    ctx.fill(); ctx.stroke();

    ctx.fillStyle = '#65a30d';
    [-52, -55, -50].forEach((lx, i) => {
      ctx.beginPath(); ctx.ellipse(lx, -50 + i * 7, 5, 3, -0.6, 0, Math.PI * 2); ctx.fill();
    });

    const blooms = [
      { x: -42, y: -67, r: 6.5, c: '#f43f5e' },
      { x: -33, y: -71, r: 7, c: '#fb923c' },
      { x: -24, y: -66, r: 5.5, c: '#fde047' },
      { x: -36, y: -64, r: 5, c: '#f472b6' },
      { x: -28, y: -62, r: 4.5, c: '#ffffff' },
    ];
    blooms.forEach((b) => {
      ctx.fillStyle = b.c;
      ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2); ctx.fill();
    });

    ctx.fillStyle = '#fef3c7';
    ctx.beginPath();
    ctx.ellipse(-38, -56, 5, 3.2, -0.3, 0, Math.PI * 2);
    ctx.ellipse(-31, -56, 5, 3.2, 0.3, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  drawFullHaftSinScene(ctx) {
    const w = this.width;
    const h = this.height;
    const cx = w * 0.5;

    const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
    bgGrad.addColorStop(0, '#d6e7f2');
    bgGrad.addColorStop(1, '#eaf3f8');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    ctx.save();
    ctx.fillStyle = 'rgba(255,255,255,0.92)';
    ctx.strokeStyle = '#ea755b';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.ellipse(cx, h * 0.38, w * 0.33, h * 0.30, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#e05a3f';
    ctx.font = '800 22px Vazirmatn, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('نوروز پیروز', cx, h * 0.25);
    ctx.restore();

    const baseY = h - 34;

    ctx.save();
    ctx.translate(cx - w * 0.25, baseY - 40);
    ctx.fillStyle = '#d6a37a';
    ctx.beginPath(); ctx.ellipse(0, 12, 18, 15, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#16a34a'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(-4, 0); ctx.lineTo(-12, -26); ctx.moveTo(4, 0); ctx.lineTo(12, -24); ctx.stroke();
    ctx.fillStyle = '#c084fc';
    for (let i = 0; i < 14; i += 1) {
      ctx.beginPath();
      ctx.arc(Math.sin(i * 1.9) * 8, -12 - i * 3.5, 4.8, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    ctx.save();
    ctx.translate(cx + w * 0.24, baseY - 44);
    ctx.fillStyle = 'rgba(186,230,253,0.65)';
    ctx.strokeStyle = '#64748b'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.ellipse(0, 6, 17, 22, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = 'rgba(253,224,71,0.6)';
    ctx.beginPath(); ctx.ellipse(0, 12, 14, 12, 0, 0, Math.PI); ctx.fill();
    ctx.fillStyle = 'rgba(186,230,253,0.8)';
    ctx.fillRect(-5, -24, 10, 16);
    ctx.restore();

    ctx.save();
    ctx.translate(cx, baseY - 22);
    ctx.fillStyle = '#f8fafc';
    ctx.strokeStyle = '#e11d48'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(0, 16, 46, 11, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    for (let i = -24; i <= 24; i += 2.5) {
      ctx.strokeStyle = i % 2 === 0 ? '#65a30d' : '#16a34a';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(i * 1.4, 14);
      ctx.quadraticCurveTo(i * 1.5 + Math.sin(i) * 4, -18, i * 1.65, -42 + Math.abs(i) * 0.35);
      ctx.stroke();
    }
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(-38, -8, 76, 8);
    ctx.beginPath();
    ctx.ellipse(-9, -4, 9, 5.5, -0.3, 0, Math.PI * 2);
    ctx.ellipse(9, -4, 9, 5.5, 0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    const drawCandle = (xPos) => {
      ctx.save();
      ctx.translate(xPos, baseY - 8);
      ctx.fillStyle = '#b45309';
      ctx.beginPath(); ctx.ellipse(0, 6, 14, 4.5, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillRect(-4, -10, 8, 16);
      ctx.fillStyle = '#991b1b';
      this.drawRoundedRectPath(ctx, -10, -40, 20, 32, 3);
      ctx.fill();
      const flick = Math.sin(this.time * 0.25 + xPos) * 1.8;
      ctx.fillStyle = 'rgba(250,204,21,0.32)';
      ctx.beginPath(); ctx.arc(0, -48, 12 + flick * 0.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#facc15';
      ctx.beginPath(); ctx.ellipse(flick * 0.3, -49, 4.5, 8.5, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    };
    drawCandle(cx - w * 0.34);
    drawCandle(cx + w * 0.34);

    ctx.save();
    ctx.translate(cx - 56, baseY + 6);
    ctx.fillStyle = '#dc2626';
    ctx.beginPath(); ctx.arc(0, 0, 14, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.4)';
    ctx.beginPath(); ctx.arc(-4, -5, 4, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    const eggs = [
      { x: cx - 18, c: '#38bdf8' },
      { x: cx + 8, c: '#c084fc' },
      { x: cx + 32, c: '#facc15' },
    ];
    eggs.forEach((e) => {
      ctx.fillStyle = e.c;
      ctx.beginPath(); ctx.ellipse(e.x, baseY + 9, 9, 12, 0.15, 0, Math.PI * 2); ctx.fill();
    });
  }

  drawTirArashScene(ctx) {
    const w = this.width;
    const h = this.height;

    ctx.save();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.42)';
    ctx.beginPath();
    ctx.moveTo(w * 0.35, h);
    ctx.lineTo(w * 0.68, h * 0.52);
    ctx.lineTo(w * 0.85, h * 0.68);
    ctx.lineTo(w, h * 0.58);
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = 'rgba(120, 53, 15, 0.28)';
    ctx.font = '800 30px Vazirmatn, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('آرش کمانگیر', 18, 122);

    ctx.translate(w * 0.72, h * 0.62);
    ctx.rotate(-0.32);
    ctx.strokeStyle = 'rgba(120, 53, 15, 0.48)';
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.arc(-40, 0, 62, -1.15, 1.15);
    ctx.stroke();

    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-14, -56);
    ctx.lineTo(-42, 0);
    ctx.lineTo(-14, 56);
    ctx.stroke();

    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.moveTo(-42, 0);
    ctx.lineTo(48, 0);
    ctx.stroke();
    ctx.fillStyle = 'rgba(120, 53, 15, 0.58)';
    ctx.beginPath();
    ctx.moveTo(56, 0);
    ctx.lineTo(44, -6);
    ctx.lineTo(44, 6);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  drawDey1819Background(ctx) {
    const g = ctx.createRadialGradient(
      this.width * 0.5, this.height * 0.52, 20,
      this.width * 0.5, this.height * 0.52, this.width * 0.65
    );
    g.addColorStop(0, 'rgba(217, 119, 6, 0.24)');
    g.addColorStop(0.55, 'rgba(180, 83, 9, 0.08)');
    g.addColorStop(1, 'rgba(9, 7, 6, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, this.width, this.height);
  }

  drawSummerBackground(ctx) {
    const w = this.width;
    const h = this.height;
    const waveY = h - 38;
    ctx.save();
    ctx.fillStyle = 'rgba(14, 165, 233, 0.16)';
    ctx.beginPath();
    ctx.moveTo(0, waveY);
    for (let x = 0; x <= w; x += 20) {
      ctx.lineTo(x, waveY + Math.sin(x * 0.03 + this.time * 0.04) * 6);
    }
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  drawSpringClouds(ctx) {
    const drawCloud = (cx, cy, s) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(s, s);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
      ctx.beginPath();
      ctx.arc(-22, 6, 16, 0, Math.PI * 2);
      ctx.arc(-4, -2, 20, 0, Math.PI * 2);
      ctx.arc(18, 4, 16, 0, Math.PI * 2);
      ctx.arc(34, 9, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };
    const drift = (this.time * 0.25) % (this.width + 120);
    drawCloud((drift - 60) % (this.width + 120), 28, 0.95);
    drawCloud((drift + 160) % (this.width + 120), 22, 0.8);
  }

  drawOrdibeheshtUmbrella(ctx) {
    const drawUmbrella = (x, y, scale, color, pattern) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(-0.42);
      ctx.scale(scale, scale);

      ctx.strokeStyle = '#92400e';
      ctx.lineWidth = 4.5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(0, -10);
      ctx.lineTo(0, 46);
      ctx.arc(9, 46, 9, Math.PI, 0, true);
      ctx.stroke();

      ctx.fillStyle = color;
      ctx.strokeStyle = '#78350f';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, 48, Math.PI, 0);
      ctx.quadraticCurveTo(32, -8, 16, 0);
      ctx.quadraticCurveTo(0, -8, -16, 0);
      ctx.quadraticCurveTo(-32, -8, -48, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      if (pattern === 'daisy') {
        [[-22, -18], [0, -28], [22, -18], [-10, -10], [14, -10]].forEach(([dx, dy]) => {
          ctx.fillStyle = '#ffffff';
          ctx.beginPath(); ctx.arc(dx, dy, 5.5, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#eab308';
          ctx.beginPath(); ctx.arc(dx, dy, 2.5, 0, Math.PI * 2); ctx.fill();
        });
      } else if (pattern === 'dot') {
        ctx.fillStyle = 'rgba(255,255,255,0.85)';
        [[-24, -18], [-6, -30], [14, -22], [28, -10], [-12, -10]].forEach(([dx, dy]) => {
          ctx.beginPath(); ctx.arc(dx, dy, 3.8, 0, Math.PI * 2); ctx.fill();
        });
      } else if (pattern === 'heart') {
        ctx.fillStyle = 'rgba(255,255,255,0.88)';
        [[-20, -18], [0, -28], [20, -18]].forEach(([dx, dy]) => {
          ctx.beginPath(); ctx.arc(dx - 2, dy, 3, 0, Math.PI * 2); ctx.arc(dx + 2, dy, 3, 0, Math.PI * 2); ctx.fill();
        });
      }

      ctx.restore();
    };

    drawUmbrella(48, this.height - 46, 0.72, '#60a5fa', 'dot');
    drawUmbrella(108, this.height - 78, 1.18, '#fde047', 'daisy');
    drawUmbrella(176, this.height - 44, 0.70, '#fb7185', 'heart');
  }

  drawCuteButterfly(ctx, p) {
    const pal = p.palette;
    const wing = 0.65 + 0.35 * Math.abs(Math.sin(this.time * 0.24 + p.phase));
    const s = p.size;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(Math.sin(this.time * 0.04 + p.phase) * 0.15);

    [-1, 1].forEach((dir) => {
      ctx.save();
      ctx.scale(dir * wing, 1);
      ctx.fillStyle = pal.wingTop;
      ctx.strokeStyle = pal.stroke;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.ellipse(s * 0.52, -s * 0.25, s * 0.52, s * 0.42, -0.3, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();

      ctx.fillStyle = pal.wingBot;
      ctx.beginPath();
      ctx.ellipse(s * 0.42, s * 0.32, s * 0.38, s * 0.32, 0.25, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();

      ctx.fillStyle = pal.spot;
      ctx.beginPath();
      ctx.arc(s * 0.58, -s * 0.28, s * 0.14, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    ctx.fillStyle = pal.body;
    ctx.beginPath();
    ctx.ellipse(0, 0, s * 0.18, s * 0.52, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = pal.stroke;
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(-2, -s * 0.45); ctx.quadraticCurveTo(-7, -s * 0.85, -10, -s * 0.78);
    ctx.moveTo(2, -s * 0.45); ctx.quadraticCurveTo(7, -s * 0.85, 10, -s * 0.78);
    ctx.stroke();

    ctx.restore();
  }

  drawSummerItem(ctx, p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot || 0);
    const s = p.size * 0.5;
    switch (p.item) {
      case 'flamingo':
        ctx.strokeStyle = '#f472b6'; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.ellipse(0, 4, s * 0.9, s * 0.45, 0, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(-s * 0.6, 2); ctx.quadraticCurveTo(-s * 0.9, -s, -s * 0.2, -s * 0.8); ctx.stroke();
        break;
      case 'watermelon':
        ctx.fillStyle = '#16a34a';
        ctx.beginPath(); ctx.arc(0, -4, s, 0, Math.PI); ctx.fill();
        ctx.fillStyle = '#f43f5e';
        ctx.beginPath(); ctx.arc(0, -4, s * 0.82, 0, Math.PI); ctx.fill();
        break;
      case 'popsicle':
        ctx.fillStyle = '#d97706'; ctx.fillRect(-2, 4, 4, s * 0.7);
        ctx.fillStyle = '#84cc16';
        this.drawRoundedRectPath(ctx, -s * 0.45, -s * 0.8, s * 0.9, s * 1.1, 6);
        ctx.fill();
        break;
      case 'beachball':
        ctx.fillStyle = '#38bdf8'; ctx.beginPath(); ctx.arc(0, 0, s * 0.8, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fde047'; ctx.beginPath(); ctx.arc(0, 0, s * 0.8, 0, Math.PI * 0.65); ctx.lineTo(0, 0); ctx.fill();
        ctx.fillStyle = '#f472b6'; ctx.beginPath(); ctx.arc(0, 0, s * 0.8, Math.PI, Math.PI * 1.65); ctx.lineTo(0, 0); ctx.fill();
        break;
      case 'starfish':
        ctx.fillStyle = '#f97316';
        ctx.beginPath();
        for (let i = 0; i < 10; i += 1) {
          const r = i % 2 === 0 ? s * 0.9 : s * 0.38;
          const a = (i * Math.PI) / 5 - Math.PI / 2;
          if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
          else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
        }
        ctx.closePath(); ctx.fill();
        break;
      case 'sunglasses':
        ctx.fillStyle = '#ec4899';
        ctx.beginPath(); ctx.arc(-s * 0.45, 0, s * 0.42, 0, Math.PI * 2); ctx.arc(s * 0.45, 0, s * 0.42, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#0f172a';
        ctx.beginPath(); ctx.arc(-s * 0.45, 0, s * 0.28, 0, Math.PI * 2); ctx.arc(s * 0.45, 0, s * 0.28, 0, Math.PI * 2); ctx.fill();
        break;
      case 'umbrella':
        ctx.fillStyle = '#22c55e';
        ctx.beginPath(); ctx.arc(0, 2, s * 0.9, Math.PI, 0); ctx.fill();
        ctx.strokeStyle = '#92400e'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(0, 2); ctx.lineTo(0, s * 0.9); ctx.stroke();
        break;
      default:
        ctx.fillStyle = '#0ea5e9';
        ctx.beginPath(); ctx.arc(0, 0, s * 0.65, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }

  drawDandelionStems(ctx) {
    const sway = Math.sin(this.time * 0.025) * 4;
    const drawHead = (bx, by, tx, ty, radius) => {
      ctx.save();
      ctx.strokeStyle = 'rgba(28, 25, 23, 0.72)';
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(bx, by);
      ctx.quadraticCurveTo(bx - 12, (by + ty) * 0.5, tx + sway, ty);
      ctx.stroke();

      ctx.translate(tx + sway, ty);
      ctx.fillStyle = 'rgba(28, 25, 23, 0.85)';
      ctx.beginPath(); ctx.arc(0, 0, 5.5, 0, Math.PI * 2); ctx.fill();
      ctx.lineWidth = 1;
      for (let i = 0; i < 18; i += 1) {
        const a = (i * Math.PI * 2) / 18;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(a) * radius, Math.sin(a) * radius);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(Math.cos(a) * radius, Math.sin(a) * radius, 1.8, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
    };
    drawHead(44, this.height, 58, this.height - 155, 34);
    drawHead(78, this.height, 108, this.height - 102, 26);
  }

  drawDandelionSeed(ctx, p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot || 0);
    ctx.strokeStyle = 'rgba(28, 25, 23, 0.65)';
    ctx.lineWidth = 0.9;
    const count = p.seedStyle === 0 ? 12 : 7;
    for (let i = 0; i < count; i += 1) {
      const a = p.seedStyle === 0 ? (i * Math.PI * 2) / count : -0.9 + (i * 1.8) / count;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(a) * p.size, Math.sin(a) * p.size);
      ctx.stroke();
    }
    ctx.restore();
  }

  drawAutumnLeaf(ctx, p) {
    const s = p.size || 16;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot || 0);
    ctx.fillStyle = p.color;
    ctx.beginPath();
    if (p.leafType === 'oak') {
      ctx.moveTo(0, s * 0.9);
      ctx.bezierCurveTo(-s * 0.55, s * 0.4, -s * 0.6, -s * 0.4, 0, -s * 0.95);
      ctx.bezierCurveTo(s * 0.6, -s * 0.4, s * 0.55, s * 0.4, 0, s * 0.9);
    } else if (p.leafType === 'maple') {
      ctx.moveTo(0, s * 0.75);
      ctx.lineTo(-s * 0.85, s * 0.15);
      ctx.lineTo(-s * 0.42, -s * 0.15);
      ctx.lineTo(-s * 0.65, -s * 0.55);
      ctx.lineTo(-s * 0.18, -s * 0.42);
      ctx.lineTo(0, -s * 0.95);
      ctx.lineTo(s * 0.18, -s * 0.42);
      ctx.lineTo(s * 0.65, -s * 0.55);
      ctx.lineTo(s * 0.42, -s * 0.15);
      ctx.lineTo(s * 0.85, s * 0.15);
      ctx.closePath();
    } else {
      ctx.moveTo(0, s * 0.95);
      ctx.quadraticCurveTo(-s * 0.45, 0, 0, -s * 0.95);
      ctx.quadraticCurveTo(s * 0.45, 0, 0, s * 0.95);
    }
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.75)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, s * 0.75); ctx.lineTo(0, -s * 0.72);
    ctx.stroke();
    ctx.restore();
  }

  drawAzarGroundLeaves(ctx) {
    if (!this.groundLeaves || !this.groundLeaves.length) return;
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
  }

  drawSnowflake(ctx, p) {
    const r = p.r || 8;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot || 0);
    ctx.strokeStyle = `rgba(255,255,255,${p.alpha || 0.85})`;
    ctx.lineWidth = 1.4;
    ctx.lineCap = 'round';
    for (let i = 0; i < 6; i += 1) {
      ctx.rotate(Math.PI / 3);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -r);
      ctx.moveTo(0, -r * 0.55); ctx.lineTo(-r * 0.3, -r * 0.78);
      ctx.moveTo(0, -r * 0.55); ctx.lineTo(r * 0.3, -r * 0.78);
      ctx.stroke();
    }
    ctx.restore();
  }

  drawHaftSinItem(ctx, p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    const s = p.size * 0.45;
    ctx.fillStyle = p.item === 'apple' ? '#ef4444' : p.item === 'coin' ? '#facc15' : '#22c55e';
    ctx.beginPath(); ctx.arc(0, 0, s, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  drawYaldaItem(ctx, p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot || 0);
    const s = p.size * 0.48;
    if (p.item === 'watermelon') {
      ctx.fillStyle = '#16a34a'; ctx.beginPath(); ctx.arc(0, -2, s, 0, Math.PI); ctx.fill();
      ctx.fillStyle = '#f43f5e'; ctx.beginPath(); ctx.arc(0, -2, s * 0.8, 0, Math.PI); ctx.fill();
    } else {
      ctx.fillStyle = p.item === 'pomegranate' ? '#e11d48' : '#fbbf24';
      ctx.beginPath(); ctx.arc(0, 0, s * 0.75, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }

  drawHalloweenBackground(ctx) {
    ctx.save();
    ctx.strokeStyle = 'rgba(255,255,255,0.16)';
    ctx.lineWidth = 1;
    for (let r = 20; r <= 90; r += 22) {
      ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI / 2); ctx.stroke();
    }
    ctx.restore();
  }

  drawHalloweenItem(ctx, p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    const s = p.size * 0.45;
    if (p.item === 'pumpkin') {
      ctx.fillStyle = '#f97316';
      ctx.beginPath(); ctx.ellipse(0, 0, s, s * 0.78, 0, 0, Math.PI * 2); ctx.fill();
    } else if (p.item === 'ghost') {
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath(); ctx.arc(0, -2, s * 0.7, Math.PI, 0); ctx.lineTo(s * 0.7, s * 0.8); ctx.lineTo(-s * 0.7, s * 0.8); ctx.closePath(); ctx.fill();
    } else {
      ctx.fillStyle = '#581c87';
      ctx.beginPath(); ctx.moveTo(0, -s); ctx.lineTo(-s, s * 0.6); ctx.lineTo(s, s * 0.6); ctx.closePath(); ctx.fill();
    }
    ctx.restore();
  }

  drawArborItem(ctx, p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.fillStyle = '#78350f'; ctx.fillRect(-3, 0, 6, 12);
    ctx.fillStyle = '#16a34a'; ctx.beginPath(); ctx.arc(0, -6, 10, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  drawMensItem(ctx, p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.fillStyle = p.item === 'gift' ? '#1d4ed8' : p.item === 'tie' ? '#334155' : '#0284c7';
    ctx.fillRect(-9, -9, 18, 18);
    ctx.restore();
  }

  drawBonfire(ctx) {
    const cx = this.width * 0.5;
    const by = this.height - 22;
    ctx.save();
    const flick = Math.sin(this.time * 0.28) * 6;
    const g = ctx.createRadialGradient(cx, by - 25, 10, cx, by - 25, 120);
    g.addColorStop(0, 'rgba(249,115,22,0.45)');
    g.addColorStop(1, 'rgba(249,115,22,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, this.width, this.height);

    ctx.fillStyle = '#f97316';
    ctx.beginPath();
    ctx.moveTo(cx - 34, by);
    ctx.quadraticCurveTo(cx - 20, by - 68 + flick, cx, by - 88 + flick);
    ctx.quadraticCurveTo(cx + 20, by - 68 - flick, cx + 34, by);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    ctx.moveTo(cx - 18, by);
    ctx.quadraticCurveTo(cx, by - 56 - flick, cx + 18, by);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = '#451a03';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(cx - 38, by + 2); ctx.lineTo(cx + 38, by - 6);
    ctx.moveTo(cx - 38, by - 6); ctx.lineTo(cx + 38, by + 2);
    ctx.stroke();
    ctx.restore();
  }

  drawHeart(ctx, x, y, size, color, outlined) {
    ctx.save();
    ctx.translate(x, y);
    ctx.beginPath();
    ctx.moveTo(0, size * 0.35);
    ctx.bezierCurveTo(-size, -size * 0.35, -size * 0.5, -size, 0, -size * 0.35);
    ctx.bezierCurveTo(size * 0.5, -size, size, -size * 0.35, 0, size * 0.35);
    if (outlined) {
      ctx.strokeStyle = color; ctx.lineWidth = 2; ctx.stroke();
    } else {
      ctx.fillStyle = color; ctx.fill();
    }
    ctx.restore();
  }

  drawNewYearSkyGlow(ctx) {
    const g = ctx.createRadialGradient(
      this.width * 0.5, this.height * 0.32, 20,
      this.width * 0.5, this.height * 0.32, this.width * 0.72
    );
    g.addColorStop(0, 'rgba(56, 189, 248, 0.22)');
    g.addColorStop(0.55, 'rgba(168, 85, 247, 0.12)');
    g.addColorStop(1, 'rgba(11, 16, 38, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, this.width, this.height);
  }

  drawBackgroundXmasTree(ctx, isNewYear) {
    const cx = this.width - 72;
    const baseY = this.height - 14;
    ctx.save();
    ctx.translate(cx, baseY);

    ctx.fillStyle = isNewYear ? '#78350f' : '#92400e';
    ctx.fillRect(-10, -28, 20, 28);

    const tiers = [
      { y: -24, w: 62, h: 68 },
      { y: -62, w: 50, h: 60 },
      { y: -98, w: 36, h: 52 },
    ];
    tiers.forEach((t) => {
      ctx.fillStyle = isNewYear ? '#15803d' : '#0f766e';
      ctx.beginPath();
      ctx.moveTo(0, t.y - t.h);
      ctx.lineTo(-t.w, t.y);
      ctx.lineTo(t.w, t.y);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = 'rgba(255, 255, 255, 0.78)';
      ctx.beginPath();
      ctx.moveTo(0, t.y - t.h);
      ctx.lineTo(-t.w * 0.48, t.y - t.h * 0.46);
      ctx.quadraticCurveTo(0, t.y - t.h * 0.35, t.w * 0.48, t.y - t.h * 0.46);
      ctx.closePath();
      ctx.fill();
    });

    const lights = [
      { x: -18, y: -42, c: '#facc15' },
      { x: 16, y: -38, c: '#f43f5e' },
      { x: -4, y: -56, c: '#38bdf8' },
      { x: 14, y: -76, c: '#fde047' },
      { x: -14, y: -82, c: '#f472b6' },
      { x: 0, y: -112, c: '#4ade80' },
    ];
    lights.forEach((l, i) => {
      const glow = 0.6 + 0.4 * Math.sin(this.time * 0.1 + i * 1.3);
      ctx.fillStyle = l.c;
      ctx.globalAlpha = glow;
      ctx.beginPath();
      ctx.arc(l.x, l.y, isNewYear ? 4.5 : 3.5, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;

    ctx.fillStyle = '#fde047';
    ctx.beginPath();
    ctx.arc(0, -154, 7.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  spawnFirework() {
    const colors = ['#f472b6', '#38bdf8', '#fde047', '#4ade80', '#fb923c', '#c084fc'];
    this.fireworks.push({
      x: this.rand(this.width * 0.15, this.width * 0.85),
      y: this.height + 10,
      targetY: this.rand(this.height * 0.14, this.height * 0.48),
      vy: this.rand(-7.5, -5.2),
      color: colors[Math.floor(Math.random() * colors.length)],
    });
  }

  updateAndDrawFireworks(ctx) {
    if (Math.random() < 0.035 && this.fireworks.length < 4) {
      this.spawnFirework();
    }

    for (let i = this.fireworks.length - 1; i >= 0; i -= 1) {
      const fw = this.fireworks[i];
      fw.y += fw.vy;
      ctx.fillStyle = fw.color;
      ctx.beginPath();
      ctx.arc(fw.x, fw.y, 2.8, 0, Math.PI * 2);
      ctx.fill();

      if (fw.y <= fw.targetY) {
        const count = 24;
        for (let s = 0; s < count; s += 1) {
          const angle = (s * Math.PI * 2) / count + this.rand(-0.1, 0.1);
          const speed = this.rand(1.4, 3.8);
          this.fireworkSparks.push({
            x: fw.x,
            y: fw.y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            life: 1,
            decay: this.rand(0.015, 0.03),
            color: fw.color,
            size: this.rand(1.8, 3.4),
          });
        }
        this.fireworks.splice(i, 1);
      }
    }

    for (let i = this.fireworkSparks.length - 1; i >= 0; i -= 1) {
      const sp = this.fireworkSparks[i];
      sp.x += sp.vx;
      sp.y += sp.vy;
      sp.vy += 0.04;
      sp.life -= sp.decay;
      if (sp.life <= 0) {
        this.fireworkSparks.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.globalAlpha = Math.max(0, sp.life);
      ctx.fillStyle = sp.color;
      ctx.beginPath();
      ctx.arc(sp.x, sp.y, sp.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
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
