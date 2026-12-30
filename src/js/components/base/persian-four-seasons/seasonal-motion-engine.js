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
    } else if (this.effect === 'summerVacation') {
      const items = ['flamingo', 'palm', 'coconut', 'crab', 'watermelon', 'popsicle', 'sunglasses', 'sailboat', 'starfish', 'beachball', 'umbrella', 'shell'];
      for (let i = 0; i < 12; i += 1) {
        this.particles.push({
          kind: items[i % items.length],
          x: Math.random() * w, y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.35, vy: 0.25 + Math.random() * 0.35,
          size: 14 + Math.random() * 6, angle: (Math.random() - 0.5) * 0.3,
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
    } else if (this.effect === 'goldenSparkle') {
      this.drawTirArashScene(ctx);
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
    }

    if (this.effect === 'blossom') {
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
      } else if (this.effect === 'summerVacation') {
        p.x += p.vx; p.y += p.vy;
        if (p.y > h + 25) { p.y = -25; p.x = Math.random() * w; }
        this.drawSummerItem(ctx, p);
      } else if (this.effect === 'dandelions') {
        p.x += p.vx; p.y += p.vy + Math.sin(this.time * 2 + p.phase) * 0.2;
        if (p.x > w + 25 || p.y < -25) { p.x = 30 + Math.random() * 80; p.y = h - 40 - Math.random() * 110; }
        this.drawDandelionParticle(ctx, p);
      } else if (this.effect === 'autumnLeaves' || this.effect === 'crimsonLeaves') {
        p.x += p.vx + Math.sin(this.time + p.angle) * 0.4;
        p.y += p.vy; p.angle += p.va;
        if (p.y > h + 20 || p.x > w + 30) { p.y = -20; p.x = Math.random() * w * (this.effect === 'crimsonLeaves' ? 0.7 : 1); }
        this.drawAutumnLeaf(ctx, p);
      } else if (this.effect === 'rain') {
        p.x += p.vx; p.y += p.vy;
        if (p.y > h + 20) { p.y = -20; p.x = Math.random() * w; }
        ctx.strokeStyle = 'rgba(51, 65, 85, 0.35)';
        ctx.lineWidth = 1.3;
        ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - 2.5, p.y + p.size); ctx.stroke();
      } else if (this.effect === 'snowXmas' || this.effect === 'blizzard' || this.effect === 'sprout' || this.effect === 'newyear') {
        p.x += p.vx + Math.sin(this.time + p.style) * 0.25;
        p.y += p.vy; p.angle += p.va || 0.015;
        if (p.y > h + 15) { p.y = -15; p.x = Math.random() * w; }
        if (p.x > w + 15) p.x = -15;
        this.drawSnowflake(ctx, p);
      } else if (this.effect === 'yalda') {
        p.x += p.vx; p.y += p.vy; p.angle += p.va;
        if (p.y > h + 20) { p.y = -20; p.x = Math.random() * w; }
        this.drawYaldaItem(ctx, p);
      } else if (this.effect === 'halloween') {
        p.x += p.vx; p.y += p.vy + Math.sin(this.time * 2 + p.phase) * 0.3;
        if (p.x < -20) p.x = w + 20; if (p.x > w + 20) p.x = -20;
        this.drawHalloweenItem(ctx, p);
      } else if (this.effect === 'arbor') {
        p.x += p.vx; p.y += p.vy;
        if (p.y > h + 20) { p.y = -20; p.x = Math.random() * w; }
        this.drawArborItem(ctx, p);
      } else if (this.effect === 'sepandarmazgan') {
        p.x += p.vx + Math.sin(this.time * 1.5 + p.phase) * 0.25;
        p.y += p.vy;
        if (p.y < -20) { p.y = h + 20; p.x = Math.random() * w; }
        this.drawHeart(ctx, p.x, p.y, p.size, p.color);
      } else if (this.effect === 'chaharshanbesuri') {
        p.x += p.vx + Math.sin(this.time * 4 + p.y * 0.05) * 0.4;
        p.y += p.vy;
        if (p.y < h * 0.2 || p.life <= 0) {
          p.x = w * 0.32 + Math.random() * w * 0.36;
          p.y = h - 22; p.life = 0.6 + Math.random() * 0.4;
        }
        ctx.fillStyle = p.y > h * 0.7 ? 'rgba(251, 146, 60, 0.85)' : 'rgba(250, 204, 21, 0.75)';
        ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.fill();
      } else if (this.effect === 'mens') {
        p.x += p.vx; p.y += p.vy;
        if (p.y > h + 20) { p.y = -20; p.x = Math.random() * w; }
        this.drawMensItem(ctx, p);
      }
    }
  }

  drawFullHaftSinScene(ctx) {
    const w = this.width;
    const h = this.height;
    ctx.save();
    ctx.fillStyle = 'rgba(255,255,255,0.68)';
    ctx.strokeStyle = '#e86c54';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.ellipse(w / 2, h * 0.34, w * 0.33, h * 0.28, 0, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();

    ctx.fillStyle = '#e05a42';
    ctx.font = '800 22px Vazirmatn, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('نوروز پیروز', w / 2, h * 0.24);

    ctx.fillStyle = '#4d7c0f';
    for (let i = -24; i <= 24; i += 4) {
      ctx.beginPath(); ctx.moveTo(w / 2 + i, h - 42);
      ctx.quadraticCurveTo(w / 2 + i * 1.25, h - 82, w / 2 + i * 1.4, h - 96);
      ctx.strokeStyle = i % 8 === 0 ? '#65a30d' : '#4d7c0f';
      ctx.lineWidth = 2.6; ctx.stroke();
    }
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(w / 2 - 30, h - 56, 60, 8);
    ctx.beginPath(); ctx.arc(w / 2, h - 52, 6, 0, Math.PI * 2); ctx.fill();

    const drawCandle = (cx) => {
      ctx.fillStyle = '#b45309';
      ctx.fillRect(cx - 10, h - 18, 20, 6);
      ctx.fillRect(cx - 4, h - 34, 8, 16);
      ctx.fillStyle = '#991b1b';
      ctx.fillRect(cx - 9, h - 72, 18, 38);
      const fl = Math.sin(this.time * 12) * 2;
      ctx.fillStyle = '#facc15';
      ctx.beginPath(); ctx.ellipse(cx, h - 82 + fl * 0.4, 4, 9, 0, 0, Math.PI * 2); ctx.fill();
    };
    drawCandle(w * 0.17); drawCandle(w * 0.83);

    ctx.fillStyle = '#dc2626';
    ctx.beginPath(); ctx.arc(w * 0.28, h - 22, 12, 0, Math.PI * 2); ctx.fill();
    ['#60a5fa', '#f472b6', '#facc15'].forEach((c, idx) => {
      ctx.fillStyle = c;
      ctx.beginPath(); ctx.ellipse(w * 0.44 + idx * 24, h - 18, 9, 12, 0, 0, Math.PI * 2); ctx.fill();
    });
    ctx.restore();
  }

  drawFarvardinBicycle(ctx) {
    this.bikeX -= 0.7;
    if (this.bikeX < -150) this.bikeX = this.width + 130;
    const bx = this.bikeX;
    const by = this.height - 26;
    const wheelSpin = -this.bikeX * 0.08;
    ctx.save(); ctx.translate(bx, by);
    const drawWheel = (cx) => {
      ctx.save(); ctx.translate(cx, 0); ctx.rotate(wheelSpin);
      ctx.strokeStyle = '#fef3c7'; ctx.lineWidth = 4.5;
      ctx.beginPath(); ctx.arc(0, 0, 18, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = '#d4a373'; ctx.lineWidth = 1.2;
      for (let a = 0; a < Math.PI; a += Math.PI / 4) {
        ctx.beginPath(); ctx.moveTo(-17 * Math.cos(a), -17 * Math.sin(a));
        ctx.lineTo(17 * Math.cos(a), 17 * Math.sin(a)); ctx.stroke();
      }
      ctx.restore();
    };
    drawWheel(-26); drawWheel(26);
    ctx.strokeStyle = '#ec4899'; ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-26, 0); ctx.lineTo(-10, -24); ctx.lineTo(14, -22); ctx.lineTo(26, 0);
    ctx.moveTo(14, -22); ctx.lineTo(10, -30);
    ctx.moveTo(-10, -24); ctx.lineTo(-16, -34);
    ctx.stroke();
    ctx.fillStyle = '#c28e5c';
    ctx.fillRect(-38, -42, 20, 14);
    ['#f43f5e', '#fb923c', '#facc15', '#fff'].forEach((c, i) => {
      ctx.fillStyle = c;
      ctx.beginPath(); ctx.arc(-34 + i * 5, -44 - (i % 2) * 3, 4.5, 0, Math.PI * 2); ctx.fill();
    });
    ctx.restore();
  }

  drawSpringBlossom(ctx, p) {
    ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.angle);
    for (let i = 0; i < 5; i += 1) {
      ctx.save(); ctx.rotate((i * Math.PI * 2) / 5);
      ctx.fillStyle = 'rgba(255,255,255,0.88)';
      ctx.strokeStyle = p.color; ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.ellipse(0, -p.size * 0.65, p.size * 0.42, p.size * 0.58, 0, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
      ctx.restore();
    }
    ctx.fillStyle = p.color;
    ctx.beginPath(); ctx.arc(0, 0, p.size * 0.22, 0, Math.PI * 2); ctx.fill();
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

  drawTirArashScene(ctx) {
    const w = this.width;
    const h = this.height;
    ctx.save();
    ctx.fillStyle = 'rgba(255,255,255,0.45)';
    ctx.beginPath(); ctx.moveTo(w * 0.55, h); ctx.lineTo(w * 0.78, h * 0.58); ctx.lineTo(w, h); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(120, 53, 15, 0.22)';
    ctx.font = '800 28px Vazirmatn, sans-serif';
    ctx.fillText('آرش کمانگیر', 18, 52);
    ctx.strokeStyle = 'rgba(120, 53, 15, 0.45)'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(w * 0.22, h * 0.65, 65, -0.9, 0.9); ctx.stroke();
    ctx.restore();
  }

  drawSummerBackground(ctx) {
    ctx.save();
    ctx.fillStyle = 'rgba(250, 204, 21, 0.25)';
    ctx.beginPath(); ctx.arc(this.width - 36, 36, 28, 0, Math.PI * 2); ctx.fill();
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

  drawSnowflake(ctx, p) {
    ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.angle);
    ctx.strokeStyle = this.effect === 'newyear' ? 'rgba(255,255,255,0.75)' : 'rgba(255,255,255,0.9)';
    ctx.lineWidth = 1.2;
    for (let i = 0; i < 6; i += 1) {
      ctx.rotate(Math.PI / 3);
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -p.size); ctx.stroke();
    }
    ctx.restore();
  }

  drawBackgroundXmasTree(ctx, isNewYear) {
    const cx = 56;
    const by = this.height - 14;
    ctx.save();
    ctx.fillStyle = isNewYear ? 'rgba(22, 101, 52, 0.55)' : 'rgba(21, 128, 61, 0.28)';
    for (let i = 0; i < 3; i += 1) {
      ctx.beginPath();
      ctx.moveTo(cx, by - 95 + i * 24);
      ctx.lineTo(cx - 26 - i * 8, by - 55 + i * 24);
      ctx.lineTo(cx + 26 + i * 8, by - 55 + i * 24);
      ctx.closePath(); ctx.fill();
    }
    ctx.restore();
  }

  drawNewYearSkyGlow(ctx) {
    const g = ctx.createRadialGradient(this.width / 2, 0, 10, this.width / 2, 0, this.width * 0.8);
    g.addColorStop(0, 'rgba(99, 102, 241, 0.35)');
    g.addColorStop(1, 'rgba(15, 23, 42, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, this.width, this.height);
  }

  spawnFirework() {
    const colors = ['#facc15', '#f43f5e', '#38bdf8', '#a855f7', '#4ade80'];
    this.fireworks.push({
      x: 60 + Math.random() * (this.width - 120),
      y: this.height,
      targetY: 50 + Math.random() * 140,
      vy: -4.2 - Math.random() * 1.5,
      color: colors[Math.floor(Math.random() * colors.length)],
    });
  }

  updateAndDrawFireworks(ctx) {
    if (Math.random() < 0.03 && this.fireworks.length < 3) this.spawnFirework();
    for (let i = this.fireworks.length - 1; i >= 0; i -= 1) {
      const fw = this.fireworks[i];
      fw.y += fw.vy;
      ctx.fillStyle = fw.color;
      ctx.beginPath(); ctx.arc(fw.x, fw.y, 2.5, 0, Math.PI * 2); ctx.fill();
      if (fw.y <= fw.targetY) {
        for (let k = 0; k < 22; k += 1) {
          const a = (k * Math.PI * 2) / 22;
          const spd = 1.2 + Math.random() * 2;
          this.fireworkSparks.push({ x: fw.x, y: fw.y, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd, life: 1, color: fw.color });
        }
        this.fireworks.splice(i, 1);
      }
    }
    for (let i = this.fireworkSparks.length - 1; i >= 0; i -= 1) {
      const s = this.fireworkSparks[i];
      s.x += s.vx; s.y += s.vy; s.vy += 0.04; s.life -= 0.022;
      if (s.life <= 0) { this.fireworkSparks.splice(i, 1); continue; }
      ctx.globalAlpha = s.life;
      ctx.fillStyle = s.color;
      ctx.beginPath(); ctx.arc(s.x, s.y, 2, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  drawDey1819Background(ctx) {
    const g = ctx.createRadialGradient(this.width / 2, this.height * 0.7, 10, this.width / 2, this.height * 0.7, this.width * 0.7);
    g.addColorStop(0, 'rgba(251, 191, 36, 0.22)');
    g.addColorStop(1, 'rgba(15, 23, 42, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, this.width, this.height);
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
