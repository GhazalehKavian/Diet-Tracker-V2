/* =========================================================================
   SeasonalMotionEngine: موتور گرافیکی Canvas برای تمام موشن‌های ۱۲ ماه و مناسبت‌ها
   ========================================================================= */
export class SeasonalMotionEngine {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.effect = 'blossom';
    this.subItem = null;
    this.particles = [];
    this.fireworks = [];
    this.fireworkSparks = [];
    this.summerState = null;
    this.width = 460;
    this.height = 460;
    this.time = 0;
    this.bikeX = 520;
    this.rafId = null;

    this._onResize = () => this.resize();
    this.resize();
    window.addEventListener('resize', this._onResize);
    this.loop();
  }

  resize() {
    if (!this.canvas || !this.canvas.parentElement) return;
    const rect = this.canvas.parentElement.getBoundingClientRect();
    if (rect.width < 10 || rect.height < 10) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = rect.width;
    this.height = rect.height;
    this.canvas.width = Math.floor(rect.width * dpr);
    this.canvas.height = Math.floor(rect.height * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  setEffect(effect, subItem = null) {
    if (this.effect === effect && this.subItem === subItem) return;
    this.effect = effect;
    this.subItem = subItem;
    this.initParticles();
  }

  initParticles() {
    this.particles = [];
    this.fireworks = [];
    this.fireworkSparks = [];
    this.bikeX = this.width + 120;

    const w = this.width || 460;
    const h = this.height || 460;

    if (this.effect === 'blossom' || this.effect === 'nowruz' || this.effect === 'womens') {
      const colors = ['#ec4899', '#f43f5e', '#fb923c', '#c084fc', '#f472b6'];
      for (let i = 0; i < 20; i += 1) {
        this.particles.push({
          x: Math.random() * w, y: Math.random() * h,
          vx: 0.35 + Math.random() * 0.65, vy: 0.55 + Math.random() * 0.8,
          size: 7 + Math.random() * 7, angle: Math.random() * Math.PI * 2,
          va: (Math.random() - 0.5) * 0.03,
          color: colors[i % colors.length],
        });
      }
    } else if (this.effect === 'ordibeheshtgan') {
      const colors = ['#10b981', '#34d399', '#eab308', '#cbd5e1'];
      for (let i = 0; i < 22; i += 1) {
        this.particles.push({
          x: Math.random() * w, y: Math.random() * h,
          vx: 0.25 + Math.random() * 0.45, vy: 0.45 + Math.random() * 0.6,
          size: 7 + Math.random() * 7, angle: Math.random() * Math.PI * 2,
          va: (Math.random() - 0.5) * 0.025,
          color: colors[i % colors.length],
        });
      }
    } else if (this.effect === 'khordadgan') {
      for (let i = 0; i < 26; i += 1) {
        this.particles.push({
          x: Math.random() * w, y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.45, vy: -0.35 - Math.random() * 0.55,
          size: 2.5 + Math.random() * 3.5, phase: Math.random() * Math.PI * 2,
          isLily: i % 5 === 0,
        });
      }
    } else if (this.effect === 'amordadgan') {
      for (let i = 0; i < 24; i += 1) {
        this.particles.push({
          x: Math.random() * w, y: Math.random() * h,
          vx: 0.15 + Math.random() * 0.35, vy: 0.3 + Math.random() * 0.55,
          size: 5 + Math.random() * 6, angle: Math.random() * Math.PI * 2,
          va: (Math.random() - 0.5) * 0.025, phase: Math.random() * Math.PI * 2,
          kind: i % 4 === 0 ? 'flower' : (i % 3 === 0 ? 'spark' : 'leaf'),
        });
      }
    } else if (this.effect === 'mehregan') {
      for (let i = 0; i < 22; i += 1) {
        this.particles.push({
          x: Math.random() * w, y: Math.random() * h,
          vx: 0.25 + Math.random() * 0.55, vy: 0.55 + Math.random() * 0.8,
          size: 8 + Math.random() * 7,
          angle: Math.random() * Math.PI * 2, va: (Math.random() - 0.5) * 0.035,
          leafType: i % 4,
          isSpark: i % 4 === 0,
        });
      }
    } else if (this.effect === 'abangan') {
      for (let i = 0; i < 28; i += 1) {
        this.particles.push({
          x: Math.random() * w, y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.45,
          vy: i % 3 === 0 ? (-0.4 - Math.random() * 0.45) : (0.55 + Math.random() * 0.7),
          size: 2.2 + Math.random() * 3.2,
          phase: Math.random() * Math.PI * 2,
          isGold: i % 3 === 0,
        });
      }
    } else if (this.effect === 'azargan') {
      for (let i = 0; i < 36; i += 1) {
        this.particles.push({
          kind: i < 16 ? 'star' : 'ember',
          x: i < 16 ? Math.random() * w : (w * 0.35 + Math.random() * w * 0.3),
          y: i < 16 ? Math.random() * (h * 0.48) : (h - 65 - Math.random() * 110),
          vx: (Math.random() - 0.5) * 0.8,
          vy: -0.9 - Math.random() * 1.4,
          size: i < 16 ? (1.0 + Math.random() * 1.4) : (1.8 + Math.random() * 2.8),
          phase: Math.random() * Math.PI * 2,
        });
      }
    } else if (this.effect === 'springRainFlowers') {
      for (let i = 0; i < 36; i += 1) {
        this.particles.push({
          kind: i < 28 ? 'rain' : 'leaf',
          x: Math.random() * w, y: Math.random() * h,
          vx: 0.6 + Math.random() * 0.5, vy: i < 28 ? (3.5 + Math.random() * 2.5) : (0.7 + Math.random() * 0.7),
          size: i < 28 ? (9 + Math.random() * 7) : (5 + Math.random() * 5),
          angle: Math.random() * Math.PI * 2, va: (Math.random() - 0.5) * 0.04,
        });
      }
    } else if (this.effect === 'butterflies') {
      for (let i = 0; i < 12; i += 1) {
        this.particles.push({
          x: Math.random() * w, y: Math.random() * h,
          vx: (Math.random() - 0.5) * 1.1, vy: (Math.random() - 0.5) * 0.7,
          size: 9 + Math.random() * 8, phase: Math.random() * Math.PI * 2,
          palette: i % 6,
        });
      }
    } else if (this.effect === 'goldenSparkle' || this.effect === 'dey_18_19') {
      for (let i = 0; i < 26; i += 1) {
        this.particles.push({
          x: Math.random() * w, y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.4, vy: -0.35 - Math.random() * 0.55,
          size: 1.5 + Math.random() * 2.8, phase: Math.random() * Math.PI * 2,
        });
      }
    } else if (this.effect === 'tirgan') {
      for (let i = 0; i < 28; i += 1) {
        this.particles.push({
          x: Math.random() * w, y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.5, vy: i % 3 === 0 ? (0.9 + Math.random() * 0.9) : (-0.3 - Math.random() * 0.5),
          size: i % 3 === 0 ? (2.5 + Math.random() * 2.5) : (1.8 + Math.random() * 2.2),
          phase: Math.random() * Math.PI * 2, isDrop: i % 3 === 0,
        });
      }
    } else if (this.effect === 'summerVacation') {
      this.summerState = {
        boatX: -40,
        crabX: w * 0.65,
        crabDir: 1,
        coconutsFalling: [{ x: 46, y: h - 148, vy: 0, active: false, timer: 1.5 }],
        gulls: [
          { x: w * 0.2, y: 78, vx: 0.55, phase: 0 },
          { x: w * 0.55, y: 108, vx: 0.42, phase: 1.7 },
          { x: w * 0.8, y: 66, vx: 0.48, phase: 3.1 },
        ],
      };
      const skyItems = ['flamingo', 'watermelon', 'popsicle', 'sunglasses', 'beachball', 'umbrella', 'starfish', 'shell'];
      for (let i = 0; i < 6; i += 1) {
        this.particles.push({
          kind: skyItems[i % skyItems.length],
          x: Math.random() * w, y: 40 + Math.random() * (h * 0.45),
          vx: (Math.random() < 0.5 ? -1 : 1) * (0.25 + Math.random() * 0.3),
          vy: 0.15 + Math.random() * 0.2,
          size: 16 + Math.random() * 5,
          angle: (Math.random() - 0.5) * 0.25,
          va: (Math.random() - 0.5) * 0.01,
          phase: Math.random() * Math.PI * 2,
        });
      }
    } else if (this.effect === 'dandelions') {
      for (let i = 0; i < 22; i += 1) {
        this.particles.push({
          kind: i % 5 === 0 ? 'butterfly' : 'seed',
          x: Math.random() * w, y: Math.random() * h,
          vx: 0.55 + Math.random() * 0.9, vy: -0.25 - Math.random() * 0.55,
          size: 6 + Math.random() * 7, angle: Math.random() * Math.PI * 2,
          phase: Math.random() * Math.PI * 2, style: i % 2,
        });
      }
    } else if (this.effect === 'autumnLeaves' || this.effect === 'crimsonLeaves') {
      const isAzar = this.effect === 'crimsonLeaves';
      for (let i = 0; i < (isAzar ? 24 : 18); i += 1) {
        this.particles.push({
          x: Math.random() * w, y: Math.random() * h,
          vx: isAzar ? (1.4 + Math.random() * 1.4) : (0.3 + Math.random() * 0.6),
          vy: 0.65 + Math.random() * 0.9,
          size: 9 + Math.random() * 8,
          angle: Math.random() * Math.PI * 2, va: (Math.random() - 0.5) * 0.04,
          leafType: i % 4,
        });
      }
    } else if (this.effect === 'rain') {
      for (let i = 0; i < 42; i += 1) {
        this.particles.push({
          x: Math.random() * w, y: Math.random() * h,
          vx: 0.7, vy: 4.5 + Math.random() * 3,
          size: 10 + Math.random() * 9,
        });
      }
    } else if (this.effect === 'snowXmas' || this.effect === 'blizzard' || this.effect === 'sprout') {
      const count = this.effect === 'blizzard' ? 40 : 28;
      for (let i = 0; i < count; i += 1) {
        this.particles.push({
          x: Math.random() * w, y: Math.random() * h,
          vx: this.effect === 'blizzard' ? (1.2 + Math.random() * 1.2) : ((Math.random() - 0.5) * 0.6),
          vy: 0.6 + Math.random() * 1.1,
          size: 5 + Math.random() * 7,
          angle: Math.random() * Math.PI * 2, va: (Math.random() - 0.5) * 0.025,
          style: i % 6,
        });
      }
    } else if (this.effect === 'newyear') {
      for (let i = 0; i < 24; i += 1) {
        this.particles.push({
          x: Math.random() * w, y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.4, vy: 0.5 + Math.random() * 0.8,
          size: 4 + Math.random() * 4, angle: Math.random() * Math.PI * 2, style: i % 6,
        });
      }
      this.spawnFirework();
    } else if (this.effect === 'yalda') {
      for (let i = 0; i < 16; i += 1) {
        this.particles.push({
          kind: i % 2 === 0 ? 'pomegranate' : 'watermelon',
          x: Math.random() * w, y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.35, vy: 0.4 + Math.random() * 0.5,
          size: 9 + Math.random() * 7, angle: Math.random() * Math.PI * 2,
          va: (Math.random() - 0.5) * 0.02,
        });
      }
    } else if (this.effect === 'halloween') {
      for (let i = 0; i < 14; i += 1) {
        this.particles.push({
          kind: i % 3 === 0 ? 'pumpkin' : (i % 3 === 1 ? 'bat' : 'ghost'),
          x: Math.random() * w, y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.8, vy: (Math.random() - 0.5) * 0.4,
          size: 10 + Math.random() * 8, phase: Math.random() * Math.PI * 2,
        });
      }
    } else if (this.effect === 'arbor') {
      for (let i = 0; i < 14; i += 1) {
        this.particles.push({
          x: Math.random() * w, y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.4, vy: 0.45 + Math.random() * 0.5,
          size: 8 + Math.random() * 7, angle: Math.random() * Math.PI * 2,
        });
      }
    } else if (this.effect === 'sepandarmazgan') {
      for (let i = 0; i < 20; i += 1) {
        this.particles.push({
          x: Math.random() * w, y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.4, vy: -0.45 - Math.random() * 0.7,
          size: 6 + Math.random() * 8, phase: Math.random() * Math.PI * 2,
          color: i % 2 === 0 ? '#ec4899' : '#f43f5e',
        });
      }
    } else if (this.effect === 'chaharshanbesuri') {
      for (let i = 0; i < 36; i += 1) {
        this.particles.push({
          x: w * 0.15 + Math.random() * w * 0.7,
          y: h - Math.random() * h * 0.45,
          vx: (Math.random() - 0.5) * 0.9, vy: -1.2 - Math.random() * 1.8,
          size: 2 + Math.random() * 3.5, life: 0.4 + Math.random() * 0.6,
        });
      }
    } else if (this.effect === 'mens') {
      const kinds = ['tie', 'glasses', 'watch'];
      for (let i = 0; i < 12; i += 1) {
        this.particles.push({
          kind: kinds[i % 3],
          x: Math.random() * w, y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.3, vy: 0.3 + Math.random() * 0.4,
          size: 11 + Math.random() * 5, angle: (Math.random() - 0.5) * 0.4,
        });
      }
    }
  }

  loop() {
    this.time += 0.016;
    this.updateAndDraw();
    this.rafId = requestAnimationFrame(() => this.loop());
  }

  stop() {
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    window.removeEventListener('resize', this._onResize);
  }

  updateAndDraw() {
    const ctx = this.ctx;
    const w = this.width;
    const h = this.height;
    ctx.clearRect(0, 0, w, h);

    if (this.effect === 'nowruz' && this.subItem === 'haftsin_full') {
      this.drawFullHaftSinScene(ctx);
    } else if (this.effect === 'dey_18_19') {
      this.drawDey1819Background(ctx);
    } else if (this.effect === 'khordadgan') {
      this.drawKhordadganScene(ctx);
    } else if (this.effect === 'amordadgan') {
      this.drawAmordadganScene(ctx);
    } else if (this.effect === 'mehregan') {
      this.drawMehreganScene(ctx);
    } else if (this.effect === 'abangan') {
      this.drawAbanganScene(ctx);
    } else if (this.effect === 'azargan') {
      this.drawAzarganScene(ctx);
    } else if (this.effect === 'goldenSparkle') {
      this.drawTirArashScene(ctx, false);
    } else if (this.effect === 'tirgan') {
      this.drawTirArashScene(ctx, true);
    } else if (this.effect === 'springRainFlowers') {
      this.drawSpringClouds(ctx);
      this.drawOrdibeheshtUmbrella(ctx);
    } else if (this.effect === 'summerVacation') {
      this.drawSummerBackground(ctx);
    } else if (this.effect === 'dandelions') {
      this.drawDandelionPlants(ctx);
    } else if (this.effect === 'crimsonLeaves') {
      this.drawAzarWindLines(ctx);
      this.drawAzarGroundLeaves(ctx);
    } else if (this.effect === 'snowXmas') {
      this.drawBackgroundXmasTree(ctx, false);
    } else if (this.effect === 'newyear') {
      this.drawNewYearSkyGlow(ctx);
      this.drawBackgroundXmasTree(ctx, true);
      this.updateAndDrawFireworks(ctx);
    } else if (this.effect === 'chaharshanbesuri') {
      this.drawBonfire(ctx);
    } else if (this.effect === 'blossom') {
      this.drawFarvardinBicycle(ctx);
    }

    for (const p of this.particles) {
      if (this.effect === 'blossom' || this.effect === 'nowruz' || this.effect === 'womens') {
        p.x += p.vx + Math.sin(this.time + p.angle) * 0.25;
        p.y += p.vy;
        p.angle += p.va;
        if (p.y > h + 20) { p.y = -20; p.x = Math.random() * w; }
        if (p.x > w + 25) { p.x = -20; }
        this.drawSpringBlossom(ctx, p);
      } else if (this.effect === 'ordibeheshtgan') {
        p.x += p.vx + Math.sin(this.time + p.angle) * 0.25;
        p.y += p.vy;
        p.angle += p.va;
        if (p.y > h + 20) { p.y = -20; p.x = Math.random() * w; }
        if (p.x > w + 25) { p.x = -20; }
        this.drawSpringBlossom(ctx, p);
      } else if (this.effect === 'khordadgan') {
        p.x += p.vx + Math.sin(this.time * 1.4 + p.phase) * 0.35;
        p.y += p.vy;
        if (p.y < -16) { p.y = h + 16; p.x = Math.random() * w; }
        if (p.isLily) {
          this.drawKhordadLily(ctx, p.x, p.y, p.size + 4, '#ffffff', '#6366f1');
        } else {
          const alpha = 0.35 + 0.4 * Math.abs(Math.sin(this.time * 2.5 + p.phase));
          ctx.fillStyle = `rgba(14, 165, 233, ${alpha})`;
          ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.fill();
        }
      } else if (this.effect === 'amordadgan') {
        p.x += p.vx + Math.sin(this.time * 1.2 + p.phase) * 0.25;
        p.y += p.vy;
        p.angle += p.va;
        if (p.y > h + 16) { p.y = -16; p.x = Math.random() * w; }
        if (p.x > w + 16) { p.x = -16; }
        if (p.kind === 'flower') {
          ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.angle);
          for (let a = 0; a < 5; a += 1) {
            ctx.rotate((Math.PI * 2) / 5);
            ctx.fillStyle = 'rgba(255, 255, 255, 0.88)';
            ctx.beginPath(); ctx.ellipse(0, -p.size * 0.5, p.size * 0.32, p.size * 0.45, 0, 0, Math.PI * 2); ctx.fill();
          }
          ctx.fillStyle = '#eab308';
          ctx.beginPath(); ctx.arc(0, 0, p.size * 0.22, 0, Math.PI * 2); ctx.fill();
          ctx.restore();
        } else if (p.kind === 'spark') {
          const alpha = 0.35 + 0.5 * Math.abs(Math.sin(this.time * 2.6 + p.phase));
          ctx.fillStyle = `rgba(234, 179, 8, ${alpha})`;
          ctx.beginPath(); ctx.arc(p.x, p.y, p.size * 0.38, 0, Math.PI * 2); ctx.fill();
        } else {
          ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.angle);
          ctx.fillStyle = 'rgba(22, 163, 74, 0.65)';
          ctx.beginPath(); ctx.ellipse(0, 0, p.size, p.size * 0.42, 0, 0, Math.PI * 2); ctx.fill();
          ctx.restore();
        }
      } else if (this.effect === 'mehregan') {
        if (p.isSpark) {
          p.x += (Math.random() - 0.5) * 0.6;
          p.y -= 0.7 + Math.random() * 0.6;
          if (p.y < h * 0.35) { p.x = w - 48 + (Math.random() * 24 - 12); p.y = h - 55; }
          ctx.fillStyle = `rgba(251, 191, 36, ${0.45 + 0.45 * Math.random()})`;
          ctx.beginPath(); ctx.arc(p.x, p.y, 2.2, 0, Math.PI * 2); ctx.fill();
        } else {
          p.x += p.vx + Math.sin(this.time + p.angle) * 0.3;
          p.y += p.vy; p.angle += p.va;
          if (p.y > h + 20) { p.y = -20; p.x = Math.random() * w; }
          if (p.x > w + 25) { p.x = -20; }
          this.drawAutumnLeaf(ctx, p);
        }
      } else if (this.effect === 'abangan') {
        p.x += p.vx + Math.sin(this.time * 1.5 + p.phase) * 0.3;
        p.y += p.vy;
        if (p.isGold) {
          if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
          const alpha = 0.35 + 0.5 * Math.abs(Math.sin(this.time * 2.5 + p.phase));
          ctx.fillStyle = `rgba(250, 204, 21, ${alpha})`;
          ctx.beginPath(); ctx.arc(p.x, p.y, p.size * 0.75, 0, Math.PI * 2); ctx.fill();
        } else {
          if (p.y > h + 12) { p.y = -12; p.x = Math.random() * w; }
          ctx.fillStyle = 'rgba(125, 211, 252, 0.65)';
          ctx.beginPath(); ctx.ellipse(p.x, p.y, p.size * 0.55, p.size, 0, 0, Math.PI * 2); ctx.fill();
        }
      } else if (this.effect === 'azargan') {
        if (p.kind === 'star') {
          const twinkle = 0.35 + 0.65 * Math.abs(Math.sin(this.time * 2.2 + p.phase));
          ctx.fillStyle = `rgba(255, 255, 255, ${twinkle})`;
          ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.fill();
        } else {
          p.x += p.vx + Math.sin(this.time * 2.5 + p.phase) * 0.45;
          p.y += p.vy;
          if (p.y < h * 0.16) {
            p.x = w * 0.38 + Math.random() * w * 0.24;
            p.y = h - 75;
          }
          const alpha = 0.45 + 0.5 * Math.abs(Math.sin(this.time * 4 + p.phase));
          ctx.fillStyle = `rgba(251, 191, 36, ${alpha})`;
          ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.fill();
        }
      } else if (this.effect === 'springRainFlowers') {
        p.x += p.vx; p.y += p.vy;
        if (p.y > h + 20) { p.y = -20; p.x = Math.random() * w; }
        if (p.x > w + 20) p.x = -10;
        if (p.kind === 'rain') {
          ctx.strokeStyle = 'rgba(14, 165, 233, 0.45)';
          ctx.lineWidth = 1.4;
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - 2, p.y + p.size); ctx.stroke();
        } else {
          p.angle += p.va;
          ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.angle);
          ctx.fillStyle = 'rgba(34, 197, 94, 0.72)';
          ctx.beginPath(); ctx.ellipse(0, 0, p.size, p.size * 0.45, 0, 0, Math.PI * 2); ctx.fill();
          ctx.restore();
        }
      } else if (this.effect === 'butterflies') {
        p.x += p.vx + Math.sin(this.time * 1.6 + p.phase) * 0.4;
        p.y += p.vy + Math.cos(this.time * 1.2 + p.phase) * 0.35;
        if (p.x < -20) p.x = w + 20; if (p.x > w + 20) p.x = -20;
        if (p.y < -20) p.y = h + 20; if (p.y > h + 20) p.y = -20;
        this.drawCuteButterfly(ctx, p);
      } else if (this.effect === 'goldenSparkle' || this.effect === 'dey_18_19') {
        p.x += p.vx; p.y += p.vy;
        if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
        const alpha = 0.35 + 0.5 * Math.abs(Math.sin(this.time * 2.4 + p.phase));
        ctx.fillStyle = `rgba(251, 191, 36, ${alpha})`;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.fill();
      } else if (this.effect === 'tirgan') {
        p.x += p.vx; p.y += p.vy;
        if (p.isDrop) {
          if (p.y > h + 10) { p.y = -10; p.x = Math.random() * w; }
          ctx.fillStyle = 'rgba(14, 165, 233, 0.55)';
          ctx.beginPath(); ctx.ellipse(p.x, p.y, p.size * 0.55, p.size, 0, 0, Math.PI * 2); ctx.fill();
        } else {
          if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
          const alpha = 0.35 + 0.5 * Math.abs(Math.sin(this.time * 2.4 + p.phase));
          ctx.fillStyle = `rgba(251, 191, 36, ${alpha})`;
          ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.fill();
        }
      } else if (this.effect === 'summerVacation') {
        p.x += p.vx + Math.sin(this.time * 2.1 + p.phase) * 0.55;
        p.y += p.vy + Math.cos(this.time * 1.6 + p.phase) * 0.25;
        p.angle += p.va;
        if (p.y > h + 26) { p.y = -24; p.x = Math.random() * w; }
        if (p.x < -26) p.x = w + 24;
        if (p.x > w + 26) p.x = -24;
        this.drawSummerItem(ctx, p);
      } else if (this.effect === 'dandelions') {
        p.x += p.vx + Math.sin(this.time + p.phase) * 0.25;
        p.y += p.vy + Math.cos(this.time + p.phase) * 0.2;
        if (p.x > w + 20 || p.y < -20) { p.x = 30 + Math.random() * 50; p.y = h - 70 - Math.random() * 70; }
        this.drawDandelionParticle(ctx, p);
      } else if (this.effect === 'autumnLeaves' || this.effect === 'crimsonLeaves') {
        p.x += p.vx + Math.sin(this.time + p.angle) * 0.35;
        p.y += p.vy; p.angle += p.va;
        if (p.y > h + 20) { p.y = -20; p.x = Math.random() * w; }
        if (p.x > w + 25) { p.x = -20; }
        this.drawAutumnLeaf(ctx, p);
      } else if (this.effect === 'rain') {
        p.x += p.vx; p.y += p.vy;
        if (p.y > h + 20) { p.y = -20; p.x = Math.random() * w; }
        if (p.x > w + 20) p.x = -10;
        ctx.strokeStyle = 'rgba(51, 65, 85, 0.38)';
        ctx.lineWidth = 1.3;
        ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - 2.5, p.y + p.size); ctx.stroke();
      } else if (this.effect === 'snowXmas' || this.effect === 'blizzard' || this.effect === 'sprout' || this.effect === 'newyear') {
        p.x += p.vx + Math.sin(this.time + p.angle) * 0.2;
        p.y += p.vy; p.angle += (p.va || 0);
        if (p.y > h + 20) { p.y = -20; p.x = Math.random() * w; }
        if (p.x > w + 20) p.x = -20; if (p.x < -20) p.x = w + 20;
        this.drawSnowflake(ctx, p);
      } else if (this.effect === 'yalda') {
        p.x += p.vx; p.y += p.vy; p.angle += p.va;
        if (p.y > h + 20) { p.y = -20; p.x = Math.random() * w; }
        this.drawYaldaItem(ctx, p);
      } else if (this.effect === 'halloween') {
        p.x += p.vx + Math.sin(this.time + p.phase) * 0.3;
        p.y += p.vy + Math.cos(this.time + p.phase) * 0.25;
        if (p.x < -20) p.x = w + 20; if (p.x > w + 20) p.x = -20;
        if (p.y < -20) p.y = h + 20; if (p.y > h + 20) p.y = -20;
        this.drawHalloweenItem(ctx, p);
      } else if (this.effect === 'arbor') {
        p.x += p.vx; p.y += p.vy;
        if (p.y > h + 20) { p.y = -20; p.x = Math.random() * w; }
        this.drawArborItem(ctx, p);
      } else if (this.effect === 'sepandarmazgan') {
        p.x += p.vx + Math.sin(this.time + p.phase) * 0.25;
        p.y += p.vy;
        if (p.y < -20) { p.y = h + 20; p.x = Math.random() * w; }
        this.drawHeart(ctx, p.x, p.y, p.size, p.color);
      } else if (this.effect === 'chaharshanbesuri') {
        p.x += p.vx; p.y += p.vy;
        if (p.y < h * 0.25) { p.x = w * 0.15 + Math.random() * w * 0.7; p.y = h - 10; }
        ctx.fillStyle = `rgba(251, 146, 60, ${0.4 + 0.5 * Math.random()})`;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.fill();
      } else if (this.effect === 'mens') {
        p.x += p.vx; p.y += p.vy;
        if (p.y > h + 20) { p.y = -20; p.x = Math.random() * w; }
        this.drawMensItem(ctx, p);
      }
    }
  }

  /* ── صحنه‌های جشن‌های ایرانی جدید ─────────────────────────────────────── */
  drawKhordadganScene(ctx) {
    const w = this.width;
    const h = this.height;
    ctx.save();
    for (let wave = 0; wave < 2; wave += 1) {
      ctx.fillStyle = wave === 0 ? 'rgba(20, 184, 166, 0.22)' : 'rgba(56, 189, 248, 0.18)';
      ctx.beginPath();
      const baseY = h - 32 - wave * 12;
      ctx.moveTo(0, h);
      for (let x = 0; x <= w; x += 16) {
        ctx.lineTo(x, baseY + Math.sin(x * 0.03 + this.time * 2 + wave) * 6);
      }
      ctx.lineTo(w, h);
      ctx.closePath();
      ctx.fill();
    }
    this.drawKhordadLily(ctx, w * 0.22, h - 24, 16, '#ffffff', '#6366f1');
    this.drawKhordadLily(ctx, w * 0.78, h - 20, 14, '#fef9c3', '#14b8a6');
    ctx.restore();
  }

  drawKhordadLily(ctx, x, y, size, petalColor, centerColor) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = 'rgba(22, 163, 74, 0.5)';
    ctx.beginPath();
    ctx.ellipse(0, 4, size * 0.9, size * 0.35, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = petalColor;
    for (let i = 0; i < 6; i += 1) {
      ctx.save();
      ctx.rotate((i * Math.PI) / 3);
      ctx.beginPath();
      ctx.ellipse(0, -size * 0.38, size * 0.22, size * 0.42, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    ctx.fillStyle = centerColor;
    ctx.beginPath();
    ctx.arc(0, 0, size * 0.18, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  drawAmordadganScene(ctx) {
    const w = this.width;
    const h = this.height;
    ctx.save();
    const g = ctx.createRadialGradient(w * 0.5, h * 0.25, 10, w * 0.5, h * 0.25, w * 0.6);
    g.addColorStop(0, 'rgba(250, 204, 21, 0.22)');
    g.addColorStop(1, 'rgba(20, 83, 45, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    ctx.restore();
  }

  drawMehreganScene(ctx) {
    const w = this.width;
    const h = this.height;
    ctx.save();
    const g = ctx.createRadialGradient(w - 48, h - 42, 8, w - 48, h - 42, 110);
    g.addColorStop(0, 'rgba(251, 191, 36, 0.28)');
    g.addColorStop(1, 'rgba(69, 10, 10, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    ctx.restore();
  }

  drawAbanganScene(ctx) {
    const w = this.width;
    const h = this.height;
    ctx.save();
    ctx.fillStyle = 'rgba(56, 189, 248, 0.18)';
    ctx.beginPath();
    ctx.moveTo(0, h - 34);
    for (let x = 0; x <= w; x += 18) {
      ctx.lineTo(x, h - 34 + Math.sin(x * 0.035 + this.time * 2.2) * 5);
    }
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  drawAzarganScene(ctx) {
    const w = this.width;
    const h = this.height;
    const cx = w * 0.5;
    const by = h - 22;
    ctx.save();
    const glow = ctx.createRadialGradient(cx, by - 30, 10, cx, by - 30, 140);
    glow.addColorStop(0, 'rgba(251, 146, 60, 0.35)');
    glow.addColorStop(1, 'rgba(9, 13, 22, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);
    this.drawBonfire(ctx);
    ctx.restore();
  }

  /* ── متدهای رسمی کد کاربر (تیر، دی، درخت کاج، برف، دوچرخه) ────────────── */
  drawTirArashScene(ctx, showArash = false) {
    const w = this.width;
    const h = this.height;
    ctx.save();

    const sky = ctx.createLinearGradient(0, 0, 0, h * 0.65);
    sky.addColorStop(0, 'rgba(56, 189, 248, 0.28)');
    sky.addColorStop(0.6, 'rgba(186, 230, 253, 0.20)');
    sky.addColorStop(1, 'rgba(254, 240, 138, 0.30)');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h * 0.65);

    const sunX = w * 0.78;
    const sunY = h * 0.62;
    const sunGlow = ctx.createRadialGradient(sunX, sunY, 6, sunX, sunY, 95);
    sunGlow.addColorStop(0, 'rgba(254, 249, 195, 0.95)');
    sunGlow.addColorStop(0.28, 'rgba(250, 204, 21, 0.55)');
    sunGlow.addColorStop(1, 'rgba(251, 146, 60, 0)');
    ctx.fillStyle = sunGlow;
    ctx.beginPath(); ctx.arc(sunX, sunY, 95, 0, Math.PI * 2); ctx.fill();

    const cloudDrift = (this.time * 6) % (w + 160) - 80;
    const drawCloud = (cx, cy, s) => {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.62)';
      ctx.beginPath();
      ctx.arc(cx, cy, s, 0, Math.PI * 2);
      ctx.arc(cx + s * 0.85, cy - s * 0.25, s * 0.78, 0, Math.PI * 2);
      ctx.arc(cx - s * 0.8, cy + s * 0.1, s * 0.68, 0, Math.PI * 2);
      ctx.fill();
    };
    drawCloud(cloudDrift, h * 0.18, 22);
    drawCloud((cloudDrift + w * 0.55) % (w + 160) - 80, h * 0.26, 17);

    ctx.fillStyle = 'rgba(224, 242, 254, 0.75)';
    ctx.beginPath();
    ctx.moveTo(w * 0.28, h);
    ctx.lineTo(w * 0.52, h * 0.56);
    ctx.lineTo(w * 0.64, h * 0.68);
    ctx.lineTo(w * 0.76, h * 0.59);
    ctx.lineTo(w, h * 0.72);
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = 'rgba(14, 165, 233, 0.35)';
    ctx.beginPath();
    ctx.ellipse(w * 0.76, h - 22, w * 0.24, 24, -0.05, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = 'rgba(120, 113, 108, 0.38)';
    ctx.beginPath();
    ctx.moveTo(0, h);
    ctx.lineTo(0, h - 58);
    ctx.quadraticCurveTo(w * 0.24, h - 42, w * 0.44, h);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(101, 163, 13, 0.45)';
    ctx.beginPath();
    ctx.ellipse(w * 0.12, h - 40, 34, 12, -0.25, 0, Math.PI * 2);
    ctx.fill();

    if (!showArash) {
      ctx.restore();
      return;
    }

    const capeWave = Math.sin(this.time * 3.5) * 6;
    const ax = w * 0.25;
    const ay = h - 48;

    ctx.fillStyle = 'rgba(185, 28, 28, 0.85)';
    ctx.beginPath();
    ctx.moveTo(ax - 8, ay - 76);
    ctx.quadraticCurveTo(ax - 58, ay - 92 + capeWave, ax - 92, ay - 62 - capeWave * 0.6);
    ctx.lineTo(ax - 74, ay - 22);
    ctx.quadraticCurveTo(ax - 42, ay - 46 + capeWave * 0.5, ax - 4, ay - 48);
    ctx.closePath();
    ctx.fill();

    ctx.save();
    ctx.translate(ax - 18, ay - 42);
    ctx.rotate(-0.45);
    ctx.fillStyle = '#78350f';
    ctx.fillRect(-5, -24, 10, 26);
    ctx.strokeStyle = '#fef3c7'; ctx.lineWidth = 1.6;
    for (let t = -3; t <= 3; t += 3) {
      ctx.beginPath(); ctx.moveTo(t, -24); ctx.lineTo(t, -36); ctx.stroke();
    }
    ctx.restore();

    ctx.strokeStyle = '#1f2937'; ctx.lineWidth = 10; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(ax - 6, ay - 22); ctx.lineTo(ax - 32, ay + 6); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(ax + 6, ay - 24); ctx.lineTo(ax + 24, ay - 8); ctx.lineTo(ax + 16, ay + 8); ctx.stroke();

    ctx.fillStyle = '#f5ebe0';
    ctx.strokeStyle = '#a8a29e'; ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(ax - 16, ay - 78);
    ctx.lineTo(ax + 16, ay - 76);
    ctx.lineTo(ax + 22, ay - 22);
    ctx.lineTo(ax - 22, ay - 18);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#78350f';
    ctx.fillRect(ax - 18, ay - 48, 36, 9);
    ctx.fillStyle = '#d97706';
    ctx.beginPath(); ctx.arc(ax, ay - 43.5, 4.5, 0, Math.PI * 2); ctx.fill();

    ctx.fillStyle = '#18181b';
    ctx.beginPath();
    ctx.moveTo(ax - 6, ay - 98);
    ctx.quadraticCurveTo(ax - 34, ay - 102 + capeWave * 0.3, ax - 42, ay - 86);
    ctx.quadraticCurveTo(ax - 22, ay - 84, ax - 4, ay - 86);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#d6a37a';
    ctx.beginPath(); ctx.arc(ax + 1, ay - 92, 11, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#18181b';
    ctx.beginPath(); ctx.arc(ax - 1, ay - 95, 11, Math.PI * 0.9, Math.PI * 2.1); ctx.fill();
    ctx.beginPath(); ctx.arc(ax + 4, ay - 85, 6.5, 0, Math.PI); ctx.fill();
    ctx.strokeStyle = '#d97706'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(ax - 10, ay - 97); ctx.lineTo(ax + 11, ay - 96); ctx.stroke();

    ctx.strokeStyle = '#d6a37a'; ctx.lineWidth = 6.5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(ax + 8, ay - 74); ctx.lineTo(ax + 48, ay - 74); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(ax - 8, ay - 74); ctx.lineTo(ax - 24, ay - 62); ctx.lineTo(ax - 2, ay - 72); ctx.stroke();

    ctx.strokeStyle = '#78350f'; ctx.lineWidth = 7.5;
    ctx.beginPath(); ctx.moveTo(ax + 34, ay - 74); ctx.lineTo(ax + 44, ay - 74); ctx.stroke();

    const bowCx = ax + 20;
    const bowCy = ay - 72;
    ctx.strokeStyle = 'rgba(120, 53, 15, 0.92)';
    ctx.lineWidth = 4.2;
    ctx.beginPath();
    ctx.arc(bowCx, bowCy, 56, -1.05, 1.05);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.88)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(bowCx + 56 * Math.cos(-1.05), bowCy + 56 * Math.sin(-1.05));
    ctx.lineTo(ax - 4, bowCy);
    ctx.lineTo(bowCx + 56 * Math.cos(1.05), bowCy + 56 * Math.sin(1.05));
    ctx.stroke();

    ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(ax - 4, bowCy);
    ctx.lineTo(bowCx + 86, bowCy - 12);
    ctx.stroke();
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.moveTo(bowCx + 92, bowCy - 13);
    ctx.lineTo(bowCx + 79, bowCy - 17);
    ctx.lineTo(bowCx + 80, bowCy - 7);
    ctx.closePath();
    ctx.fill();

    ctx.restore();
  }

  drawDey1819Background(ctx) {
    const w = this.width;
    const h = this.height;
    const cx = w * 0.5;
    ctx.save();

    const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
    bgGrad.addColorStop(0, '#090705');
    bgGrad.addColorStop(0.55, '#140f0a');
    bgGrad.addColorStop(1, '#1c1208');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    const beamGrad = ctx.createLinearGradient(cx - 52, 0, cx + 52, 0);
    beamGrad.addColorStop(0, 'rgba(251, 191, 36, 0)');
    beamGrad.addColorStop(0.32, 'rgba(245, 158, 11, 0.22)');
    beamGrad.addColorStop(0.5, 'rgba(254, 240, 138, 0.78)');
    beamGrad.addColorStop(0.68, 'rgba(245, 158, 11, 0.22)');
    beamGrad.addColorStop(1, 'rgba(251, 191, 36, 0)');
    ctx.fillStyle = beamGrad;
    ctx.fillRect(cx - 52, 0, 104, h);

    const pulse = 0.85 + Math.sin(this.time * 2.2) * 0.15;
    const coreGlow = ctx.createRadialGradient(cx, h * 0.49, 4, cx, h * 0.49, 95 * pulse);
    coreGlow.addColorStop(0, 'rgba(255, 251, 235, 0.92)');
    coreGlow.addColorStop(0.35, 'rgba(251, 191, 36, 0.45)');
    coreGlow.addColorStop(1, 'rgba(245, 158, 11, 0)');
    ctx.fillStyle = coreGlow;
    ctx.beginPath();
    ctx.arc(cx, h * 0.49, 95 * pulse, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = 'rgba(20, 14, 8, 0.55)';
    const figures = [
      { x: cx - 10, y: h * 0.12, s: 0.55 },
      { x: cx + 12, y: h * 0.16, s: 0.5 },
      { x: cx - 2, y: h * 0.21, s: 0.6 },
      { x: cx + 8, y: h * 0.74, s: 0.65 },
      { x: cx - 12, y: h * 0.80, s: 0.7 },
      { x: cx + 4, y: h * 0.86, s: 0.75 },
    ];
    figures.forEach((f) => {
      ctx.beginPath();
      ctx.arc(f.x, f.y - 6 * f.s, 2.8 * f.s, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(f.x - 2.2 * f.s, f.y - 3 * f.s, 4.4 * f.s, 11 * f.s);
    });

    const textGrad = ctx.createLinearGradient(0, h * 0.28, 0, h * 0.68);
    textGrad.addColorStop(0, '#fef08a');
    textGrad.addColorStop(0.5, '#d97706');
    textGrad.addColorStop(1, '#fcd34d');
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '800 108px Georgia, serif';
    ctx.fillStyle = textGrad;
    ctx.shadowColor = 'rgba(245, 158, 11, 0.65)';
    ctx.shadowBlur = 18;
    ctx.globalAlpha = 0.78;
    ctx.fillText('18', cx, h * 0.36);
    ctx.fillText('19', cx, h * 0.61);
    ctx.restore();

    const smokeGrad = ctx.createLinearGradient(0, h - 75, 0, h);
    smokeGrad.addColorStop(0, 'rgba(28, 25, 23, 0)');
    smokeGrad.addColorStop(1, 'rgba(12, 10, 9, 0.88)');
    ctx.fillStyle = smokeGrad;
    ctx.fillRect(0, h - 75, w, 75);

    ctx.fillStyle = 'rgba(15, 12, 10, 0.82)';
    const blocks = [
      [0, h - 28, 42, 28], [46, h - 18, 28, 18], [w - 54, h - 34, 54, 34],
      [w - 92, h - 22, 34, 22], [cx - 88, h - 16, 40, 16], [cx + 48, h - 20, 44, 20],
    ];
    blocks.forEach(([bx, by, bw, bh]) => ctx.fillRect(bx, by, bw, bh));

    ctx.restore();
  }

  drawNewYearSkyGlow(ctx) {
    const w = this.width;
    const h = this.height;
    ctx.save();
    const glow = ctx.createRadialGradient(w * 0.5, h * 0.28, 12, w * 0.5, h * 0.28, w * 0.65);
    glow.addColorStop(0, 'rgba(99, 102, 241, 0.28)');
    glow.addColorStop(0.5, 'rgba(234, 179, 8, 0.12)');
    glow.addColorStop(1, 'rgba(11, 16, 38, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);
    ctx.restore();
  }

  spawnFirework() {
    const w = this.width || 460;
    const h = this.height || 460;
    const palette = ['#facc15', '#38bdf8', '#f472b6', '#4ade80', '#fb923c', '#c084fc'];
    this.fireworks.push({
      x: w * (0.18 + Math.random() * 0.64),
      y: h * (0.72 + Math.random() * 0.18),
      targetY: h * (0.14 + Math.random() * 0.28),
      vy: -4.2 - Math.random() * 2.2,
      color: palette[Math.floor(Math.random() * palette.length)],
    });
  }

  updateAndDrawFireworks(ctx) {
    if (Math.random() < 0.035 && this.fireworks.length < 3) {
      this.spawnFirework();
    }
    for (let i = this.fireworks.length - 1; i >= 0; i -= 1) {
      const fw = this.fireworks[i];
      fw.y += fw.vy;
      ctx.fillStyle = fw.color;
      ctx.beginPath();
      ctx.arc(fw.x, fw.y, 2.5, 0, Math.PI * 2);
      ctx.fill();
      if (fw.y <= fw.targetY) {
        for (let s = 0; s < 22; s += 1) {
          const a = (s * Math.PI * 2) / 22;
          const spd = 1.2 + Math.random() * 2.2;
          this.fireworkSparks.push({
            x: fw.x, y: fw.y,
            vx: Math.cos(a) * spd, vy: Math.sin(a) * spd,
            alpha: 1, color: fw.color,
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
      sp.alpha -= 0.018;
      if (sp.alpha <= 0) {
        this.fireworkSparks.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.globalAlpha = sp.alpha;
      ctx.fillStyle = sp.color;
      ctx.beginPath();
      ctx.arc(sp.x, sp.y, 2.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  drawFarvardinBicycle(ctx) {
    const w = this.width;
    const h = this.height;
    this.bikeX -= 0.75;
    if (this.bikeX < -140) this.bikeX = w + 120;
    const bx = this.bikeX;
    const by = h - 38;
    const wheelR = 16;

    ctx.save();
    ctx.strokeStyle = 'rgba(16, 185, 129, 0.55)';
    ctx.lineWidth = 2.2;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    [bx - 24, bx + 24].forEach((wx) => {
      ctx.beginPath();
      ctx.arc(wx, by, wheelR, 0, Math.PI * 2);
      ctx.stroke();
      ctx.save();
      ctx.translate(wx, by);
      ctx.rotate(-this.time * 2.5);
      ctx.lineWidth = 1;
      ctx.strokeStyle = 'rgba(16, 185, 129, 0.35)';
      for (let a = 0; a < 4; a += 1) {
        ctx.rotate(Math.PI / 4);
        ctx.beginPath();
        ctx.moveTo(-wheelR, 0);
        ctx.lineTo(wheelR, 0);
        ctx.stroke();
      }
      ctx.restore();
    });

    ctx.strokeStyle = 'rgba(236, 72, 153, 0.75)';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(bx - 24, by);
    ctx.lineTo(bx - 4, by - 18);
    ctx.lineTo(bx + 18, by - 18);
    ctx.lineTo(bx + 24, by);
    ctx.moveTo(bx - 24, by);
    ctx.lineTo(bx - 2, by);
    ctx.lineTo(bx + 18, by - 18);
    ctx.moveTo(bx - 4, by - 18);
    ctx.lineTo(bx - 2, by);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(15, 23, 42, 0.65)';
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.moveTo(bx - 9, by - 22);
    ctx.lineTo(bx + 1, by - 22);
    ctx.moveTo(bx + 18, by - 18);
    ctx.lineTo(bx + 15, by - 26);
    ctx.lineTo(bx + 9, by - 26);
    ctx.stroke();

    ctx.fillStyle = 'rgba(244, 114, 182, 0.65)';
    ctx.beginPath();
    ctx.arc(bx + 25, by - 22, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(250, 204, 21, 0.8)';
    ctx.beginPath();
    ctx.arc(bx + 25, by - 22, 2, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  drawSpringBlossom(ctx, p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.angle);
    ctx.fillStyle = p.color;
    ctx.globalAlpha = 0.72;
    for (let i = 0; i < 5; i += 1) {
      ctx.rotate((Math.PI * 2) / 5);
      ctx.beginPath();
      ctx.ellipse(0, -p.size * 0.45, p.size * 0.3, p.size * 0.48, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#fef08a';
    ctx.globalAlpha = 0.9;
    ctx.beginPath();
    ctx.arc(0, 0, p.size * 0.18, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  drawBackgroundXmasTree(ctx, isNewYear = false) {
    const w = this.width;
    const h = this.height;
    const cx = w * 0.5;
    const baseY = h - 22;
    const treeH = h * 0.72;
    const topY = baseY - treeH;

    ctx.save();
    ctx.globalAlpha = isNewYear ? 0.55 : 0.42;

    ctx.fillStyle = '#5c3a21';
    ctx.fillRect(cx - 12, baseY - 26, 24, 28);

    const layers = 6;
    for (let i = 0; i < layers; i += 1) {
      const t = i / (layers - 1);
      const layerY = topY + 26 + t * (treeH - 58);
      const halfW = 26 + t * (w * 0.28);
      const layerH = 54 + t * 22;

      const grad = ctx.createLinearGradient(cx - halfW, layerY, cx + halfW, layerY + layerH);
      grad.addColorStop(0, '#0f3d2e');
      grad.addColorStop(0.5, '#196144');
      grad.addColorStop(1, '#0b2d22');
      ctx.fillStyle = grad;

      ctx.beginPath();
      ctx.moveTo(cx, layerY - 12);
      ctx.quadraticCurveTo(cx + halfW * 0.65, layerY + layerH * 0.45, cx + halfW, layerY + layerH);
      ctx.quadraticCurveTo(cx, layerY + layerH - 12, cx - halfW, layerY + layerH);
      ctx.quadraticCurveTo(cx - halfW * 0.65, layerY + layerH * 0.45, cx, layerY - 12);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = 'rgba(224, 242, 254, 0.28)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(cx - halfW, layerY + layerH);
      ctx.quadraticCurveTo(cx, layerY + layerH - 12, cx + halfW, layerY + layerH);
      ctx.stroke();
    }

    for (let i = 0; i < 24; i += 1) {
      const row = (i * 0.13) % 1;
      const y = topY + 34 + row * (treeH - 68);
      const spread = (18 + row * (w * 0.24));
      const x = cx + Math.sin(i * 2.3) * spread;
      const pulse = 0.55 + 0.45 * Math.sin(this.time * 3.2 + i);
      ctx.fillStyle = `rgba(254, 240, 138, ${pulse})`;
      ctx.beginPath();
      ctx.arc(x, y, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }

    const ornaments = [
      { dx: -24, ry: 0.28, c: '#eab308' }, { dx: 26, ry: 0.34, c: '#dc2626' },
      { dx: -44, ry: 0.50, c: '#dc2626' }, { dx: 48, ry: 0.56, c: '#eab308' },
      { dx: -18, ry: 0.66, c: '#eab308' }, { dx: 24, ry: 0.72, c: '#dc2626' },
      { dx: -66, ry: 0.80, c: '#eab308' }, { dx: 64, ry: 0.84, c: '#dc2626' },
    ];
    ornaments.forEach((o) => {
      const oy = topY + 30 + o.ry * (treeH - 58);
      ctx.fillStyle = o.c;
      ctx.beginPath();
      ctx.arc(cx + o.dx, oy, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
      ctx.beginPath();
      ctx.arc(cx + o.dx - 1.5, oy - 1.5, 1.4, 0, Math.PI * 2);
      ctx.fill();
    });

    const starGlow = 0.75 + 0.25 * Math.sin(this.time * 2.5);
    ctx.save();
    ctx.translate(cx, topY + 12);
    ctx.fillStyle = `rgba(253, 224, 71, ${starGlow})`;
    ctx.beginPath();
    for (let i = 0; i < 10; i += 1) {
      const r = i % 2 === 0 ? 11 : 4.5;
      const a = (i * Math.PI) / 5 - Math.PI / 2;
      if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
      else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    ctx.restore();
  }

  drawSnowflake(ctx, p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.angle || 0);
    const r = p.size || 7;
    const style = p.style || 0;

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.88)';
    ctx.fillStyle = 'rgba(255, 255, 255, 0.82)';
    ctx.lineWidth = Math.max(1, r * 0.16);
    ctx.lineCap = 'round';

    for (let i = 0; i < 6; i += 1) {
      ctx.rotate(Math.PI / 3);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -r);
      ctx.stroke();

      if (style % 3 === 0) {
        ctx.beginPath();
        ctx.moveTo(0, -r * 0.55);
        ctx.lineTo(-r * 0.28, -r * 0.78);
        ctx.moveTo(0, -r * 0.55);
        ctx.lineTo(r * 0.28, -r * 0.78);
        ctx.stroke();
      } else if (style % 3 === 1) {
        ctx.beginPath();
        ctx.arc(0, -r * 0.85, r * 0.14, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.moveTo(0, -r * 0.45);
        ctx.lineTo(-r * 0.22, -r * 0.62);
        ctx.moveTo(0, -r * 0.45);
        ctx.lineTo(r * 0.22, -r * 0.62);
        ctx.moveTo(0, -r * 0.72);
        ctx.lineTo(-r * 0.16, -r * 0.88);
        ctx.moveTo(0, -r * 0.72);
        ctx.lineTo(r * 0.16, -r * 0.88);
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  /* ── متدهای تکمیل‌شده برای سایر ماه‌ها و مناسبت‌ها ──────────────────────── */
  drawFullHaftSinScene(ctx) {
    const w = this.width;
    const h = this.height;
    ctx.save();
    ctx.fillStyle = 'rgba(255,255,255,0.22)';
    ctx.strokeStyle = 'rgba(232, 108, 84, 0.75)';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.ellipse(w / 2, h * 0.34, w * 0.33, h * 0.28, 0, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();

    ctx.fillStyle = '#fde68a';
    ctx.font = '800 22px Vazirmatn, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('نوروز پیروز', w / 2, h * 0.24);

    for (let i = -24; i <= 24; i += 4) {
      ctx.beginPath();
      ctx.moveTo(w / 2 + i, h - 42);
      ctx.quadraticCurveTo(w / 2 + i * 1.25, h - 82, w / 2 + i * 1.4, h - 96);
      ctx.strokeStyle = i % 8 === 0 ? '#84cc16' : '#22c55e';
      ctx.lineWidth = 2.6;
      ctx.stroke();
    }
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(w / 2 - 30, h - 56, 60, 8);
    ctx.beginPath(); ctx.arc(w / 2, h - 52, 6, 0, Math.PI * 2); ctx.fill();

    const drawCandle = (cx) => {
      ctx.fillStyle = '#d97706';
      ctx.fillRect(cx - 10, h - 18, 20, 6);
      ctx.fillRect(cx - 4, h - 34, 8, 16);
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(cx - 9, h - 72, 18, 38);
      const fl = Math.sin(this.time * 12) * 2;
      ctx.fillStyle = '#facc15';
      ctx.beginPath(); ctx.ellipse(cx, h - 82 + fl * 0.4, 4, 9, 0, 0, Math.PI * 2); ctx.fill();
    };
    drawCandle(w * 0.17);
    drawCandle(w * 0.83);

    ctx.fillStyle = '#ef4444';
    ctx.beginPath(); ctx.arc(w * 0.28, h - 22, 12, 0, Math.PI * 2); ctx.fill();
    ['#60a5fa', '#f472b6', '#facc15'].forEach((c, idx) => {
      ctx.fillStyle = c;
      ctx.beginPath(); ctx.ellipse(w * 0.44 + idx * 24, h - 18, 9, 12, 0, 0, Math.PI * 2); ctx.fill();
    });
    ctx.restore();
  }

  drawSpringClouds(ctx) {
    ctx.save();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.75)';
    const drift = (this.time * 12) % (this.width + 180) - 90;
    const drawCloud = (cx, cy, s) => {
      ctx.beginPath();
      ctx.arc(cx, cy, s, 0, Math.PI * 2);
      ctx.arc(cx + s * 0.9, cy - s * 0.2, s * 0.85, 0, Math.PI * 2);
      ctx.arc(cx - s * 0.9, cy + s * 0.1, s * 0.75, 0, Math.PI * 2);
      ctx.fill();
    };
    drawCloud(drift, 32, 22);
    drawCloud((drift + this.width * 0.55) % (this.width + 160) - 80, 44, 18);
    ctx.restore();
  }

  drawOrdibeheshtUmbrella(ctx) {
    const drawUmb = (x, y, s, color, rot) => {
      ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
      ctx.fillStyle = color;
      ctx.beginPath(); ctx.arc(0, 0, s, Math.PI, 0); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#92400e'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, s * 0.85); ctx.stroke();
      ctx.restore();
    };
    drawUmb(48, this.height - 32, 30, '#60a5fa', -0.45);
    drawUmb(110, this.height - 52, 48, '#facc15', -0.35);
    drawUmb(176, this.height - 30, 28, '#fb7185', -0.5);
  }

  drawCuteButterfly(ctx, p) {
    const palettes = [['#ec4899', '#fbcfe8'], ['#a855f7', '#e9d5ff'], ['#38bdf8', '#bae6fd'], ['#fb923c', '#fed7aa'], ['#34d399', '#a7f3d0'], ['#facc15', '#fef08a']];
    const [c1, c2] = palettes[p.palette % palettes.length];
    const flap = 0.45 + 0.55 * Math.abs(Math.sin(this.time * 8 + p.phase));
    ctx.save(); ctx.translate(p.x, p.y);
    ctx.fillStyle = c1;
    ctx.beginPath(); ctx.ellipse(-p.size * 0.55 * flap, -3, p.size * 0.6 * flap, p.size * 0.45, -0.3, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(p.size * 0.55 * flap, -3, p.size * 0.6 * flap, p.size * 0.45, 0.3, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = c2;
    ctx.beginPath(); ctx.ellipse(-p.size * 0.4 * flap, 5, p.size * 0.4 * flap, p.size * 0.32, 0.2, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(p.size * 0.4 * flap, 5, p.size * 0.4 * flap, p.size * 0.32, -0.2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#334155';
    ctx.beginPath(); ctx.ellipse(0, 1, 2.2, p.size * 0.5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  drawSummerBackground(ctx) {
    ctx.save();
    ctx.fillStyle = 'rgba(250, 204, 21, 0.28)';
    ctx.beginPath(); ctx.arc(this.width - 36, 36, 28, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(14, 165, 233, 0.16)';
    ctx.beginPath();
    ctx.moveTo(0, this.height - 32);
    for (let x = 0; x <= this.width; x += 20) {
      ctx.lineTo(x, this.height - 32 + Math.sin(x * 0.03 + this.time * 2) * 5);
    }
    ctx.lineTo(this.width, this.height);
    ctx.lineTo(0, this.height);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  drawSummerItem(ctx, p) {
    const map = { flamingo: '🦩', palm: '🌴', coconut: '🥥', crab: '🦀', watermelon: '🍉', popsicle: '🍦', sunglasses: '🕶️', sailboat: '⛵', starfish: '⭐', beachball: '🏖️', umbrella: '⛱️', shell: '🐚' };
    ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.angle);
    ctx.globalAlpha = 0.72;
    ctx.font = `${Math.round(p.size)}px serif`;
    ctx.fillText(map[p.kind] || '☀️', -p.size / 2, p.size / 2);
    ctx.restore();
  }

  drawDandelionPlants(ctx) {
    const h = this.height;
    const sway = Math.sin(this.time * 1.4) * 6;
    const drawPlant = (x, topY, r) => {
      ctx.save();
      ctx.strokeStyle = 'rgba(30, 41, 59, 0.5)'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(x, h); ctx.quadraticCurveTo(x - 10, (h + topY) / 2, x + sway, topY); ctx.stroke();
      for (let a = 0; a < Math.PI * 2; a += Math.PI / 8) {
        ctx.beginPath(); ctx.moveTo(x + sway, topY);
        ctx.lineTo(x + sway + Math.cos(a) * r, topY + Math.sin(a) * r); ctx.stroke();
      }
      ctx.restore();
    };
    drawPlant(34, h - 135, 26);
    drawPlant(70, h - 85, 20);
  }

  drawDandelionParticle(ctx, p) {
    ctx.save(); ctx.translate(p.x, p.y);
    if (p.kind === 'butterfly') {
      ctx.font = '12px serif'; ctx.fillText('🦋', -6, 4);
    } else {
      ctx.strokeStyle = 'rgba(30, 41, 59, 0.48)'; ctx.lineWidth = 1;
      for (let a = 0; a < Math.PI * 2; a += Math.PI / 4) {
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * p.size, Math.sin(a) * p.size); ctx.stroke();
      }
    }
    ctx.restore();
  }

  drawAutumnLeaf(ctx, p) {
    const colors = ['#a0522d', '#f59e6c', '#5c3329', '#b91c1c'];
    ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.angle);
    ctx.fillStyle = colors[p.leafType % 4];
    ctx.beginPath();
    ctx.ellipse(0, 0, p.size * 0.55, p.size, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 0.8;
    ctx.beginPath(); ctx.moveTo(0, -p.size); ctx.lineTo(0, p.size); ctx.stroke();
    ctx.restore();
  }

  drawAzarWindLines(ctx) {
    ctx.save();
    ctx.strokeStyle = 'rgba(185, 28, 28, 0.16)'; ctx.lineWidth = 1.5;
    for (let i = 0; i < 4; i += 1) {
      const y = 70 + i * 85;
      const ox = (this.time * 90 + i * 110) % (this.width + 120) - 60;
      ctx.beginPath(); ctx.moveTo(ox, y); ctx.lineTo(ox + 55, y + 6); ctx.stroke();
    }
    ctx.restore();
  }

  drawAzarGroundLeaves(ctx) {
    const colors = ['#a0522d', '#f59e6c', '#5c3329', '#b91c1c'];
    for (let i = 0; i < 18; i += 1) {
      ctx.fillStyle = colors[i % 4];
      ctx.beginPath();
      ctx.ellipse((i * this.width) / 17, this.height - 6, 16, 7, ((i % 3) - 1) * 0.25, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  drawBonfire(ctx) {
    const cx = this.width / 2;
    const by = this.height - 8;
    ctx.save();
    for (let i = 0; i < 3; i += 1) {
      const fl = Math.sin(this.time * 9 + i) * 6;
      ctx.fillStyle = i === 0 ? 'rgba(239, 68, 68, 0.5)' : (i === 1 ? 'rgba(249, 115, 22, 0.6)' : 'rgba(250, 204, 21, 0.7)');
      ctx.beginPath();
      ctx.moveTo(cx - 48 + i * 12, by);
      ctx.quadraticCurveTo(cx, by - 95 + i * 18 + fl, cx + 48 - i * 12, by);
      ctx.fill();
    }
    ctx.restore();
  }

  drawYaldaItem(ctx, p) {
    ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.angle);
    ctx.font = `${Math.round(p.size + 4)}px serif`;
    ctx.fillText(p.kind === 'watermelon' ? '🍉' : '🍎', -8, 6);
    ctx.restore();
  }

  drawHalloweenItem(ctx, p) {
    ctx.save(); ctx.translate(p.x, p.y);
    ctx.font = `${Math.round(p.size + 4)}px serif`;
    ctx.fillText(p.kind === 'pumpkin' ? '🎃' : (p.kind === 'bat' ? '🦇' : '👻'), -8, 6);
    ctx.restore();
  }

  drawArborItem(ctx, p) {
    ctx.save(); ctx.translate(p.x, p.y);
    ctx.font = `${Math.round(p.size + 4)}px serif`;
    ctx.fillText('🌿', -8, 6);
    ctx.restore();
  }

  drawHeart(ctx, x, y, size, color) {
    ctx.save(); ctx.translate(x, y); ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, size * 0.3);
    ctx.bezierCurveTo(-size, -size * 0.5, -size * 0.5, -size, 0, -size * 0.3);
    ctx.bezierCurveTo(size * 0.5, -size, size, -size * 0.5, 0, size * 0.3);
    ctx.fill(); ctx.restore();
  }

  drawMensItem(ctx, p) {
    ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.angle);
    ctx.font = `${Math.round(p.size + 2)}px serif`;
    ctx.fillText(p.kind === 'tie' ? '👔' : (p.kind === 'glasses' ? '🕶️' : '⌚'), -8, 6);
    ctx.restore();
  }
}
