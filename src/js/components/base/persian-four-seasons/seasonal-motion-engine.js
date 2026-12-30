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
        this.droppedFlowers = [];
        this.summerState = null;
        this.width = 460;
        this.height = 460;
        this.time = 0;
        this.bikeX = 520;
        this.rafId = null;

        this.resize();
        this._onResize = () => this.resize();
    window.addEventListener('resize', this._onResize);
        this.loop();
      }

      stop() {
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    window.removeEventListener('resize', this._onResize);
  }

  resize() {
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
        this.droppedFlowers = [];
        this.bikeX = (this.width || 460) + 120;

        const w = this.width || 460;
        const h = this.height || 460;

        if (this.effect === 'nowruz' && this.subItem === 'haftsin_full') {
          this.spawnFirework();
          return;
        }

        if (this.effect === 'nowruz' && ['nowruz_day2', 'nowruz_day3', 'nowruz_day4'].includes(this.subItem)) {
          const kinds = this.subItem === 'nowruz_day2'
            ? ['apple', 'hyacinth', 'garlic']
            : this.subItem === 'nowruz_day3'
              ? ['vinegar', 'tuberose', 'sumac']
              : ['senjed', 'samanoo', 'coin'];
          for (let i = 0; i < 18; i++) {
            this.particles.push({
              kind: kinds[i % kinds.length],
              x: Math.random() * w,
              y: Math.random() * h,
              vx: (Math.random() - 0.5) * 0.35,
              vy: 0.45 + Math.random() * 0.65,
              size: 15 + Math.random() * 8,
              angle: (Math.random() - 0.5) * 0.4,
              va: (Math.random() - 0.5) * 0.02
            });
          }
          return;
        }

        if (this.effect === 'blossom' || this.effect === 'womens' || this.effect === 'sizdahbedar') {
          const colors = ['#ec4899', '#f43f5e', '#fb923c', '#c084fc', '#f472b6'];
          for (let i = 0; i < 20; i++) {
            this.particles.push({
              x: Math.random() * w, y: Math.random() * h,
              vx: 0.35 + Math.random() * 0.65, vy: 0.55 + Math.random() * 0.8,
              size: 7 + Math.random() * 7, angle: Math.random() * Math.PI * 2,
              va: (Math.random() - 0.5) * 0.03,
              color: colors[i % colors.length]
            });
          }
        } else if (this.effect === 'ordibeheshtgan') {
          const colors = ['#10b981', '#34d399', '#eab308', '#cbd5e1'];
          for (let i = 0; i < 22; i++) {
            this.particles.push({
              x: Math.random() * w, y: Math.random() * h,
              vx: 0.25 + Math.random() * 0.45, vy: 0.45 + Math.random() * 0.6,
              size: 7 + Math.random() * 7, angle: Math.random() * Math.PI * 2,
              va: (Math.random() - 0.5) * 0.025,
              color: colors[i % colors.length]
            });
          }
        } else if (this.effect === 'khordadgan') {
          for (let i = 0; i < 26; i++) {
            this.particles.push({
              x: Math.random() * w, y: Math.random() * h,
              vx: (Math.random() - 0.5) * 0.45, vy: -0.35 - Math.random() * 0.55,
              size: 2.5 + Math.random() * 3.5, phase: Math.random() * Math.PI * 2,
              isLily: i % 5 === 0
            });
          }
        } else if (this.effect === 'amordadgan') {
          for (let i = 0; i < 24; i++) {
            this.particles.push({
              x: Math.random() * w, y: Math.random() * h,
              vx: 0.15 + Math.random() * 0.35, vy: 0.3 + Math.random() * 0.55,
              size: 5 + Math.random() * 6, angle: Math.random() * Math.PI * 2,
              va: (Math.random() - 0.5) * 0.025, phase: Math.random() * Math.PI * 2,
              kind: i % 4 === 0 ? 'flower' : (i % 3 === 0 ? 'spark' : 'leaf')
            });
          }
        } else if (this.effect === 'mehregan') {
          for (let i = 0; i < 22; i++) {
            this.particles.push({
              x: Math.random() * w, y: Math.random() * h,
              vx: 0.25 + Math.random() * 0.55, vy: 0.55 + Math.random() * 0.8,
              size: 8 + Math.random() * 7,
              angle: Math.random() * Math.PI * 2, va: (Math.random() - 0.5) * 0.035,
              leafType: i % 4,
              isSpark: i % 4 === 0
            });
          }
        } else if (this.effect === 'abangan') {
          for (let i = 0; i < 28; i++) {
            this.particles.push({
              x: Math.random() * w, y: Math.random() * h,
              vx: (Math.random() - 0.5) * 0.45,
              vy: i % 3 === 0 ? (-0.4 - Math.random() * 0.45) : (0.55 + Math.random() * 0.7),
              size: 2.2 + Math.random() * 3.2,
              phase: Math.random() * Math.PI * 2,
              isGold: i % 3 === 0
            });
          }
        } else if (this.effect === 'azargan') {
          for (let i = 0; i < 36; i++) {
            this.particles.push({
              kind: i < 16 ? 'star' : 'ember',
              x: i < 16 ? Math.random() * w : (i % 2 === 0 ? 52 + (Math.random() * 20 - 10) : w - 52 + (Math.random() * 20 - 10)),
              y: i < 16 ? Math.random() * (h * 0.48) : (h - 75 - Math.random() * 80),
              vx: (Math.random() - 0.5) * 0.65,
              vy: -0.9 - Math.random() * 1.4,
              size: i < 16 ? (1.0 + Math.random() * 1.4) : (1.8 + Math.random() * 2.8),
              phase: Math.random() * Math.PI * 2
            });
          }
        } else if (this.effect === 'springRainFlowers') {
          for (let i = 0; i < 36; i++) {
            this.particles.push({
              kind: i < 28 ? 'rain' : 'leaf',
              x: Math.random() * w, y: Math.random() * h,
              vx: 0.6 + Math.random() * 0.5, vy: i < 28 ? (3.5 + Math.random() * 2.5) : (0.7 + Math.random() * 0.7),
              size: i < 28 ? (9 + Math.random() * 7) : (5 + Math.random() * 5),
              angle: Math.random() * Math.PI * 2, va: (Math.random() - 0.5) * 0.04
            });
          }
        } else if (this.effect === 'butterflies') {
          for (let i = 0; i < 12; i++) {
            this.particles.push({
              x: Math.random() * w, y: Math.random() * h,
              vx: (Math.random() - 0.5) * 1.1, vy: (Math.random() - 0.5) * 0.7,
              size: 9 + Math.random() * 8, phase: Math.random() * Math.PI * 2,
              palette: i % 6
            });
          }
        } else if (this.effect === 'goldenSparkle' || this.effect === 'dey_18_19') {
          for (let i = 0; i < 26; i++) {
            this.particles.push({
              x: Math.random() * w, y: Math.random() * h,
              vx: (Math.random() - 0.5) * 0.4, vy: -0.35 - Math.random() * 0.55,
              size: 1.5 + Math.random() * 2.8, phase: Math.random() * Math.PI * 2
            });
          }
        } else if (this.effect === 'tirgan') {
          for (let i = 0; i < 28; i++) {
            this.particles.push({
              x: Math.random() * w, y: Math.random() * h,
              vx: (Math.random() - 0.5) * 0.5, vy: i % 3 === 0 ? (0.9 + Math.random() * 0.9) : (-0.3 - Math.random() * 0.5),
              size: i % 3 === 0 ? (2.5 + Math.random() * 2.5) : (1.8 + Math.random() * 2.2),
              phase: Math.random() * Math.PI * 2, isDrop: i % 3 === 0
            });
          }
        } else if (this.effect === 'summerVacation') {
          this.summerState = {
            boatX: -40,
            crabX: w * 0.65,
            crabDir: 1,
            coconutsFalling: [
              { x: 46, y: h - 148, vy: 0, active: false, timer: 1.5 },
              { x: 64, y: h - 144, vy: 0, active: false, timer: 3.4 }
            ],
            gulls: [
              { x: w * 0.2, y: 78, vx: 0.55, phase: 0 },
              { x: w * 0.55, y: 108, vx: 0.42, phase: 1.7 },
              { x: w * 0.8, y: 66, vx: 0.48, phase: 3.1 }
            ]
          };
          const skyItems = ['flamingo', 'watermelon', 'popsicle', 'sunglasses', 'beachball', 'umbrella'];
          for (let i = 0; i < 6; i++) {
            this.particles.push({
              kind: skyItems[i % skyItems.length],
              x: Math.random() * w, y: 40 + Math.random() * (h * 0.45),
              vx: (Math.random() < 0.5 ? -1 : 1) * (0.25 + Math.random() * 0.3),
              vy: 0.15 + Math.random() * 0.2,
              size: 15 + Math.random() * 5,
              angle: (Math.random() - 0.5) * 0.25,
              va: (Math.random() - 0.5) * 0.01,
              phase: Math.random() * Math.PI * 2
            });
          }
        } else if (this.effect === 'dandelions') {
          for (let i = 0; i < 24; i++) {
            this.particles.push({
              kind: 'seed',
              x: Math.random() * w, y: Math.random() * h,
              vx: 0.6 + Math.random() * 0.9, vy: -0.25 - Math.random() * 0.55,
              size: 6 + Math.random() * 6, phase: Math.random() * Math.PI * 2
            });
          }
        } else if (this.effect === 'autumnLeaves' || this.effect === 'crimsonLeaves') {
          const isAzar = this.effect === 'crimsonLeaves';
          for (let i = 0; i < (isAzar ? 24 : 18); i++) {
            this.particles.push({
              x: Math.random() * w, y: Math.random() * h,
              vx: isAzar ? (1.4 + Math.random() * 1.4) : (0.3 + Math.random() * 0.6),
              vy: 0.65 + Math.random() * 0.9,
              size: 10 + Math.random() * 8,
              angle: Math.random() * Math.PI * 2, va: (Math.random() - 0.5) * 0.04,
              leafType: i % 6
            });
          }
        } else if (this.effect === 'rain') {
          for (let i = 0; i < 42; i++) {
            this.particles.push({
              x: Math.random() * w, y: Math.random() * h,
              vx: 0.7, vy: 4.5 + Math.random() * 3,
              size: 10 + Math.random() * 9
            });
          }
        } else if (this.effect === 'snowXmas' || this.effect === 'blizzard' || this.effect === 'sprout') {
          const count = this.effect === 'blizzard' ? 40 : 28;
          for (let i = 0; i < count; i++) {
            this.particles.push({
              x: Math.random() * w, y: Math.random() * h,
              vx: this.effect === 'blizzard' ? (1.2 + Math.random() * 1.2) : ((Math.random() - 0.5) * 0.6),
              vy: 0.6 + Math.random() * 1.1,
              size: 5 + Math.random() * 7,
              angle: Math.random() * Math.PI * 2, va: (Math.random() - 0.5) * 0.025,
              style: i % 6
            });
          }
        } else if (this.effect === 'newyear') {
          for (let i = 0; i < 24; i++) {
            this.particles.push({
              x: Math.random() * w, y: Math.random() * h,
              vx: (Math.random() - 0.5) * 0.4, vy: 0.5 + Math.random() * 0.8,
              size: 4 + Math.random() * 4, angle: Math.random() * Math.PI * 2, style: i % 6
            });
          }
          this.spawnFirework();
        } else if (this.effect === 'yalda') {
          for (let i = 0; i < 16; i++) {
            this.particles.push({
              kind: i % 2 === 0 ? 'pomegranate' : 'watermelon',
              x: Math.random() * w, y: Math.random() * h,
              vx: (Math.random() - 0.5) * 0.35, vy: 0.4 + Math.random() * 0.5,
              size: 9 + Math.random() * 7, angle: Math.random() * Math.PI * 2,
              va: (Math.random() - 0.5) * 0.02
            });
          }
        } else if (this.effect === 'halloween') {
          for (let i = 0; i < 14; i++) {
            this.particles.push({
              kind: i % 3 === 0 ? 'pumpkin' : (i % 3 === 1 ? 'bat' : 'ghost'),
              x: Math.random() * w, y: Math.random() * h,
              vx: (Math.random() - 0.5) * 0.8, vy: (Math.random() - 0.5) * 0.4,
              size: 10 + Math.random() * 8, phase: Math.random() * Math.PI * 2
            });
          }
        } else if (this.effect === 'arbor') {
          for (let i = 0; i < 14; i++) {
            this.particles.push({
              x: Math.random() * w, y: Math.random() * h,
              vx: (Math.random() - 0.5) * 0.4, vy: 0.45 + Math.random() * 0.5,
              size: 8 + Math.random() * 7, angle: Math.random() * Math.PI * 2,
              va: (Math.random() - 0.5) * 0.03
            });
          }
        } else if (this.effect === 'sepandarmazgan') {
          for (let i = 0; i < 20; i++) {
            this.particles.push({
              x: Math.random() * w, y: Math.random() * h,
              vx: (Math.random() - 0.5) * 0.4, vy: -0.45 - Math.random() * 0.7,
              size: 6 + Math.random() * 8, phase: Math.random() * Math.PI * 2,
              color: i % 2 === 0 ? '#ec4899' : '#f43f5e'
            });
          }
        } else if (this.effect === 'chaharshanbesuri') {
          for (let i = 0; i < 36; i++) {
            this.particles.push({
              x: w * 0.25 + Math.random() * w * 0.5,
              y: h - Math.random() * h * 0.45,
              vx: (Math.random() - 0.5) * 0.9, vy: -1.2 - Math.random() * 1.8,
              size: 2 + Math.random() * 3.5, life: 0.4 + Math.random() * 0.6
            });
          }
        } else if (this.effect === 'mens') {
          const kinds = ['tie', 'glasses', 'watch'];
          for (let i = 0; i < 12; i++) {
            this.particles.push({
              kind: kinds[i % 3],
              x: Math.random() * w, y: Math.random() * h,
              vx: (Math.random() - 0.5) * 0.45, vy: 0.28 + Math.random() * 0.4,
              size: 11 + Math.random() * 5, angle: (Math.random() - 0.5) * 0.4
            });
          }
        }
      }

      loop() {
        this.time += 0.016;
        this.updateAndDraw();
        this.rafId = requestAnimationFrame(() => this.loop());
      }

      updateAndDraw() {
        const ctx = this.ctx;
        const w = this.width;
        const h = this.height;
        ctx.clearRect(0, 0, w, h);

        if (this.effect === 'nowruz' && this.subItem === 'haftsin_full') {
          this.drawFullHaftSinScene(ctx);
          return;
        } else if (this.effect === 'dey_18_19') {
          this.drawDey1819Background(ctx);
        } else if (this.effect === 'ordibeheshtgan') {
          this.drawOrdibeheshtganScene(ctx);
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
        } else if (this.effect === 'sizdahbedar') {
          this.drawSizdahBedarScene(ctx);
        }

        for (const p of this.particles) {
          if (this.effect === 'nowruz' && ['nowruz_day2', 'nowruz_day3', 'nowruz_day4'].includes(this.subItem)) {
            p.x += p.vx + Math.sin(this.time + p.y * 0.02) * 0.25;
            p.y += p.vy;
            p.angle += p.va;
            if (p.y > h + 28) { p.y = -28; p.x = Math.random() * w; }
            this.drawNowruzItem(ctx, p);
          } else if (this.effect === 'blossom' || this.effect === 'womens' || this.effect === 'sizdahbedar' || this.effect === 'ordibeheshtgan') {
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
              ctx.fillStyle = `rgba(56, 189, 248, ${alpha})`;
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
              for (let a = 0; a < 5; a++) {
                ctx.rotate((Math.PI * 2) / 5);
                ctx.fillStyle = 'rgba(255, 255, 255, 0.88)';
                ctx.beginPath(); ctx.ellipse(0, -p.size * 0.5, p.size * 0.32, p.size * 0.45, 0, 0, Math.PI * 2); ctx.fill();
              }
              ctx.fillStyle = '#eab308';
              ctx.beginPath(); ctx.arc(0, 0, p.size * 0.22, 0, Math.PI * 2); ctx.fill();
              ctx.restore();
            } else if (p.kind === 'spark') {
              const alpha = 0.35 + 0.5 * Math.abs(Math.sin(this.time * 2.6 + p.phase));
              ctx.fillStyle = `rgba(250, 204, 21, ${alpha})`;
              ctx.beginPath(); ctx.arc(p.x, p.y, p.size * 0.38, 0, Math.PI * 2); ctx.fill();
            } else {
              ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.angle);
              ctx.fillStyle = 'rgba(34, 197, 94, 0.72)';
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
            if (p.y > h + 16) { p.y = -16; p.x = Math.random() * w; }
            if (p.y < -16) { p.y = h + 16; p.x = Math.random() * w; }
            const alpha = 0.4 + 0.45 * Math.abs(Math.sin(this.time * 2.4 + p.phase));
            ctx.fillStyle = p.isGold
              ? `rgba(250, 204, 21, ${alpha})`
              : `rgba(56, 189, 248, ${alpha})`;
            ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.fill();
          } else if (this.effect === 'azargan') {
            if (p.kind === 'star') {
              const twinkle = 0.4 + 0.6 * Math.abs(Math.sin(this.time * 2 + p.phase));
              ctx.fillStyle = `rgba(254, 240, 138, ${twinkle})`;
              ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.fill();
            } else {
              p.x += p.vx + Math.sin(this.time * 3 + p.phase) * 0.35;
              p.y += p.vy;
              if (p.y < h * 0.25) {
                p.y = h - 82;
                p.x = Math.random() < 0.5 ? 52 + (Math.random() * 18 - 9) : w - 52 + (Math.random() * 18 - 9);
              }
              ctx.fillStyle = `rgba(251, 146, 60, ${0.45 + Math.random() * 0.5})`;
              ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.fill();
            }
          } else if (this.effect === 'springRainFlowers') {
            p.x += p.vx;
            p.y += p.vy;
            if (p.y > h + 20) { p.y = -20; p.x = Math.random() * w; }
            if (p.x > w + 20) { p.x = -20; }
            if (p.kind === 'rain') {
              ctx.strokeStyle = 'rgba(2, 132, 199, 0.42)';
              ctx.lineWidth = 1.5;
              ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x + 2.5, p.y + p.size); ctx.stroke();
            } else {
              p.angle += p.va;
              ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.angle);
              ctx.fillStyle = 'rgba(34, 197, 94, 0.72)';
              ctx.beginPath(); ctx.ellipse(0, 0, p.size, p.size * 0.45, 0, 0, Math.PI * 2); ctx.fill();
              ctx.restore();
            }
          } else if (this.effect === 'butterflies') {
            p.x += p.vx;
            p.y += p.vy + Math.sin(this.time * 2.5 + p.phase) * 0.45;
            if (p.x > w + 25) p.x = -25;
            if (p.x < -25) p.x = w + 25;
            if (p.y > h + 25) p.y = -25;
            if (p.y < -25) p.y = h + 25;
            const wing = Math.abs(Math.sin(this.time * 9 + p.phase));
            const palettes = [['#db2777', '#f472b6'], ['#9333ea', '#c084fc'], ['#ea580c', '#fbbf24'], ['#0284c7', '#38bdf8'], ['#16a34a', '#4ade80'], ['#e11d48', '#fda4af']];
            const [c1, c2] = palettes[p.palette % palettes.length];
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.fillStyle = c1;
            ctx.beginPath(); ctx.ellipse(-p.size * 0.45 * wing, -2, p.size * 0.55 * wing, p.size * 0.4, -0.35, 0, Math.PI * 2); ctx.fill();
            ctx.beginPath(); ctx.ellipse(p.size * 0.45 * wing, -2, p.size * 0.55 * wing, p.size * 0.4, 0.35, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = c2;
            ctx.beginPath(); ctx.ellipse(-p.size * 0.35 * wing, 5, p.size * 0.4 * wing, p.size * 0.3, 0.25, 0, Math.PI * 2); ctx.fill();
            ctx.beginPath(); ctx.ellipse(p.size * 0.35 * wing, 5, p.size * 0.4 * wing, p.size * 0.3, -0.25, 0, Math.PI * 2); ctx.fill();
            ctx.restore();
          } else if (this.effect === 'goldenSparkle' || this.effect === 'dey_18_19') {
            p.x += p.vx;
            p.y += p.vy;
            if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
            const alpha = 0.28 + 0.55 * Math.abs(Math.sin(this.time * 2.5 + p.phase));
            ctx.fillStyle = `rgba(250, 204, 21, ${alpha})`;
            ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.fill();
          } else if (this.effect === 'tirgan') {
            p.x += p.vx + Math.sin(this.time * 1.5 + p.phase) * 0.3;
            p.y += p.vy;
            if (p.y > h + 15) { p.y = -15; p.x = Math.random() * w; }
            if (p.y < -15) { p.y = h + 15; p.x = Math.random() * w; }
            const alpha = 0.4 + 0.45 * Math.abs(Math.sin(this.time * 2.5 + p.phase));
            ctx.fillStyle = p.isDrop ? `rgba(56, 189, 248, ${alpha})` : `rgba(250, 204, 21, ${alpha})`;
            ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.fill();
          } else if (this.effect === 'summerVacation') {
            p.x += p.vx;
            p.y += Math.sin(this.time * 1.5 + p.phase) * 0.25;
            p.angle += p.va;
            if (p.x > w + 30) p.x = -30;
            if (p.x < -30) p.x = w + 30;
            const iconMap = { flamingo: '🦩', watermelon: '🍉', popsicle: '🍦', sunglasses: '🕶️', beachball: '🏖️', umbrella: '⛱️' };
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.angle);
            ctx.font = `${p.size}px sans-serif`;
            ctx.globalAlpha = 0.55;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(iconMap[p.kind] || '☀️', 0, 0);
            ctx.restore();
          } else if (this.effect === 'dandelions') {
            p.x += p.vx + Math.sin(this.time * 1.5 + p.phase) * 0.35;
            p.y += p.vy;
            if (p.x > w + 20) p.x = -20;
            if (p.y < -20) { p.y = h + 20; p.x = Math.random() * w; }
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.9)';
            ctx.lineWidth = 1.25;
            ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, p.size * 1.3); ctx.stroke();
            for (let a = -3; a <= 3; a++) {
              const ang = -Math.PI / 2 + a * 0.35;
              ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(ang) * p.size, Math.sin(ang) * p.size); ctx.stroke();
            }
            ctx.restore();
          } else if (this.effect === 'autumnLeaves' || this.effect === 'crimsonLeaves') {
            p.x += p.vx + Math.sin(this.time + p.angle) * 0.35;
            p.y += p.vy;
            p.angle += p.va;
            if (p.y > h + 20) { p.y = -20; p.x = Math.random() * w; }
            if (p.x > w + 25) { p.x = -20; }
            this.drawAutumnLeaf(ctx, p);
          } else if (this.effect === 'rain') {
            p.x += p.vx;
            p.y += p.vy;
            if (p.y > h + 20) { p.y = -20; p.x = Math.random() * w; }
            if (p.x > w + 20) { p.x = -20; }
            ctx.strokeStyle = 'rgba(51, 65, 85, 0.42)';
            ctx.lineWidth = 1.4;
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x + 2.5, p.y + p.size); ctx.stroke();
          } else if (this.effect === 'snowXmas' || this.effect === 'blizzard' || this.effect === 'sprout' || this.effect === 'newyear') {
            p.x += p.vx + Math.sin(this.time + p.angle) * 0.25;
            p.y += p.vy;
            p.angle += p.va || 0;
            if (p.y > h + 18) { p.y = -18; p.x = Math.random() * w; }
            if (p.x > w + 18) { p.x = -18; }
            if (p.x < -18) { p.x = w + 18; }
            this.drawSnowflake(ctx, p);
          } else if (this.effect === 'yalda') {
            p.x += p.vx;
            p.y += p.vy;
            p.angle += p.va;
            if (p.y > h + 24) { p.y = -24; p.x = Math.random() * w; }
            ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.angle);
            ctx.font = `${p.size * 1.4}px sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
            ctx.fillText(p.kind === 'pomegranate' ? '❤️' : '🍉', 0, 0);
            ctx.restore();
          } else if (this.effect === 'halloween') {
            p.x += p.vx;
            p.y += p.vy + Math.sin(this.time * 2 + p.phase) * 0.25;
            if (p.x > w + 24) p.x = -24;
            if (p.x < -24) p.x = w + 24;
            if (p.y > h + 24) p.y = -24;
            if (p.y < -24) p.y = h + 24;
            ctx.save(); ctx.translate(p.x, p.y);
            ctx.font = `${p.size * 1.5}px sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
            ctx.fillText(p.kind === 'pumpkin' ? '🎃' : (p.kind === 'bat' ? '🦇' : '👻'), 0, 0);
            ctx.restore();
          } else if (this.effect === 'arbor') {
            p.x += p.vx + Math.sin(this.time + p.angle) * 0.25;
            p.y += p.vy;
            p.angle += p.va;
            if (p.y > h + 20) { p.y = -20; p.x = Math.random() * w; }
            ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.angle);
            ctx.fillStyle = 'rgba(74, 222, 128, 0.78)';
            ctx.beginPath(); ctx.ellipse(0, 0, p.size, p.size * 0.45, 0, 0, Math.PI * 2); ctx.fill();
            ctx.restore();
          } else if (this.effect === 'sepandarmazgan') {
            p.x += p.vx + Math.sin(this.time * 2 + p.phase) * 0.35;
            p.y += p.vy;
            if (p.y < -20) { p.y = h + 20; p.x = Math.random() * w; }
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.fillStyle = p.color;
            ctx.globalAlpha = 0.72;
            const s = p.size * 0.55;
            ctx.beginPath();
            ctx.moveTo(0, s);
            ctx.bezierCurveTo(-s * 1.5, -s * 0.5, -s * 0.8, -s * 1.8, 0, -s * 0.6);
            ctx.bezierCurveTo(s * 0.8, -s * 1.8, s * 1.5, -s * 0.5, 0, s);
            ctx.fill();
            ctx.restore();
          } else if (this.effect === 'chaharshanbesuri') {
            p.x += p.vx + Math.sin(this.time * 4) * 0.3;
            p.y += p.vy;
            if (p.y < h * 0.28) { p.y = h - 42; p.x = w * 0.35 + Math.random() * w * 0.3; }
            ctx.fillStyle = `rgba(251, 146, 60, ${0.45 + Math.random() * 0.5})`;
            ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.fill();
          } else if (this.effect === 'mens') {
            p.x += p.vx;
            p.y += p.vy;
            if (p.y > h + 24) { p.y = -24; p.x = Math.random() * w; }
            if (p.x > w + 24) p.x = -24;
            if (p.x < -24) p.x = w + 24;
            ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.angle);
            ctx.font = `${p.size * 1.4}px sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
            ctx.globalAlpha = 0.65;
            ctx.fillText(p.kind === 'tie' ? '👔' : (p.kind === 'glasses' ? '🕶️' : '⌚'), 0, 0);
            ctx.restore();
          }
        }
      }

      /* ۱ فروردین: سفره هفت‌سین بزرگ + آتش‌بازی ایرانی + تایپوگرافی «نوروز پیروز» بدون قاب بیضی */
      drawFullHaftSinScene(ctx) {
        const w = this.width, h = this.height, cx = w * 0.5;
        ctx.save();

        // آتش‌بازی ایرانی در آسمان
        if (Math.random() < 0.045 && this.fireworks.length < 4) this.spawnFirework();
        for (let i = this.fireworks.length - 1; i >= 0; i--) {
          const fw = this.fireworks[i];
          fw.y += fw.vy;
          ctx.fillStyle = fw.color;
          ctx.beginPath(); ctx.arc(fw.x, fw.y, 2.8, 0, Math.PI * 2); ctx.fill();
          if (fw.y <= fw.targetY) {
            for (let s = 0; s < 26; s++) {
              const a = (s * Math.PI * 2) / 26;
              const spd = 1.4 + Math.random() * 2.4;
              this.fireworkSparks.push({ x: fw.x, y: fw.y, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd, alpha: 1, color: fw.color });
            }
            this.fireworks.splice(i, 1);
          }
        }
        for (let i = this.fireworkSparks.length - 1; i >= 0; i--) {
          const sp = this.fireworkSparks[i];
          sp.x += sp.vx; sp.y += sp.vy; sp.vy += 0.035; sp.alpha -= 0.017;
          if (sp.alpha <= 0) { this.fireworkSparks.splice(i, 1); continue; }
          ctx.save(); ctx.globalAlpha = sp.alpha; ctx.fillStyle = sp.color;
          ctx.beginPath(); ctx.arc(sp.x, sp.y, 2.4, 0, Math.PI * 2); ctx.fill(); ctx.restore();
        }

        // تایپوگرافی «نوروز پیروز» طلایی و نرم در پس‌زمینه (بدون قاب بیضی سفید)
        ctx.save();
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = '800 44px Vazirmatn, sans-serif';
        ctx.fillStyle = 'rgba(254, 240, 138, 0.36)';
        ctx.shadowColor = 'rgba(250, 204, 21, 0.55)';
        ctx.shadowBlur = 22;
        ctx.fillText('نوروز پیروز', cx, h * 0.44);
        ctx.restore();

        // سفره هفت‌سین بزرگ و واضح در پایین صفحه
        const tableY = h - 54;
        const tableGrad = ctx.createLinearGradient(0, tableY - 8, 0, h);
        tableGrad.addColorStop(0, 'rgba(255, 255, 255, 0.22)');
        tableGrad.addColorStop(1, 'rgba(6, 78, 59, 0.45)');
        ctx.fillStyle = tableGrad;
        ctx.fillRect(0, tableY, w, 54);

        // 1. سبزه بزرگ با روبان قرمز (سمت چپ)
        const sabzehX = cx - 135;
        ctx.fillStyle = '#e2e8f0';
        ctx.beginPath(); ctx.ellipse(sabzehX, tableY + 5, 32, 11, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#22c55e';
        ctx.beginPath(); ctx.roundRect(sabzehX - 27, tableY - 38, 54, 40, 10); ctx.fill();
        ctx.fillStyle = '#dc2626';
        ctx.fillRect(sabzehX - 28, tableY - 19, 56, 6);

        // 2. گلدان سنبل بنفش ثابت
        const hyacinthX = cx - 76;
        ctx.fillStyle = '#f8fafc';
        ctx.beginPath();
        ctx.moveTo(hyacinthX - 14, tableY - 26);
        ctx.lineTo(hyacinthX + 14, tableY - 26);
        ctx.lineTo(hyacinthX + 10, tableY + 3);
        ctx.lineTo(hyacinthX - 10, tableY + 3);
        ctx.closePath(); ctx.fill();
        ctx.strokeStyle = '#16a34a'; ctx.lineWidth = 4; ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(hyacinthX - 3, tableY - 26); ctx.quadraticCurveTo(hyacinthX - 15, tableY - 48, hyacinthX - 11, tableY - 66);
        ctx.moveTo(hyacinthX + 3, tableY - 26); ctx.quadraticCurveTo(hyacinthX + 15, tableY - 48, hyacinthX + 11, tableY - 66);
        ctx.stroke();
        const petalOffsets = [[0,-44],[-7,-48],[7,-48],[-8,-56],[0,-54],[8,-56],[-7,-64],[0,-62],[7,-64],[-4,-71],[4,-71],[0,-78]];
        petalOffsets.forEach(([dx, dy], idx) => {
          ctx.fillStyle = idx % 2 === 0 ? '#9333ea' : '#c084fc';
          ctx.beginPath(); ctx.arc(hyacinthX + dx, tableY + dy, 5.2, 0, Math.PI * 2); ctx.fill();
        });

        // 3. دو شمعدان برنجی با شعله روشن
        [cx - 30, cx + 88].forEach((sx, idx) => {
          ctx.fillStyle = '#d97706';
          ctx.fillRect(sx - 9, tableY - 6, 18, 8);
          ctx.fillRect(sx - 3, tableY - 28, 6, 22);
          ctx.fillStyle = '#dc2626';
          ctx.fillRect(sx - 4.5, tableY - 56, 9, 28);
          const sway = Math.sin(this.time * 4 + idx) * 1.4;
          ctx.fillStyle = '#facc15';
          ctx.beginPath(); ctx.ellipse(sx + sway, tableY - 65, 4, 8, 0, 0, Math.PI * 2); ctx.fill();
        });

        // 4. سیب سرخ بزرگ
        ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.arc(cx + 12, tableY - 12, 15, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#16a34a'; ctx.beginPath(); ctx.ellipse(cx + 17, tableY - 27, 6, 3, -0.5, 0, Math.PI * 2); ctx.fill();

        // 5. ظرف سماق
        ctx.fillStyle = '#f1f5f9'; ctx.beginPath(); ctx.ellipse(cx + 50, tableY - 4, 16, 7, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#991b1b'; ctx.beginPath(); ctx.ellipse(cx + 50, tableY - 8, 13, 6, 0, 0, Math.PI * 2); ctx.fill();

        // 6. تنگ سرکه شیشه‌ای
        const decX = cx + 132;
        ctx.fillStyle = 'rgba(224, 242, 254, 0.7)'; ctx.beginPath(); ctx.arc(decX, tableY - 15, 16, 0, Math.PI * 2); ctx.fill();
        ctx.fillRect(decX - 4.5, tableY - 44, 9, 18);

        // 7. ظرف سمنو و تخم‌مرغ‌های رنگی
        ctx.fillStyle = '#78350f'; ctx.beginPath(); ctx.ellipse(cx - 2, tableY + 8, 18, 9, 0, 0, Math.PI * 2); ctx.fill();
        [{ x: cx + 28, c: '#f472b6' }, { x: cx + 56, c: '#38bdf8' }, { x: cx + 84, c: '#facc15' }].forEach((egg) => {
          ctx.fillStyle = egg.c; ctx.beginPath(); ctx.ellipse(egg.x, tableY + 10, 7, 10, 0, 0, Math.PI * 2); ctx.fill();
        });

        ctx.restore();
      }

      spawnFirework() {
        const w = this.width || 460, h = this.height || 460;
        const palette = ['#facc15', '#fb7185', '#38bdf8', '#34d399', '#c084fc'];
        this.fireworks.push({
          x: w * (0.18 + Math.random() * 0.64),
          y: h * 0.72,
          targetY: h * (0.16 + Math.random() * 0.24),
          vy: -4.4 - Math.random() * 1.8,
          color: palette[Math.floor(Math.random() * palette.length)]
        });
      }

      drawNowruzItem(ctx, p) {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        if (p.kind === 'apple') {
          ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.arc(0, 0, p.size * 0.65, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#16a34a'; ctx.beginPath(); ctx.ellipse(4, -p.size * 0.68, 6, 3, -0.5, 0, Math.PI * 2); ctx.fill();
        } else if (p.kind === 'hyacinth') {
          ctx.fillStyle = '#f8fafc'; ctx.fillRect(-7, 2, 14, 12);
          ctx.fillStyle = '#9333ea';
          [-5, 0, 5].forEach(dx => { ctx.beginPath(); ctx.arc(dx, -6, 5.5, 0, Math.PI * 2); ctx.fill(); });
        } else if (p.kind === 'garlic') {
          ctx.fillStyle = '#f1f5f9'; ctx.beginPath(); ctx.ellipse(0, 0, p.size * 0.55, p.size * 0.65, 0, 0, Math.PI * 2); ctx.fill();
        } else if (p.kind === 'vinegar') {
          ctx.fillStyle = 'rgba(224,242,254,0.85)'; ctx.beginPath(); ctx.arc(0, 2, p.size * 0.55, 0, Math.PI * 2); ctx.fill();
          ctx.fillRect(-4, -p.size * 0.75, 8, 9);
        } else if (p.kind === 'tuberose') {
          ctx.fillStyle = '#ffffff';
          for (let i = 0; i < 6; i++) { ctx.rotate(Math.PI / 3); ctx.beginPath(); ctx.ellipse(0, -p.size * 0.45, 4, 8, 0, 0, Math.PI * 2); ctx.fill(); }
        } else if (p.kind === 'sumac') {
          ctx.fillStyle = '#b91c1c'; ctx.beginPath(); ctx.ellipse(0, 2, p.size * 0.68, p.size * 0.4, 0, 0, Math.PI * 2); ctx.fill();
        } else if (p.kind === 'senjed') {
          ctx.fillStyle = '#d97706'; ctx.beginPath(); ctx.ellipse(0, 0, p.size * 0.55, p.size * 0.35, 0.3, 0, Math.PI * 2); ctx.fill();
        } else if (p.kind === 'samanoo') {
          ctx.fillStyle = '#78350f'; ctx.beginPath(); ctx.ellipse(0, 0, p.size * 0.72, p.size * 0.42, 0, 0, Math.PI * 2); ctx.fill();
        } else if (p.kind === 'coin') {
          ctx.fillStyle = '#facc15'; ctx.strokeStyle = '#ca8a04'; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.arc(0, 0, p.size * 0.52, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        }
        ctx.restore();
      }

      drawFarvardinBicycle(ctx) {
        const w = this.width, h = this.height;
        this.bikeX -= 0.85;
        if (this.bikeX < -180) this.bikeX = w + 160;
        const bx = this.bikeX;
        const by = h - 88;
        const groundY = h - 62;
        const wheelR = 23;

        // ریختن گل‌های بهاری از سبد دوچرخه روی زمین هنگام حرکت
        if (Math.random() < 0.30) {
          const colors = ['#f472b6', '#fb7185', '#c084fc', '#facc15', '#fbcfe8'];
          this.droppedFlowers.push({
            x: bx - 36 + (Math.random() * 24 - 12),
            y: by - 34,
            vx: -0.25 + Math.random() * 0.5,
            vy: 0.9 + Math.random() * 0.9,
            r: 2.8 + Math.random() * 2.8,
            color: colors[Math.floor(Math.random() * colors.length)],
            settled: false,
            alpha: 1
          });
        }

        // نگه داشتن تعداد گل‌ها در حد بهینه
        if (this.droppedFlowers.length > 75) {
          this.droppedFlowers.shift();
        }

        // رسم گل‌های در حال ریزش و نشسته‌شده روی زمین
        for (let i = this.droppedFlowers.length - 1; i >= 0; i--) {
          const fl = this.droppedFlowers[i];
          if (!fl.settled) {
            fl.x += fl.vx;
            fl.y += fl.vy;
            if (fl.y >= groundY) {
              fl.y = groundY + (Math.random() * 4 - 2);
              fl.settled = true;
            }
          } else {
            fl.alpha -= 0.002;
            if (fl.alpha <= 0) {
              this.droppedFlowers.splice(i, 1);
              continue;
            }
          }
          ctx.save();
          ctx.globalAlpha = Math.max(0, fl.alpha);
          ctx.fillStyle = fl.color;
          ctx.beginPath();
          ctx.arc(fl.x, fl.y, fl.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        ctx.save();
        ctx.translate(bx, by);
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        // چرخ جلو (چپ) و چرخ عقب (راست)
        [-36, 36].forEach((wx) => {
          ctx.strokeStyle = 'rgba(71, 85, 105, 0.72)';
          ctx.lineWidth = 4.2;
          ctx.beginPath();
          ctx.arc(wx, 0, wheelR, 0, Math.PI * 2);
          ctx.stroke();

          ctx.strokeStyle = 'rgba(244, 114, 182, 0.9)';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(wx, 0, wheelR - 3, 0, Math.PI * 2);
          ctx.stroke();

          ctx.save();
          ctx.translate(wx, 0);
          ctx.rotate(-this.time * 2.6);
          ctx.strokeStyle = 'rgba(148, 163, 184, 0.55)';
          ctx.lineWidth = 1.2;
          for (let a = 0; a < 6; a++) {
            ctx.rotate(Math.PI / 3);
            ctx.beginPath();
            ctx.moveTo(-wheelR + 3, 0);
            ctx.lineTo(wheelR - 3, 0);
            ctx.stroke();
          }
          ctx.restore();
        });

        // گلگیرهای صورتی
        ctx.strokeStyle = '#ec4899';
        ctx.lineWidth = 3.2;
        ctx.beginPath();
        ctx.arc(-36, 0, wheelR + 4, Math.PI * 1.05, Math.PI * 1.82);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(36, 0, wheelR + 4, Math.PI * 1.15, Math.PI * 1.95);
        ctx.stroke();

        // تنه کلاسیک صورتی دوچرخه
        ctx.strokeStyle = '#ec4899';
        ctx.lineWidth = 4.2;
        ctx.beginPath();
        ctx.moveTo(36, 0);
        ctx.lineTo(4, -2);
        ctx.lineTo(-28, -26);
        ctx.lineTo(-36, 0);
        ctx.moveTo(4, -2);
        ctx.lineTo(18, -32);
        ctx.moveTo(36, 0);
        ctx.lineTo(15, -24);
        ctx.quadraticCurveTo(-6, -12, -24, -18);
        ctx.stroke();

        // زین قهوه‌ای
        ctx.fillStyle = '#92400e';
        ctx.beginPath();
        ctx.ellipse(20, -34, 11, 4.5, 0.1, 0, Math.PI * 2);
        ctx.fill();

        // فرمان و دسته قهوه‌ای
        ctx.strokeStyle = '#64748b';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(-28, -26);
        ctx.lineTo(-24, -40);
        ctx.lineTo(-16, -40);
        ctx.stroke();
        ctx.strokeStyle = '#92400e';
        ctx.lineWidth = 4.5;
        ctx.beginPath();
        ctx.moveTo(-16, -40);
        ctx.lineTo(-9, -39);
        ctx.stroke();

        // سبد حصیری جلو دوچرخه
        ctx.fillStyle = '#d97706';
        ctx.beginPath();
        ctx.moveTo(-46, -35);
        ctx.lineTo(-28, -35);
        ctx.lineTo(-31, -20);
        ctx.lineTo(-43, -20);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#92400e';
        ctx.lineWidth = 1.2;
        ctx.stroke();

        // دسته گل‌های بهاری داخل سبد
        const blooms = [
          { x: -43, y: -38, c: '#f472b6', r: 5.5 },
          { x: -37, y: -42, c: '#fb7185', r: 6 },
          { x: -31, y: -38, c: '#c084fc', r: 5 },
          { x: -37, y: -35, c: '#facc15', r: 4 }
        ];
        ctx.fillStyle = '#16a34a';
        ctx.beginPath();
        ctx.ellipse(-46, -37, 4.5, 2.5, -0.5, 0, Math.PI * 2);
        ctx.ellipse(-28, -37, 4.5, 2.5, 0.5, 0, Math.PI * 2);
        ctx.fill();
        blooms.forEach((b) => {
          ctx.fillStyle = b.c;
          ctx.beginPath();
          ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
          ctx.fill();
        });

        ctx.restore();
      }

      drawSpringBlossom(ctx, p) {
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.angle); ctx.fillStyle = p.color; ctx.globalAlpha = 0.72;
        for (let i = 0; i < 5; i++) {
          ctx.rotate((Math.PI * 2) / 5);
          ctx.beginPath(); ctx.ellipse(0, -p.size * 0.45, p.size * 0.3, p.size * 0.48, 0, 0, Math.PI * 2); ctx.fill();
        }
        ctx.fillStyle = '#fef08a'; ctx.globalAlpha = 0.9;
        ctx.beginPath(); ctx.arc(0, 0, p.size * 0.18, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }

      drawSizdahBedarScene(ctx) {
        const w = this.width, h = this.height, cx = w * 0.5, baseY = h - 78, sway = Math.sin(this.time * 2) * 3;
        ctx.save();
        ctx.fillStyle = 'rgba(22,163,74,0.34)'; ctx.beginPath(); ctx.ellipse(cx, h - 16, w * 0.68, 56, 0, 0, Math.PI * 2); ctx.fill();
        for (let i = -14; i <= 14; i++) {
          const sx = cx + i * 2.6;
          ctx.strokeStyle = i % 2 === 0 ? '#22c55e' : '#15803d'; ctx.lineWidth = 3.2; ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(sx, baseY + 6); ctx.quadraticCurveTo(sx + sway * 0.5, baseY - 26, sx + i * 1.1 + sway, baseY - 56); ctx.stroke();
        }
        ctx.strokeStyle = '#16a34a'; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.ellipse(cx, baseY - 46, 18, 9, 0.2, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.arc(cx, baseY - 46, 6, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }

      drawSpringClouds(ctx) {
        const w = this.width, drift = (this.time * 9) % (w + 180) - 90;
        const drawCloud = (cx, cy, s, alpha) => {
          ctx.save(); ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
          ctx.beginPath(); ctx.arc(cx, cy, s, 0, Math.PI * 2); ctx.arc(cx + s * 0.82, cy - s * 0.2, s * 0.78, 0, Math.PI * 2); ctx.arc(cx - s * 0.78, cy + s * 0.12, s * 0.68, 0, Math.PI * 2); ctx.fill();
          ctx.restore();
        };
        drawCloud(drift, 38, 22, 0.72);
        drawCloud((drift + w * 0.52) % (w + 180) - 90, 58, 18, 0.62);
      }

      drawOrdibeheshtUmbrella(ctx) {
        const w = this.width;
        const h = this.height;
        const baseY = h - 76;

        const drawSingleUmbrella = (cx, cy, r, angle, mainColor, patternType) => {
          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate(angle);

          // دسته چوبی چتر
          ctx.strokeStyle = '#78350f';
          ctx.lineWidth = Math.max(2.6, r * 0.085);
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(0, -r * 0.1);
          ctx.lineTo(0, r * 1.15);
          ctx.arc(r * 0.16, r * 1.15, r * 0.16, Math.PI, 0, true);
          ctx.stroke();

          // سایبان چتر
          ctx.fillStyle = mainColor;
          ctx.beginPath();
          ctx.arc(0, 0, r, Math.PI, 0, false);
          const scallops = 4;
          const sw = (r * 2) / scallops;
          for (let i = scallops - 1; i >= 0; i--) {
            const x1 = -r + i * sw;
            const x2 = x1 + sw;
            ctx.quadraticCurveTo((x1 + x2) / 2, r * 0.16, x1, 0);
          }
          ctx.closePath();
          ctx.fill();

          // طرح روی چتر
          if (patternType === 'daisy') {
            [[-0.45, -0.35], [0, -0.58], [0.45, -0.35]].forEach(([dx, dy]) => {
              const fx = dx * r, fy = dy * r, pr = r * 0.11;
              ctx.fillStyle = '#ffffff';
              for (let a = 0; a < 5; a++) {
                const ang = (a * Math.PI * 2) / 5;
                ctx.beginPath();
                ctx.arc(fx + Math.cos(ang) * pr, fy + Math.sin(ang) * pr, pr * 0.72, 0, Math.PI * 2);
                ctx.fill();
              }
              ctx.fillStyle = '#f59e0b';
              ctx.beginPath();
              ctx.arc(fx, fy, pr * 0.65, 0, Math.PI * 2);
              ctx.fill();
            });
          } else if (patternType === 'dots') {
            ctx.fillStyle = 'rgba(255, 255, 255, 0.88)';
            [[-0.42, -0.32], [0, -0.6], [0.42, -0.32], [-0.2, -0.18], [0.22, -0.18]].forEach(([dx, dy]) => {
              ctx.beginPath();
              ctx.arc(dx * r, dy * r, r * 0.09, 0, Math.PI * 2);
              ctx.fill();
            });
          } else if (patternType === 'hearts') {
            ctx.fillStyle = 'rgba(255, 255, 255, 0.88)';
            [[-0.38, -0.32], [0.38, -0.32], [0, -0.58]].forEach(([dx, dy]) => {
              const hx = dx * r, hy = dy * r, hs = r * 0.12;
              ctx.beginPath();
              ctx.arc(hx - hs * 0.4, hy, hs * 0.5, 0, Math.PI * 2);
              ctx.arc(hx + hs * 0.4, hy, hs * 0.5, 0, Math.PI * 2);
              ctx.moveTo(hx - hs * 0.88, hy + hs * 0.12);
              ctx.lineTo(hx, hy + hs * 1.15);
              ctx.lineTo(hx + hs * 0.88, hy + hs * 0.12);
              ctx.fill();
            });
          }

          // نوک چوبی بالای چتر
          ctx.fillStyle = '#78350f';
          ctx.fillRect(-r * 0.05, -r * 1.14, r * 0.1, r * 0.16);
          ctx.restore();
        };

        // چتر آبی خال‌خال (چپ) - بزرگ‌تر شده
        drawSingleUmbrella(w * 0.14, baseY + 12, 39, -0.52, '#38bdf8', 'dots');
        // چتر مرجانی قلب‌دار (راست) - بزرگ‌تر شده
        drawSingleUmbrella(w * 0.34, baseY + 14, 36, -0.34, '#fb7185', 'hearts');
        // چتر زرد گل‌بابونه‌ای بزرگ (وسط و بالاتر) - بزرگ‌تر شده
        drawSingleUmbrella(w * 0.23, baseY - 2, 58, -0.44, '#facc15', 'daisy');
      }

      drawOrdibeheshtganScene(ctx) {
        const w = this.width, h = this.height;
        ctx.save();

        // ۱. آسمان روشن و پاک با پرتوهای ملایم خورشید (حس پاکی و راستی)
        const sky = ctx.createLinearGradient(0, 0, 0, h * 0.75);
        sky.addColorStop(0, 'rgba(56, 189, 248, 0.30)');
        sky.addColorStop(0.55, 'rgba(224, 242, 254, 0.25)');
        sky.addColorStop(1, 'rgba(254, 249, 195, 0.28)');
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, w, h);

        // پرتوهای نورانی خورشید از بالا راست
        const sunGlow = ctx.createRadialGradient(w * 0.72, h * 0.14, 10, w * 0.72, h * 0.14, w * 0.65);
        sunGlow.addColorStop(0, 'rgba(255, 255, 255, 0.85)');
        sunGlow.addColorStop(0.35, 'rgba(254, 240, 138, 0.32)');
        sunGlow.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = sunGlow;
        ctx.fillRect(0, 0, w, h);

        // ۲. ستون‌های تخت جمشید در سمت راست
        const colColor = 'rgba(217, 179, 118, 0.34)';
        const colTopColor = 'rgba(180, 138, 76, 0.38)';
        [
          { x: w - 34, ch: 148, cw: 14 },
          { x: w - 68, ch: 126, cw: 12 },
          { x: w - 100, ch: 102, cw: 10 },
          { x: w - 130, ch: 78, cw: 8 }
        ].forEach((c) => {
          ctx.fillStyle = colColor;
          ctx.fillRect(c.x - c.cw / 2, h - c.ch, c.cw, c.ch);
          ctx.fillStyle = colTopColor;
          ctx.fillRect(c.x - c.cw * 0.78, h - c.ch - 7, c.cw * 1.56, 7);
          ctx.fillRect(c.x - c.cw * 0.72, h - 10, c.cw * 1.44, 10);
        });

        // ۳. دختری با لباس سفید و کمربند طلایی در سمت چپ (در حال گل‌پاشی)
        const gx = w * 0.17, gy = h - 46;
        const dressSway = Math.sin(this.time * 1.6) * 3;

        // موهای بلند و موج‌دار
        ctx.fillStyle = 'rgba(92, 58, 33, 0.85)';
        ctx.beginPath();
        ctx.moveTo(gx - 2, gy - 98);
        ctx.quadraticCurveTo(gx - 34, gy - 82 + dressSway, gx - 42, gy - 54);
        ctx.quadraticCurveTo(gx - 20, gy - 62, gx - 4, gy - 76);
        ctx.closePath();
        ctx.fill();

        // دامن و لباس سفید مواج
        ctx.fillStyle = 'rgba(255, 255, 255, 0.94)';
        ctx.beginPath();
        ctx.moveTo(gx - 10, gy - 76);
        ctx.lineTo(gx + 10, gy - 76);
        ctx.quadraticCurveTo(gx + 22, gy - 32, gx + 34, gy + 20);
        ctx.lineTo(gx - 42 - dressSway, gy + 20);
        ctx.quadraticCurveTo(gx - 28, gy - 26, gx - 10, gy - 76);
        ctx.closePath();
        ctx.fill();

        // کمربند طلایی
        ctx.fillStyle = '#d97706';
        ctx.fillRect(gx - 13, gy - 52, 26, 7);

        // آستین و دست‌های کشیده به سمت راست برای پاشیدن گل
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.92)';
        ctx.lineWidth = 7;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(gx + 6, gy - 72);
        ctx.quadraticCurveTo(gx + 28, gy - 74, gx + 48, gy - 82 + dressSway * 0.4);
        ctx.stroke();

        // سر و تاج گل
        ctx.fillStyle = '#fde68a';
        ctx.beginPath();
        ctx.arc(gx + 1, gy - 90, 9.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#f472b6';
        ctx.beginPath();
        ctx.arc(gx - 4, gy - 97, 3.2, 0, Math.PI * 2);
        ctx.arc(gx + 2, gy - 98, 3.2, 0, Math.PI * 2);
        ctx.fill();

        // ۴. قوسِ گل‌ها و گلبرگ‌های صورتی در حال پاشیده شدن
        const petalColors = ['#f472b6', '#fb7185', '#fbcfe8', '#ec4899', '#facc15'];
        for (let i = 0; i < 16; i++) {
          const t = ((i / 16) + this.time * 0.16) % 1;
          const px = gx + 46 + t * 112;
          const py = gy - 86 - Math.sin(t * Math.PI) * 34 + t * 52;
          ctx.fillStyle = petalColors[i % petalColors.length];
          ctx.globalAlpha = Math.max(0.18, 0.85 * (1 - t * 0.6));
          ctx.beginPath();
          ctx.ellipse(px, py, 3.8 + (i % 2) * 1.4, 2.6, t * 4, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;

        // ۵. گلستان پر از گل‌های صورتی و سفید در پایین صفحه
        const flowerPalette = ['#f472b6', '#fb7185', '#ffffff', '#fbcfe8', '#facc15'];
        for (let i = 0; i < 18; i++) {
          const fx = 14 + (i * (w - 28)) / 17;
          const fy = h - 12 - (i % 3) * 9;
          ctx.fillStyle = 'rgba(22, 163, 74, 0.45)';
          ctx.beginPath(); ctx.ellipse(fx, fy + 6, 12, 6, 0, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = flowerPalette[i % flowerPalette.length];
          ctx.beginPath(); ctx.arc(fx, fy, 6.5 + (i % 2) * 2.5, 0, Math.PI * 2); ctx.fill();
        }

        ctx.restore();
      }

      drawKhordadganScene(ctx) {
        const w = this.width, h = this.height;
        ctx.save();
        ctx.fillStyle = 'rgba(14, 165, 233, 0.28)';
        ctx.beginPath(); ctx.moveTo(0, h - 55);
        for (let x = 0; x <= w; x += 20) ctx.lineTo(x, h - 55 + Math.sin(x * 0.03 + this.time * 2) * 8);
        ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.closePath(); ctx.fill();
        this.drawKhordadLily(ctx, 56, h - 42, 16, '#ffffff', '#818cf8');
        this.drawKhordadLily(ctx, w - 56, h - 42, 16, '#ffffff', '#a78bfa');
        ctx.restore();
      }

      drawKhordadLily(ctx, x, y, r, c1, c2) {
        ctx.save(); ctx.translate(x, y);
        for (let i = 0; i < 6; i++) {
          ctx.rotate(Math.PI / 3);
          ctx.fillStyle = i % 2 === 0 ? c1 : c2;
          ctx.beginPath(); ctx.ellipse(0, -r * 0.55, r * 0.28, r * 0.55, 0, 0, Math.PI * 2); ctx.fill();
        }
        ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.arc(0, 0, r * 0.22, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }

      drawAmordadganScene(ctx) {
        const w = this.width, h = this.height;
        ctx.save();
        ctx.strokeStyle = 'rgba(250, 204, 21, 0.35)'; ctx.lineWidth = 2; ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = 'rgba(56, 189, 248, 0.28)'; ctx.fillRect(22, h * 0.35, 22, h * 0.65);
        ctx.strokeStyle = '#eab308'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(w - 36, h - 18); ctx.quadraticCurveTo(w - 46, h - 65, w - 28, h - 98); ctx.stroke();
        ctx.restore();
      }

      drawMehreganScene(ctx) {
        const w = this.width, h = this.height;
        ctx.save();
        ctx.fillStyle = 'rgba(251, 191, 36, 0.14)';
        [36, 68, w - 68, w - 36].forEach(x => { ctx.fillRect(x - 6, h - 135, 12, 135); ctx.fillRect(x - 10, h - 142, 20, 8); });
        ctx.fillStyle = '#d97706'; ctx.beginPath(); ctx.moveTo(w - 60, h - 50); ctx.lineTo(w - 36, h - 50); ctx.lineTo(w - 42, h - 22); ctx.lineTo(w - 54, h - 22); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.ellipse(w - 48, h - 58, 7, 12, 0, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }

      drawAbanganScene(ctx) {
        const w = this.width, h = this.height;
        ctx.save();
        ctx.fillStyle = 'rgba(56, 189, 248, 0.26)';
        ctx.beginPath(); ctx.moveTo(0, h - 46);
        for (let x = 0; x <= w; x += 20) ctx.lineTo(x, h - 46 + Math.sin(x * 0.03 + this.time * 2) * 5);
        ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.closePath(); ctx.fill();
        this.drawKhordadLily(ctx, w * 0.5, h - 28, 15, '#ffffff', '#facc15');
        ctx.restore();
      }

      drawAzarganScene(ctx) {
        const w = this.width, h = this.height;
        ctx.save();
        [52, w - 52].forEach((fx) => {
          ctx.fillStyle = '#b45309'; ctx.fillRect(fx - 12, h - 18, 24, 10); ctx.fillRect(fx - 6, h - 52, 12, 34);
          ctx.fillStyle = '#f97316'; ctx.beginPath(); ctx.moveTo(fx - 12, h - 52); ctx.lineTo(fx, h - 92); ctx.lineTo(fx + 12, h - 52); ctx.closePath(); ctx.fill();
        });
        ctx.restore();
      }

      drawAutumnLeaf(ctx, p) {
        const s = p.size || 12;
        const type = (p.leafType || 0) % 6;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle || 0);
        ctx.globalAlpha = 0.88;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        const veinColor = 'rgba(255, 255, 255, 0.82)';

        if (type === 0) {
          // 1. برگ افرای سرخ تیره (Maple)
          ctx.fillStyle = '#8e1616';
          ctx.beginPath();
          ctx.moveTo(0, s * 0.95);
          ctx.lineTo(s * 0.14, s * 0.42);
          ctx.lineTo(s * 0.68, s * 0.55);
          ctx.lineTo(s * 0.52, s * 0.18);
          ctx.lineTo(s * 1.0, -s * 0.05);
          ctx.lineTo(s * 0.62, -s * 0.25);
          ctx.lineTo(s * 0.72, -s * 0.52);
          ctx.lineTo(s * 0.32, -s * 0.44);
          ctx.lineTo(s * 0.24, -s * 0.92);
          ctx.lineTo(0, -s * 0.62);
          ctx.lineTo(-s * 0.24, -s * 0.92);
          ctx.lineTo(-s * 0.32, -s * 0.44);
          ctx.lineTo(-s * 0.72, -s * 0.52);
          ctx.lineTo(-s * 0.62, -s * 0.25);
          ctx.lineTo(-s * 1.0, -s * 0.05);
          ctx.lineTo(-s * 0.52, s * 0.18);
          ctx.lineTo(-s * 0.68, s * 0.55);
          ctx.lineTo(-s * 0.14, s * 0.42);
          ctx.closePath();
          ctx.fill();

          // ساقه و رگبرگ‌های سفید شعاعی
          ctx.strokeStyle = '#8e1616';
          ctx.lineWidth = Math.max(1.2, s * 0.1);
          ctx.beginPath();
          ctx.moveTo(0, s * 0.45);
          ctx.lineTo(0, s * 1.25);
          ctx.stroke();

          ctx.strokeStyle = veinColor;
          ctx.lineWidth = Math.max(0.8, s * 0.06);
          ctx.beginPath();
          ctx.moveTo(0, s * 0.45); ctx.lineTo(0, -s * 0.55);
          ctx.moveTo(0, s * 0.45); ctx.lineTo(-s * 0.6, -s * 0.05);
          ctx.moveTo(0, s * 0.45); ctx.lineTo(s * 0.6, -s * 0.05);
          ctx.moveTo(0, s * 0.45); ctx.lineTo(-s * 0.42, s * 0.35);
          ctx.moveTo(0, s * 0.45); ctx.lineTo(s * 0.42, s * 0.35);
          ctx.stroke();
        } else if (type === 1) {
          // 2. برگ بلوط نارنجی (Oak)
          ctx.fillStyle = '#e86a29';
          ctx.beginPath();
          ctx.moveTo(0, s * 0.9);
          ctx.quadraticCurveTo(s * 0.55, s * 0.72, s * 0.35, s * 0.42);
          ctx.quadraticCurveTo(s * 0.78, s * 0.28, s * 0.46, 0);
          ctx.quadraticCurveTo(s * 0.8, -s * 0.28, s * 0.42, -s * 0.48);
          ctx.quadraticCurveTo(s * 0.45, -s * 0.92, 0, -s * 1.0);
          ctx.quadraticCurveTo(-s * 0.45, -s * 0.92, -s * 0.42, -s * 0.48);
          ctx.quadraticCurveTo(-s * 0.8, -s * 0.28, -s * 0.46, 0);
          ctx.quadraticCurveTo(-s * 0.78, s * 0.28, -s * 0.35, s * 0.42);
          ctx.quadraticCurveTo(-s * 0.55, s * 0.72, 0, s * 0.9);
          ctx.closePath();
          ctx.fill();

          ctx.strokeStyle = veinColor;
          ctx.lineWidth = Math.max(0.8, s * 0.065);
          ctx.beginPath();
          ctx.moveTo(0, s * 0.85); ctx.lineTo(0, -s * 0.82);
          ctx.moveTo(0, s * 0.45); ctx.lineTo(s * 0.34, s * 0.2);
          ctx.moveTo(0, s * 0.45); ctx.lineTo(-s * 0.34, s * 0.2);
          ctx.moveTo(0, 0); ctx.lineTo(s * 0.4, -s * 0.25);
          ctx.moveTo(0, 0); ctx.lineTo(-s * 0.4, -s * 0.25);
          ctx.moveTo(0, -s * 0.35); ctx.lineTo(s * 0.26, -s * 0.62);
          ctx.moveTo(0, -s * 0.35); ctx.lineTo(-s * 0.26, -s * 0.62);
          ctx.stroke();
        } else if (type === 2) {
          // 3. برگ طلایی/زرد توس (Golden Birch)
          ctx.fillStyle = '#eab364';
          ctx.beginPath();
          ctx.moveTo(0, -s * 0.95);
          ctx.bezierCurveTo(s * 0.75, -s * 0.45, s * 0.98, s * 0.35, 0, s * 0.78);
          ctx.bezierCurveTo(-s * 0.98, s * 0.35, -s * 0.75, -s * 0.45, 0, -s * 0.95);
          ctx.closePath();
          ctx.fill();

          ctx.strokeStyle = '#eab364';
          ctx.lineWidth = Math.max(1.2, s * 0.09);
          ctx.beginPath(); ctx.moveTo(0, s * 0.75); ctx.lineTo(0, s * 1.15); ctx.stroke();

          ctx.strokeStyle = veinColor;
          ctx.lineWidth = Math.max(0.8, s * 0.06);
          ctx.beginPath();
          ctx.moveTo(0, s * 0.72); ctx.lineTo(0, -s * 0.68);
          ctx.moveTo(0, s * 0.35); ctx.lineTo(s * 0.48, s * 0.02);
          ctx.moveTo(0, s * 0.35); ctx.lineTo(-s * 0.48, s * 0.02);
          ctx.moveTo(0, -s * 0.05); ctx.lineTo(s * 0.36, -s * 0.36);
          ctx.moveTo(0, -s * 0.05); ctx.lineTo(-s * 0.36, -s * 0.36);
          ctx.stroke();
        } else if (type === 3) {
          // 4. برگ زرشکی/ارغوانی تیره (Magenta / Plum)
          ctx.fillStyle = '#be185d';
          ctx.beginPath();
          ctx.moveTo(0, -s * 0.98);
          ctx.bezierCurveTo(s * 0.68, -s * 0.55, s * 0.78, s * 0.35, 0, s * 0.85);
          ctx.bezierCurveTo(-s * 0.78, s * 0.35, -s * 0.68, -s * 0.55, 0, -s * 0.98);
          ctx.closePath();
          ctx.fill();

          ctx.strokeStyle = veinColor;
          ctx.lineWidth = Math.max(0.8, s * 0.06);
          ctx.beginPath();
          ctx.moveTo(0, s * 0.78); ctx.lineTo(0, -s * 0.75);
          ctx.moveTo(0, s * 0.38); ctx.lineTo(s * 0.42, s * 0.08);
          ctx.moveTo(0, s * 0.38); ctx.lineTo(-s * 0.42, s * 0.08);
          ctx.moveTo(0, -s * 0.08); ctx.lineTo(s * 0.32, -s * 0.4);
          ctx.moveTo(0, -s * 0.08); ctx.lineTo(-s * 0.32, -s * 0.4);
          ctx.stroke();
        } else if (type === 4) {
          // 5. شاخه برگ نارنجی (Orange Twig)
          ctx.strokeStyle = '#ea6a28';
          ctx.fillStyle = '#ea6a28';
          ctx.lineWidth = Math.max(1.2, s * 0.09);
          ctx.beginPath();
          ctx.moveTo(0, s * 0.95);
          ctx.lineTo(0, -s * 0.65);
          ctx.stroke();

          ctx.beginPath(); ctx.ellipse(0, -s * 0.62, s * 0.2, s * 0.42, 0, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.ellipse(-s * 0.44, -s * 0.16, s * 0.18, s * 0.42, -0.82, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.ellipse(s * 0.44, -s * 0.16, s * 0.18, s * 0.42, 0.82, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.ellipse(-s * 0.4, s * 0.32, s * 0.16, s * 0.36, -0.95, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.ellipse(s * 0.4, s * 0.32, s * 0.16, s * 0.36, 0.95, 0, Math.PI * 2); ctx.fill();
        } else {
          // 6. برگ سبز زیتونی (Olive Green)
          ctx.fillStyle = '#6d8a31';
          ctx.beginPath();
          ctx.moveTo(0, -s * 0.92);
          ctx.bezierCurveTo(s * 0.64, -s * 0.5, s * 0.68, s * 0.38, 0, s * 0.82);
          ctx.bezierCurveTo(-s * 0.68, s * 0.38, -s * 0.64, -s * 0.5, 0, -s * 0.92);
          ctx.closePath();
          ctx.fill();

          ctx.strokeStyle = veinColor;
          ctx.lineWidth = Math.max(0.8, s * 0.06);
          ctx.beginPath();
          ctx.moveTo(0, s * 0.78); ctx.lineTo(0, -s * 0.72);
          for (let v = -0.35; v <= 0.35; v += 0.25) {
            ctx.moveTo(0, s * v); ctx.lineTo(s * 0.36, s * (v - 0.2));
            ctx.moveTo(0, s * v); ctx.lineTo(-s * 0.36, s * (v - 0.2));
          }
          ctx.stroke();
        }

        ctx.restore();
      }

      drawSummerBackground(ctx) {
        const w = this.width, h = this.height;
        ctx.save();
        ctx.fillStyle = 'rgba(8, 145, 178, 0.35)';
        ctx.beginPath(); ctx.moveTo(0, h - 52);
        for (let x = 0; x <= w; x += 20) ctx.lineTo(x, h - 52 + Math.sin(x * 0.04 + this.time * 2.5) * 6);
        ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.closePath(); ctx.fill();
        ctx.fillStyle = 'rgba(253, 186, 116, 0.55)'; ctx.beginPath(); ctx.ellipse(w * 0.3, h + 10, w * 0.55, 52, 0, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }

      drawDandelionPlants(ctx) {
        const h = this.height, cx = 64, baseY = h - 18, topY = h - 166;
        const sway = Math.sin(this.time * 1.4) * 5;
        ctx.save();
        ctx.strokeStyle = '#65a30d'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(cx, baseY); ctx.quadraticCurveTo(cx - 8, (baseY + topY) * 0.5, cx + sway, topY); ctx.stroke();
        ctx.strokeStyle = 'rgba(255,255,255,0.92)'; ctx.lineWidth = 1.4;
        for (let i = 0; i < 28; i++) {
          const a = (i * Math.PI * 2) / 28;
          ctx.beginPath(); ctx.moveTo(cx + sway, topY); ctx.lineTo(cx + sway + Math.cos(a) * 50, topY + Math.sin(a) * 50); ctx.stroke();
        }
        ctx.fillStyle = '#fef9c3'; ctx.beginPath(); ctx.arc(cx + sway, topY, 7, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }

      drawAzarWindLines(ctx) {
        const w = this.width, h = this.height;
        ctx.save(); ctx.strokeStyle = 'rgba(185, 28, 28, 0.16)'; ctx.lineWidth = 1.6;
        for (let i = 0; i < 4; i++) {
          const offset = ((this.time * 95 + i * 110) % (w + 180)) - 90;
          const y = h * (0.2 + i * 0.18);
          ctx.beginPath(); ctx.moveTo(offset, y); ctx.quadraticCurveTo(offset + 40, y - 10, offset + 85, y); ctx.stroke();
        }
        ctx.restore();
      }

      drawAzarGroundLeaves(ctx) {
        const w = this.width, h = this.height;
        for (let i = 0; i < 12; i++) {
          this.drawAutumnLeaf(ctx, { x: 24 + (i * (w - 48)) / 11, y: h - 14 - (i % 3) * 4, size: 10, angle: (i * 0.7) % Math.PI, leafType: i % 6 });
        }
      }

      drawBonfire(ctx) {
        const cx = this.width * 0.5, baseY = this.height - 28;
        ctx.save();
        ctx.fillStyle = '#ea580c'; ctx.beginPath(); ctx.moveTo(cx - 28, baseY); ctx.lineTo(cx, baseY - 76); ctx.lineTo(cx + 28, baseY); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.moveTo(cx - 16, baseY); ctx.lineTo(cx, baseY - 50); ctx.lineTo(cx + 16, baseY); ctx.closePath(); ctx.fill();
        ctx.restore();
      }

      drawTirArashScene(ctx, showArash = false) {
        const w = this.width, h = this.height;
        ctx.save();

        // ۱. آسمان روشن و خورشید درخشان تابستانی در افق راست
        const sky = ctx.createLinearGradient(0, 0, 0, h * 0.72);
        sky.addColorStop(0, 'rgba(56, 189, 248, 0.30)');
        sky.addColorStop(0.6, 'rgba(186, 230, 253, 0.22)');
        sky.addColorStop(1, 'rgba(254, 240, 138, 0.34)');
        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, w, h * 0.72);

        const sunX = w * 0.78, sunY = h * 0.62;
        const sunGlow = ctx.createRadialGradient(sunX, sunY, 6, sunX, sunY, 105);
        sunGlow.addColorStop(0, 'rgba(254, 249, 195, 0.96)');
        sunGlow.addColorStop(0.3, 'rgba(250, 204, 21, 0.55)');
        sunGlow.addColorStop(1, 'rgba(251, 146, 60, 0)');
        ctx.fillStyle = sunGlow;
        ctx.beginPath();
        ctx.arc(sunX, sunY, 105, 0, Math.PI * 2);
        ctx.fill();

        // ابرهای سفید تابستانی
        const cloudDrift = (this.time * 6) % (w + 160) - 80;
        const drawCloud = (cx, cy, s) => {
          ctx.fillStyle = 'rgba(255, 255, 255, 0.58)';
          ctx.beginPath();
          ctx.arc(cx, cy, s, 0, Math.PI * 2);
          ctx.arc(cx + s * 0.85, cy - s * 0.25, s * 0.78, 0, Math.PI * 2);
          ctx.arc(cx - s * 0.8, cy + s * 0.1, s * 0.68, 0, Math.PI * 2);
          ctx.fill();
        };
        drawCloud(cloudDrift, h * 0.18, 22);
        drawCloud((cloudDrift + w * 0.55) % (w + 160) - 80, h * 0.26, 17);

        // کوه‌های برفی دوردست
        ctx.fillStyle = 'rgba(224, 242, 254, 0.72)';
        ctx.beginPath();
        ctx.moveTo(w * 0.28, h);
        ctx.lineTo(w * 0.52, h * 0.56);
        ctx.lineTo(w * 0.64, h * 0.68);
        ctx.lineTo(w * 0.76, h * 0.59);
        ctx.lineTo(w, h * 0.72);
        ctx.lineTo(w, h);
        ctx.closePath();
        ctx.fill();

        // دریاچه فیروزه‌ای در پایین راست
        ctx.fillStyle = 'rgba(14, 165, 233, 0.36)';
        ctx.beginPath();
        ctx.ellipse(w * 0.76, h - 22, w * 0.24, 24, -0.05, 0, Math.PI * 2);
        ctx.fill();

        // صخره و سبزیِ پایین چپ
        ctx.fillStyle = 'rgba(120, 113, 108, 0.42)';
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

        // ۲. فیگور کامل آرش کمانگیر (فقط در ۳ تیر - جشن تیرگان)
        const capeWave = Math.sin(this.time * 3.5) * 6;
        const ax = w * 0.25, ay = h - 48;

        // شنل سرخ مواج در باد
        ctx.fillStyle = 'rgba(185, 28, 28, 0.88)';
        ctx.beginPath();
        ctx.moveTo(ax - 8, ay - 76);
        ctx.quadraticCurveTo(ax - 58, ay - 92 + capeWave, ax - 92, ay - 62 - capeWave * 0.6);
        ctx.lineTo(ax - 74, ay - 22);
        ctx.quadraticCurveTo(ax - 42, ay - 46 + capeWave * 0.5, ax - 4, ay - 48);
        ctx.closePath();
        ctx.fill();

        // تیردان چرمی پر از تیر پشت کمر
        ctx.save();
        ctx.translate(ax - 18, ay - 42);
        ctx.rotate(-0.45);
        ctx.fillStyle = '#78350f';
        ctx.fillRect(-5, -24, 10, 26);
        ctx.strokeStyle = '#fef3c7';
        ctx.lineWidth = 1.6;
        for (let t = -3; t <= 3; t += 3) {
          ctx.beginPath();
          ctx.moveTo(t, -24);
          ctx.lineTo(t, -36);
          ctx.stroke();
        }
        ctx.restore();

        // پاها (حالت زانو زده و استوار روی صخره)
        ctx.strokeStyle = '#1f2937';
        ctx.lineWidth = 10;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(ax - 6, ay - 22);
        ctx.lineTo(ax - 32, ay + 6);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(ax + 6, ay - 24);
        ctx.lineTo(ax + 24, ay - 8);
        ctx.lineTo(ax + 16, ay + 8);
        ctx.stroke();

        // قبای کرم‌رنگ با کمربند چرمی و سگک طلایی
        ctx.fillStyle = '#f5ebe0';
        ctx.strokeStyle = '#a8a29e';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(ax - 16, ay - 78);
        ctx.lineTo(ax + 16, ay - 76);
        ctx.lineTo(ax + 22, ay - 22);
        ctx.lineTo(ax - 22, ay - 18);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#78350f';
        ctx.fillRect(ax - 18, ay - 48, 36, 9);
        ctx.fillStyle = '#d97706';
        ctx.beginPath();
        ctx.arc(ax, ay - 43.5, 4.5, 0, Math.PI * 2);
        ctx.fill();

        // موهای مشکی بلند در باد + سر + هدبند
        ctx.fillStyle = '#18181b';
        ctx.beginPath();
        ctx.moveTo(ax - 6, ay - 98);
        ctx.quadraticCurveTo(ax - 34, ay - 102 + capeWave * 0.3, ax - 42, ay - 86);
        ctx.quadraticCurveTo(ax - 22, ay - 84, ax - 4, ay - 86);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#d6a37a';
        ctx.beginPath();
        ctx.arc(ax + 1, ay - 92, 11, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#18181b';
        ctx.beginPath();
        ctx.arc(ax - 1, ay - 95, 11, Math.PI * 0.9, Math.PI * 2.1);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(ax + 4, ay - 85, 6.5, 0, Math.PI);
        ctx.fill();
        ctx.strokeStyle = '#d97706';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(ax - 10, ay - 97);
        ctx.lineTo(ax + 11, ay - 96);
        ctx.stroke();

        // دست‌ها و مچ‌بند چرمی (زاویه رو به بالا به سمت آسمان)
        ctx.strokeStyle = '#d6a37a';
        ctx.lineWidth = 6.5;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(ax + 8, ay - 74);
        ctx.lineTo(ax + 44, ay - 94);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(ax - 8, ay - 74);
        ctx.lineTo(ax - 24, ay - 64);
        ctx.lineTo(ax - 2, ay - 72);
        ctx.stroke();
        ctx.strokeStyle = '#78350f';
        ctx.lineWidth = 7.5;
        ctx.beginPath();
        ctx.moveTo(ax + 30, ay - 86);
        ctx.lineTo(ax + 40, ay - 92);
        ctx.stroke();

        // کمان کشیده رو به آسمان و موشن تیراندازی
        const shootCycle = (this.time * 0.65) % 1;
        const drawPhase = shootCycle < 0.35 ? shootCycle / 0.35 : 0;
        const pullBack = drawPhase * 10;

        ctx.save();
        ctx.translate(ax + 12, ay - 78);
        ctx.rotate(-0.58);

        // چوب کمان
        ctx.strokeStyle = 'rgba(120, 53, 15, 0.94)';
        ctx.lineWidth = 4.2;
        ctx.beginPath();
        ctx.arc(0, 0, 56, -1.05, 1.05);
        ctx.stroke();

        // زه کمان
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.88)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(56 * Math.cos(-1.05), 56 * Math.sin(-1.05));
        ctx.lineTo(-14 - pullBack, 0);
        ctx.lineTo(56 * Math.cos(1.05), 56 * Math.sin(1.05));
        ctx.stroke();

        // تیر در حال کشیده شدن یا پرتاب شدن به سمت آسمان
        let arrowOffset = -14 - pullBack;
        let arrowAlpha = 1;
        if (shootCycle >= 0.35) {
          const flyT = (shootCycle - 0.35) / 0.65;
          arrowOffset = -14 + flyT * 420;
          arrowAlpha = flyT > 0.78 ? Math.max(0, 1 - (flyT - 0.78) / 0.22) : 1;

          // رد نورانی پرتاب تیر در آسمان
          ctx.save();
          const trailGrad = ctx.createLinearGradient(arrowOffset - 90, 0, arrowOffset, 0);
          trailGrad.addColorStop(0, 'rgba(254, 240, 138, 0)');
          trailGrad.addColorStop(1, `rgba(254, 240, 138, ${0.75 * arrowAlpha})`);
          ctx.strokeStyle = trailGrad;
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(Math.max(-14, arrowOffset - 90), 0);
          ctx.lineTo(arrowOffset, 0);
          ctx.stroke();
          ctx.restore();
        }

        ctx.globalAlpha = arrowAlpha;
        ctx.strokeStyle = '#1e293b';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(arrowOffset, 0);
        ctx.lineTo(arrowOffset + 86, 0);
        ctx.stroke();
        // نوک تیر
        ctx.fillStyle = '#facc15';
        ctx.beginPath();
        ctx.moveTo(arrowOffset + 94, 0);
        ctx.lineTo(arrowOffset + 80, -4.5);
        ctx.lineTo(arrowOffset + 80, 4.5);
        ctx.closePath();
        ctx.fill();
        ctx.restore();

        ctx.restore();
      }
      drawBackgroundXmasTree(ctx, isNewYear = false) {
        const w = this.width, h = this.height, cx = w * 0.5, baseY = h - 22, treeH = h * 0.72, topY = baseY - treeH;
        ctx.save();
        ctx.globalAlpha = isNewYear ? 0.55 : 0.42;

        // تنه درخت
        ctx.fillStyle = '#5c3a21';
        ctx.fillRect(cx - 12, baseY - 26, 24, 28);

        // لایه‌های منحنی و طبیعی کاج
        const layers = 6;
        for (let i = 0; i < layers; i++) {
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

        // چراغ‌های گرم طلایی (Fairy Lights) روی درخت
        for (let i = 0; i < 24; i++) {
          const row = (i * 0.13) % 1;
          const y = topY + 34 + row * (treeH - 68);
          const spread = 18 + row * (w * 0.24);
          const x = cx + Math.sin(i * 2.3) * spread;
          const pulse = 0.55 + 0.45 * Math.sin(this.time * 3.2 + i);
          ctx.fillStyle = `rgba(254, 240, 138, ${pulse})`;
          ctx.beginPath();
          ctx.arc(x, y, 2.2, 0, Math.PI * 2);
          ctx.fill();
        }

        // توپ‌های تزیینی طلایی و قرمز متالیک
        const ornaments = [
          { dx: -24, ry: 0.28, c: '#eab308' }, { dx: 26, ry: 0.34, c: '#dc2626' },
          { dx: -44, ry: 0.50, c: '#dc2626' }, { dx: 48, ry: 0.56, c: '#eab308' },
          { dx: -18, ry: 0.66, c: '#eab308' }, { dx: 24, ry: 0.72, c: '#dc2626' },
          { dx: -66, ry: 0.80, c: '#eab308' }, { dx: 64, ry: 0.84, c: '#dc2626' }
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

        // ستاره طلایی در نوک درخت
        const starGlow = 0.75 + 0.25 * Math.sin(this.time * 2.5);
        ctx.save();
        ctx.translate(cx, topY + 12);
        ctx.fillStyle = `rgba(253, 224, 71, ${starGlow})`;
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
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
        for (let i = 0; i < 6; i++) {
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
            ctx.stroke();
          }
        }
        ctx.restore();
      }

      drawDey1819Background(ctx) {
        const w = this.width, h = this.height, cx = w * 0.5;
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
        [[0, h - 28, 42, 28], [46, h - 18, 28, 18], [w - 54, h - 34, 54, 34], [w - 92, h - 22, 34, 22]].forEach(([bx, by, bw, bh]) => {
          ctx.fillRect(bx, by, bw, bh);
        });
        ctx.restore();
      }

      drawNewYearSkyGlow(ctx) {
        const w = this.width, h = this.height;
        ctx.save();
        const glow = ctx.createRadialGradient(w * 0.5, h * 0.28, 12, w * 0.5, h * 0.28, w * 0.65);
        glow.addColorStop(0, 'rgba(99, 102, 241, 0.28)');
        glow.addColorStop(0.5, 'rgba(234, 179, 8, 0.12)');
        glow.addColorStop(1, 'rgba(11, 16, 38, 0)');
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, w, h);
        ctx.restore();
      }

      updateAndDrawFireworks(ctx) {
        if (Math.random() < 0.035 && this.fireworks.length < 3) this.spawnFirework();
        for (let i = this.fireworks.length - 1; i >= 0; i--) {
          const fw = this.fireworks[i];
          fw.y += fw.vy;
          ctx.fillStyle = fw.color;
          ctx.beginPath();
          ctx.arc(fw.x, fw.y, 2.5, 0, Math.PI * 2);
          ctx.fill();
          if (fw.y <= fw.targetY) {
            for (let s = 0; s < 22; s++) {
              const a = (s * Math.PI * 2) / 22;
              const spd = 1.2 + Math.random() * 2.2;
              this.fireworkSparks.push({ x: fw.x, y: fw.y, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd, alpha: 1, color: fw.color });
            }
            this.fireworks.splice(i, 1);
          }
        }
        for (let i = this.fireworkSparks.length - 1; i >= 0; i--) {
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
    }

    /* =========================================================================
       4.5. CalDropdown: منوی بازشوی اختصاصی با قابلیت جستجو برای سال و ماه
       ========================================================================= */
