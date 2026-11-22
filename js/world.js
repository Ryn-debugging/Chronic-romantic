/**
 * ============================================================================
 * WORLD ENGINE: LANGIT HARAPAN, PEGUNUNGAN BIRU STATIS & PADANG BUNGA INTERAKTIF
 * ============================================================================
 * Mengelola seluruh visualisasi HTML5 Canvas 2D:
 * 1. Atmosfer & Langit Harapan: Gradien langit biru cerah kontras tinggi,
 *    pencahayaan hangat matahari sinematik (God Rays), dan awan kumulus megah.
 * 2. Latar Pegunungan Jauh: Pegunungan biru statis (0 parallax) di cakrawala
 *    sebagai metafora rintangan dingin dan jarak emosional.
 * 3. Hamparan Padang Bunga Interaktif: Ratusan bunga putih kecil dengan fisika
 *    pegas (spring-damper) yang bereaksi secara real-time terhadap koordinat
 *    dan kecepatan lari karakter, lengkap dengan partikel kelopak berterbangan.
 * 4. Karakter & Adegan Berlari Bersama: Animasi prosedural protagonis (Raka)
 *    dan karakter tsundere (Alya Kirana) di tengah padang rumput.
 */

class MeadowWorld {
  constructor(canvas, onCharacterMoveCallback) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.onCharacterMove = onCharacterMoveCallback || (() => {});

    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);

    this.time = 0;
    this.windStrength = 1.0;

    // Emotional & Narrative Environment Parameters
    this.kepekaanNormalized = 0.35; // 0.0 -> 1.0
    this.isRunningTogether = false; // Unlocked at narrative resolution
    this.moodState = 'TSUN_DINGIN';

    // Interactive Input State (Keyboard + Pointer)
    this.keys = { left: false, right: false, sprint: false };
    this.pointerTargetX = null;
    this.cursorPos = { x: -999, y: -999, vx: 0 };

    // Characters in Meadow Coordinates (normalized X in [0.08, 0.92] * width)
    this.protagonist = {
      x: 0.36,
      y: 0,
      vx: 0,
      facing: 1, // 1 = right, -1 = left
      runPhase: 0,
      isRunning: false
    };

    this.heroine = {
      x: 0.64,
      y: 0,
      vx: 0,
      facing: -1,
      runPhase: 0,
      isRunning: false,
      pose: 'crossed_away' // 'crossed_away' | 'side_glance' | 'shy_touch' | 'open_joy'
    };

    // Environment collections
    this.cumulusClouds = [];
    this.staticMountainLayers = [];
    this.flowers = [];
    this.grassBlades = [];
    this.petals = [];
    this.sunMotes = [];

    this.setupResize();
    this.setupInputs();
    this.initSceneObjects();
  }

  setupResize() {
    const resize = () => {
      this.width = window.innerWidth;
      this.height = window.innerHeight;
      this.canvas.width = Math.floor(this.width * this.dpr);
      this.canvas.height = Math.floor(this.height * this.dpr);
      this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
      this.initSceneObjects();
    };
    window.addEventListener('resize', resize);
    resize();
  }

  setupInputs() {
    window.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        this.keys.left = true;
        this.pointerTargetX = null;
      }
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        this.keys.right = true;
        this.pointerTargetX = null;
      }
      if (e.key === 'Shift') {
        this.keys.sprint = true;
      }
    });

    window.addEventListener('keyup', (e) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        this.keys.left = false;
      }
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        this.keys.right = false;
      }
      if (e.key === 'Shift') {
        this.keys.sprint = false;
      }
    });

    // Click or touch-drag on canvas meadow to run toward that coordinate
    this.isPointerDown = false;

    this.canvas.addEventListener('pointerdown', (e) => {
      this.isPointerDown = true;
      const rect = this.canvas.getBoundingClientRect();
      const clickX = (e.clientX - rect.left) / this.width;
      const clickY = (e.clientY - rect.top) / this.height;
      this.cursorPos.x = e.clientX - rect.left;
      this.cursorPos.y = e.clientY - rect.top;
      if (clickY > 0.25) {
        this.pointerTargetX = Math.max(0.08, Math.min(0.92, clickX));
      }
    });

    this.canvas.addEventListener('pointermove', (e) => {
      const rect = this.canvas.getBoundingClientRect();
      const nx = e.clientX - rect.left;
      const ny = e.clientY - rect.top;
      this.cursorPos.vx = nx - this.cursorPos.x;
      this.cursorPos.x = nx;
      this.cursorPos.y = ny;
      if (this.isPointerDown && ny / this.height > 0.25) {
        this.pointerTargetX = Math.max(0.08, Math.min(0.92, nx / this.width));
      }
    });

    const releasePointer = () => {
      this.isPointerDown = false;
    };
    window.addEventListener('pointerup', releasePointer);
    window.addEventListener('pointercancel', releasePointer);
  }

  initSceneObjects() {
    const w = this.width;
    const h = this.height;
    const horizonY = h * 0.56;

    // 1. Awan Kumulus Megah (Multi-puff volumetric cloud clusters)
    this.cumulusClouds = [
      this.createCumulusCluster(w * 0.18, h * 0.24, 1.25, 11),
      this.createCumulusCluster(w * 0.52, h * 0.19, 1.55, 23),
      this.createCumulusCluster(w * 0.84, h * 0.27, 1.15, 37),
      this.createCumulusCluster(w * 1.18, h * 0.22, 1.35, 51)
    ];

    // 2. Pegunungan Biru Statis di Kejauhan (3 lapis kedalaman, 100% statis)
    this.staticMountainLayers = [
      // Lapisan 1: Puncak Biru Beku Terjauh (Metafora Rintangan Dingin)
      {
        baseY: horizonY,
        colorTop: '#1f4068',
        colorBottom: '#436f9e',
        snowColor: 'rgba(235, 246, 255, 0.72)',
        hasSnow: true,
        points: [
          [0.0, 0.14], [0.07, 0.22], [0.15, 0.31], [0.23, 0.19],
          [0.32, 0.34], [0.41, 0.24], [0.49, 0.29], [0.58, 0.16],
          [0.67, 0.36], [0.76, 0.25], [0.85, 0.32], [0.93, 0.20], [1.0, 0.15]
        ]
      },
      // Lapisan 2: Pegunungan Biru Tengah (Jarak Emosional)
      {
        baseY: horizonY + 8,
        colorTop: '#2e5785',
        colorBottom: '#6592bd',
        hasSnow: false,
        points: [
          [0.0, 0.09], [0.10, 0.18], [0.20, 0.12], [0.29, 0.22],
          [0.39, 0.14], [0.51, 0.24], [0.62, 0.13], [0.73, 0.21],
          [0.83, 0.14], [0.92, 0.18], [1.0, 0.10]
        ]
      },
      // Lapisan 3: Kaki Bukit Biru Berkabut
      {
        baseY: horizonY + 16,
        colorTop: '#4c7aa6',
        colorBottom: '#8eb6d9',
        hasSnow: false,
        points: [
          [0.0, 0.06], [0.14, 0.11], [0.28, 0.07], [0.44, 0.13],
          [0.60, 0.08], [0.77, 0.12], [0.90, 0.07], [1.0, 0.05]
        ]
      }
    ];

    // 3. Hamparan Rumput & Bunga Putih Kecil Interaktif
    this.flowers = [];
    this.grassBlades = [];

    const flowerCount = Math.min(360, Math.max(200, Math.floor(w * 0.26)));
    for (let i = 0; i < flowerCount; i++) {
      // Distribusi kedalaman (depth: 0 di dekat kaki bukit, 1 di latar depan)
      const depth = Math.pow(Math.random(), 1.15);
      const fx = Math.random() * w;
      const hillY = this.getMeadowGroundY(fx, depth);
      const scale = 0.45 + depth * 0.95;

      this.flowers.push({
        x: fx,
        y: hillY,
        depth,
        scale,
        stemHeight: (18 + Math.random() * 20) * scale,
        angle: 0,
        angularVel: 0,
        naturalPhase: Math.random() * Math.PI * 2,
        petalCount: 5 + (i % 2),
        blossomSize: (4.2 + Math.random() * 2.6) * scale,
        lastPetalBurst: 0
      });
    }

    // Urutkan berdasarkan depth agar rendering berlapis rapi dari belakang ke depan
    this.flowers.sort((a, b) => a.depth - b.depth);

    const grassCount = Math.min(480, Math.max(240, Math.floor(w * 0.34)));
    for (let i = 0; i < grassCount; i++) {
      const depth = Math.random();
      const gx = Math.random() * w;
      const gy = this.getMeadowGroundY(gx, depth);
      const scale = 0.4 + depth * 0.9;
      this.grassBlades.push({
        x: gx,
        y: gy,
        depth,
        height: (14 + Math.random() * 22) * scale,
        angle: 0,
        angularVel: 0,
        phase: Math.random() * Math.PI * 2,
        hueOffset: (Math.random() - 0.5) * 14
      });
    }

    // 4. Partikel Cahaya Harapan & Kelopak Bunga
    this.sunMotes = [];
    for (let i = 0; i < 45; i++) {
      this.sunMotes.push({
        x: Math.random() * w,
        y: Math.random() * h * 0.85,
        r: 1.2 + Math.random() * 3.2,
        vx: 0.15 + Math.random() * 0.35,
        vy: -0.08 - Math.random() * 0.2,
        alpha: 0.2 + Math.random() * 0.55,
        phase: Math.random() * Math.PI * 2
      });
    }
  }

  /**
   * Membuat struktur awan kumulus berlapis yang megah
   */
  createCumulusCluster(cx, cy, scale, seed) {
    const puffs = [];
    // Dasar awan lebar + menara kumulus menjulang ke atas
    const layout = [
      { dx: -95, dy: 28, r: 48, tier: 'base' },
      { dx: -45, dy: 32, r: 56, tier: 'base' },
      { dx: 15, dy: 30, r: 60, tier: 'base' },
      { dx: 75, dy: 28, r: 50, tier: 'base' },
      { dx: 120, dy: 34, r: 40, tier: 'base' },
      { dx: -65, dy: -2, r: 54, tier: 'mid' },
      { dx: -10, dy: -16, r: 68, tier: 'mid' },
      { dx: 52, dy: -8, r: 58, tier: 'mid' },
      { dx: -25, dy: -56, r: 56, tier: 'crown' },
      { dx: 26, dy: -48, r: 50, tier: 'crown' },
      { dx: 2, dy: -84, r: 42, tier: 'crest' }
    ];

    layout.forEach((p, idx) => {
      const jitter = Math.sin(seed + idx * 3.7) * 8;
      puffs.push({
        dx: (p.dx + jitter) * scale,
        dy: (p.dy + jitter * 0.5) * scale,
        r: p.r * scale,
        tier: p.tier
      });
    });

    return {
      x: cx,
      y: cy,
      scale,
      speed: 0.12 + (seed % 5) * 0.025,
      puffs
    };
  }

  /**
   * Menghitung koordinat Y permukaan padang rumput berdasarkan X dan kedalaman
   */
  getMeadowGroundY(x, depth) {
    const horizonY = this.height * 0.56;
    const hillWave =
      Math.sin((x / Math.max(1, this.width)) * Math.PI * 2.2 + 0.4) * 16 +
      Math.cos((x / Math.max(1, this.width)) * Math.PI * 1.1) * 12;
    return horizonY + hillWave * (1 - depth * 0.4) + depth * (this.height * 0.43);
  }

  /**
   * Sinkronisasi state emosional dari Narrative Engine ke dunia visual
   */
  syncNarrativeState({ kepekaan, moodState, isRunningTogether }) {
    this.kepekaanNormalized = Math.max(0, Math.min(1, kepekaan / 100));
    this.moodState = moodState || this.moodState;

    if (isRunningTogether && !this.isRunningTogether) {
      this.isRunningTogether = true;
      this.spawnCelebrationPetals(65);
    } else if (!isRunningTogether) {
      this.isRunningTogether = false;
    }

    // Update pose Alya berdasarkan suasana hati tsundere
    if (this.isRunningTogether) {
      this.heroine.pose = 'open_joy';
    } else if (moodState === 'TSUN_DINGIN' || moodState === 'TSUN_TAJAM') {
      this.heroine.pose = 'crossed_away';
    } else if (moodState === 'FLUKTUATIF_RAGU') {
      this.heroine.pose = 'side_glance';
    } else {
      this.heroine.pose = 'shy_touch';
    }

    // Jarak fisik Alya mendekat seiring naiknya Kepekaan
    if (!this.isRunningTogether) {
      const targetGap = 0.30 - this.kepekaanNormalized * 0.17; // Dari 0.30 menyempit ke 0.13
      const targetHeroineX = Math.min(0.86, Math.max(0.45, this.protagonist.x + targetGap));
      this.heroine.x += (targetHeroineX - this.heroine.x) * 0.08;
    }
  }

  /**
   * Memicu ledakan kelopak bunga putih saat berlari atau transisi resolusi
   */
  spawnCelebrationPetals(count = 30, originX = null, originY = null) {
    for (let i = 0; i < count; i++) {
      this.petals.push({
        x: originX !== null ? originX + (Math.random() - 0.5) * 50 : Math.random() * this.width,
        y: originY !== null ? originY + (Math.random() - 0.5) * 20 : this.height * (0.55 + Math.random() * 0.4),
        vx: 1.4 + Math.random() * 3.2,
        vy: -1.2 - Math.random() * 2.6,
        size: 3.2 + Math.random() * 4.5,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.14,
        alpha: 0.85 + Math.random() * 0.15,
        life: 1.0
      });
    }
  }

  /**
   * Update fisika karakter, bunga putih interaktif, dan partikel
   */
  update(dt = 1 / 60) {
    this.time += dt;
    const w = this.width;

    // 1. Update Gerak Karakter (Berlari / Berjalan di Padang Bunga)
    const moveSpeed = this.keys.sprint || this.isRunningTogether ? 0.24 : 0.16;
    let inputDir = 0;

    if (this.keys.left) inputDir -= 1;
    if (this.keys.right) inputDir += 1;

    if (inputDir === 0 && this.pointerTargetX !== null) {
      const diff = this.pointerTargetX - this.protagonist.x;
      if (Math.abs(diff) > 0.012) {
        inputDir = Math.sign(diff);
      } else {
        this.pointerTargetX = null;
      }
    }

    if (this.isRunningTogether) {
      // Pada Adegan Resolusi Berlari Bersama:
      // Jika pemain tidak menekan tombol, kedua karakter berlari bersama dengan gembira melintasi padang rumput
      const autoDir = inputDir !== 0 ? inputDir : 1;
      const runVel = autoDir * moveSpeed * dt;
      this.protagonist.vx = runVel * w;
      this.protagonist.x += runVel;

      // Looping panggung secara mulus saat berlari melintasi cakrawala padang rumput
      if (this.protagonist.x > 0.90) {
        this.protagonist.x = 0.12;
        this.heroine.x = 0.19;
      } else if (this.protagonist.x < 0.08) {
        this.protagonist.x = 0.86;
        this.heroine.x = 0.92;
      }

      this.protagonist.facing = autoDir;
      this.protagonist.isRunning = true;
      this.protagonist.runPhase += dt * 11.5;

      // Alya berlari berdampingan dengan tulus sambil menggandeng/mengejar
      const targetAlyaX = this.protagonist.x + 0.065 * autoDir;
      const prevAlyaX = this.heroine.x;
      this.heroine.x += (targetAlyaX - this.heroine.x) * 0.22;
      this.heroine.vx = (this.heroine.x - prevAlyaX) * w;
      this.heroine.facing = autoDir;
      this.heroine.isRunning = true;
      this.heroine.runPhase += dt * 11.8;

      if (Math.random() < 0.45) {
        this.onCharacterMove(0.9);
      }
    } else {
      // Mode eksplorasi & dialog normal
      if (inputDir !== 0) {
        const deltaX = inputDir * moveSpeed * dt;
        this.protagonist.x = Math.max(0.08, Math.min(0.88, this.protagonist.x + deltaX));
        this.protagonist.vx = deltaX * w;
        this.protagonist.facing = inputDir;
        this.protagonist.isRunning = true;
        this.protagonist.runPhase += dt * 9.5;
        this.onCharacterMove(Math.abs(inputDir));
      } else {
        this.protagonist.vx *= 0.82;
        this.protagonist.isRunning = Math.abs(this.protagonist.vx) > 0.4;
      }

      // Alya menjaga jarak emosional atau melangkah halus menyesuaikan Kepekaan
      const desiredGap = 0.27 - this.kepekaanNormalized * 0.15;
      const targetAlyaX = Math.max(0.22, Math.min(0.90, this.protagonist.x + desiredGap));
      const diffAlya = targetAlyaX - this.heroine.x;
      if (Math.abs(diffAlya) > 0.003) {
        const step = diffAlya * 0.06;
        this.heroine.x += step;
        this.heroine.vx = step * w;
        this.heroine.isRunning = Math.abs(this.heroine.vx) > 0.7;
        if (this.heroine.isRunning) {
          this.heroine.runPhase += dt * 8.5;
        }
      } else {
        this.heroine.vx *= 0.8;
        this.heroine.isRunning = false;
      }
      this.heroine.facing = this.protagonist.x < this.heroine.x ? -1 : 1;
    }

    // Update koordinat Y karakter di permukaan padang bunga (depth ~ 0.52)
    const charDepth = 0.52;
    this.protagonist.y = this.getMeadowGroundY(this.protagonist.x * w, charDepth);
    this.heroine.y = this.getMeadowGroundY(this.heroine.x * w, charDepth);

    // 2. Update Awan Kumulus Megah
    this.cumulusClouds.forEach((cloud) => {
      cloud.x += cloud.speed;
      if (cloud.x - 240 * cloud.scale > w) {
        cloud.x = -220 * cloud.scale;
      }
    });

    // 3. Update Fisika Bunga Putih Interaktif terhadap Koordinat Karakter
    const pWorldX = this.protagonist.x * w;
    const pWorldY = this.protagonist.y;
    const hWorldX = this.heroine.x * w;
    const hWorldY = this.heroine.y;

    const interactionRadius = 88; // Radius reaksi bunga terhadap karakter (px)

    for (let i = 0; i < this.flowers.length; i++) {
      const f = this.flowers[i];

      // Ayunan alami angin
      const windAngle =
        Math.sin(this.time * 1.9 + f.x * 0.012 + f.naturalPhase) * 0.14 * this.windStrength +
        0.08 * this.windStrength;

      // Reaksi terhadap koordinat Protagonis (Raka)
      const dxP = f.x - pWorldX;
      const dyP = (f.y - pWorldY) * 1.35;
      const distP = Math.hypot(dxP, dyP);

      if (distP < interactionRadius) {
        const proximity = 1 - distP / interactionRadius;
        const pushDir = dxP >= 0 ? 1 : -1;
        const speedBoost = 1 + Math.min(2.5, Math.abs(this.protagonist.vx) * 0.35);
        f.angularVel += pushDir * proximity * 0.085 * speedBoost;

        // Lepaskan kelopak bunga putih ke udara saat karakter berlari melewati bunga
        if (this.protagonist.isRunning && proximity > 0.55 && this.time - f.lastPetalBurst > 0.75) {
          f.lastPetalBurst = this.time;
          if (this.petals.length < 140 && Math.random() < 0.35) {
            this.spawnCelebrationPetals(1, f.x, f.y - f.stemHeight);
          }
        }
      }

      // Reaksi terhadap koordinat Karakter Tsundere (Alya)
      const dxH = f.x - hWorldX;
      const dyH = (f.y - hWorldY) * 1.35;
      const distH = Math.hypot(dxH, dyH);

      if (distH < interactionRadius) {
        const proximity = 1 - distH / interactionRadius;
        const pushDir = dxH >= 0 ? 1 : -1;
        const speedBoost = 1 + Math.min(2.5, Math.abs(this.heroine.vx) * 0.35);
        f.angularVel += pushDir * proximity * 0.085 * speedBoost;

        if (this.heroine.isRunning && proximity > 0.55 && this.time - f.lastPetalBurst > 0.75) {
          f.lastPetalBurst = this.time;
          if (this.petals.length < 140 && Math.random() < 0.4) {
            this.spawnCelebrationPetals(1, f.x, f.y - f.stemHeight);
          }
        }
      }

      // Reaksi terhadap sapuan kursor pemain di atas padang rumput
      const dxC = f.x - this.cursorPos.x;
      const dyC = f.y - this.cursorPos.y;
      const distC = Math.hypot(dxC, dyC);
      if (distC < 65) {
        const proxC = 1 - distC / 65;
        const dirC = Math.sign(this.cursorPos.vx || dxC || 1);
        f.angularVel += dirC * proxC * 0.04;
      }

      // Pegas pemulihan (Hooke's Law + Damping)
      const springForce = (windAngle - f.angle) * 0.12;
      f.angularVel = (f.angularVel + springForce) * 0.84;
      f.angle = Math.max(-1.18, Math.min(1.18, f.angle + f.angularVel));
    }

    // 4. Update Bilah Rumput
    for (let i = 0; i < this.grassBlades.length; i++) {
      const g = this.grassBlades[i];
      const wind = Math.sin(this.time * 2.2 + g.x * 0.015 + g.phase) * 0.18 + 0.09;
      const dxP = g.x - pWorldX;
      const dyP = (g.y - pWorldY) * 1.4;
      const distP = Math.hypot(dxP, dyP);
      if (distP < 75) {
        g.angularVel += (dxP >= 0 ? 1 : -1) * (1 - distP / 75) * 0.07;
      }
      const dxH = g.x - hWorldX;
      const dyH = (g.y - hWorldY) * 1.4;
      const distH = Math.hypot(dxH, dyH);
      if (distH < 75) {
        g.angularVel += (dxH >= 0 ? 1 : -1) * (1 - distH / 75) * 0.07;
      }
      g.angularVel = (g.angularVel + (wind - g.angle) * 0.14) * 0.82;
      g.angle = Math.max(-1.1, Math.min(1.1, g.angle + g.angularVel));
    }

    // 5. Update Kelopak Bunga yang Melayang di Udara
    for (let i = this.petals.length - 1; i >= 0; i--) {
      const pt = this.petals[i];
      pt.x += pt.vx + Math.sin(this.time * 3 + pt.rot) * 0.6;
      pt.y += pt.vy;
      pt.vy += 0.012; // Gravitasi ringan
      pt.rot += pt.vRot;
      pt.life -= 0.0055;
      if (pt.life <= 0 || pt.x > w + 40 || pt.y > this.height + 30) {
        this.petals.splice(i, 1);
      }
    }

    // 6. Update Partikel Cahaya Matahari (Bokeh Motes)
    this.sunMotes.forEach((m) => {
      m.x += m.vx;
      m.y += m.vy;
      if (m.x > w + 10) m.x = -10;
      if (m.y < -10) m.y = this.height * 0.75;
    });
  }

  /**
   * Render utama seluruh layer dunia visual novel
   */
  render() {
    const ctx = this.ctx;
    const w = this.width;
    const h = this.height;

    ctx.clearRect(0, 0, w, h);

    // LAYER 1: Langit Harapan & Matahari Kontras Tinggi
    this.renderSkyOfHope(ctx, w, h);

    // LAYER 2: Awan Kumulus Megah Berkilau
    this.renderCumulusClouds(ctx, w, h);

    // LAYER 3: Berkas Sinar Harapan (Crepuscular God Rays)
    this.renderGodRays(ctx, w, h);

    // LAYER 4: Latar Pegunungan Biru Statis di Kejauhan
    this.renderStaticBlueMountains(ctx, w, h);

    // LAYER 5: Hamparan Padang Rumput Berlapis
    this.renderMeadowHills(ctx, w, h);

    // LAYER 6: Bunga Putih Interaktif & Karakter (Diurutkan berdasarkan kedalaman)
    this.renderInteractiveFloraAndCharacters(ctx, w, h);

    // LAYER 7: Partikel Kelopak Bunga Putih & Cahaya Hangat Sinematik
    this.renderFloatingPetalsAndMotes(ctx, w, h);
  }

  /**
   * 1. ATMOSFER & LANGIT HARAPAN
   * Langit biru cerah dengan pencahayaan hangat dan kontras tinggi
   */
  renderSkyOfHope(ctx, w, h) {
    const horizonY = h * 0.58;
    const warmth = this.kepekaanNormalized * 0.35 + (this.isRunningTogether ? 0.25 : 0);

    const skyGrad = ctx.createLinearGradient(0, 0, 0, horizonY);
    skyGrad.addColorStop(0.0, '#104482'); // Zenith deep sapphire
    skyGrad.addColorStop(0.32, '#2874c2'); // Cerulean hope
    skyGrad.addColorStop(0.68, '#6bbef0'); // Luminous sky cyan
    skyGrad.addColorStop(0.88, warmth > 0.35 ? '#bce6fa' : '#a8ddf7');
    skyGrad.addColorStop(1.0, warmth > 0.35 ? '#ffe7b8' : '#f7e4c4'); // Warm golden horizon glow

    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, w, horizonY + 30);

    // Matahari Harapan (Warm Cinematic Sun Corona)
    const sunX = w * 0.82;
    const sunY = h * 0.16;

    const outerGlow = ctx.createRadialGradient(sunX, sunY, 10, sunX, sunY, w * 0.42);
    outerGlow.addColorStop(0.0, 'rgba(255, 252, 235, 0.92)');
    outerGlow.addColorStop(0.12, 'rgba(255, 236, 175, 0.58)');
    outerGlow.addColorStop(0.38, 'rgba(255, 200, 110, 0.20)');
    outerGlow.addColorStop(1.0, 'rgba(255, 190, 100, 0.0)');

    ctx.fillStyle = outerGlow;
    ctx.fillRect(0, 0, w, horizonY + 40);

    // Inti Matahari
    ctx.save();
    ctx.beginPath();
    ctx.arc(sunX, sunY, 34, 0, Math.PI * 2);
    ctx.fillStyle = '#fffef7';
    ctx.shadowColor = '#ffd56b';
    ctx.shadowBlur = 45;
    ctx.fill();
    ctx.restore();
  }

  /**
   * 2. AWAN KUMULUS MEGAH
   * Menggunakan multi-gradient volumetrik dengan highlight emas hangat & bayangan kontras
   */
  renderCumulusClouds(ctx) {
    this.cumulusClouds.forEach((cloud) => {
      ctx.save();
      ctx.translate(cloud.x, cloud.y);

      // Gambar setiap gumpalan kumulus dari bawah ke puncak mahkota
      cloud.puffs.forEach((puff) => {
        const px = puff.dx;
        const py = puff.dy;
        const r = puff.r;

        // Gradien radial dengan sumber cahaya dari kanan-atas (matahari)
        const grad = ctx.createRadialGradient(
          px + r * 0.28,
          py - r * 0.32,
          r * 0.08,
          px,
          py,
          r
        );

        if (puff.tier === 'crest' || puff.tier === 'crown') {
          // Puncak kumulus berkilau putih gading keemasan (kontras tinggi)
          grad.addColorStop(0.0, '#ffffff');
          grad.addColorStop(0.48, '#fffaf0');
          grad.addColorStop(0.78, '#e3eefc');
          grad.addColorStop(1.0, 'rgba(185, 208, 238, 0.0)');
        } else if (puff.tier === 'mid') {
          grad.addColorStop(0.0, '#fffdf7');
          grad.addColorStop(0.52, '#edf4fc');
          grad.addColorStop(0.84, '#b8cee8');
          grad.addColorStop(1.0, 'rgba(155, 182, 218, 0.0)');
        } else {
          // Dasar awan kumulus dengan bayangan biru-lembayung dalam
          grad.addColorStop(0.0, '#e3ecf8');
          grad.addColorStop(0.55, '#a8c2e0');
          grad.addColorStop(0.85, '#7e9ec4');
          grad.addColorStop(1.0, 'rgba(120, 152, 192, 0.0)');
        }

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(px, py, r, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.restore();
    });
  }

  /**
   * Berkas sinar matahari diagonal (Sinematik Kontras Tinggi)
   */
  renderGodRays(ctx, w, h) {
    const sunX = w * 0.82;
    const sunY = h * 0.16;
    const rayAngles = [-0.95, -0.78, -0.62, -0.45, -0.28];

    ctx.save();
    ctx.globalCompositeOperation = 'screen';

    rayAngles.forEach((offset, idx) => {
      const shimmer = Math.sin(this.time * 0.7 + idx * 1.4) * 0.03 + 0.08;
      const boost = this.isRunningTogether ? 1.45 : 1.0;

      const grad = ctx.createLinearGradient(sunX, sunY, sunX + offset * w * 0.9, h * 0.85);
      grad.addColorStop(0.0, `rgba(255, 244, 204, ${shimmer * boost})`);
      grad.addColorStop(0.65, `rgba(255, 224, 150, ${shimmer * 0.45 * boost})`);
      grad.addColorStop(1.0, 'rgba(255, 220, 140, 0.0)');

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(sunX, sunY);
      const targetX1 = sunX + (offset - 0.06) * w;
      const targetX2 = sunX + (offset + 0.06) * w;
      ctx.lineTo(targetX1, h * 0.9);
      ctx.lineTo(targetX2, h * 0.9);
      ctx.closePath();
      ctx.fill();
    });

    ctx.restore();
  }

  /**
   * 3. LATAR PEGUNUNGAN BIRU STATIS DI KEJAUHAN
   * Metafora rintangan dingin dan jarak emosional yang harus ditempuh
   */
  renderStaticBlueMountains(ctx, w, h) {
    const horizonY = h * 0.56;

    this.staticMountainLayers.forEach((layer) => {
      const grad = ctx.createLinearGradient(0, horizonY - h * 0.36, 0, layer.baseY);
      grad.addColorStop(0.0, layer.colorTop);
      grad.addColorStop(1.0, layer.colorBottom);

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(0, layer.baseY);

      layer.points.forEach(([px, py]) => {
        ctx.lineTo(px * w, layer.baseY - py * h);
      });

      ctx.lineTo(w, layer.baseY);
      ctx.closePath();
      ctx.fill();

      // Punggung salju beku pada puncak pegunungan biru terjauh
      if (layer.hasSnow) {
        ctx.save();
        ctx.strokeStyle = layer.snowColor;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        layer.points.forEach(([px, py], idx) => {
          const x = px * w;
          const y = layer.baseY - py * h;
          if (idx === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        });
        ctx.stroke();
        ctx.restore();
      }
    });

    // Kabut lembah di kaki pegunungan biru:
    // Semakin tinggi Kepekaan pemain, kabut dingin berubah menjadi keemasan hangat
    const mistGrad = ctx.createLinearGradient(0, horizonY - 45, 0, horizonY + 25);
    const warmBlend = this.kepekaanNormalized;
    const r = Math.round(175 + warmBlend * 80);
    const g = Math.round(212 + warmBlend * 26);
    const b = Math.round(240 - warmBlend * 55);

    mistGrad.addColorStop(0.0, `rgba(${r}, ${g}, ${b}, 0.0)`);
    mistGrad.addColorStop(0.55, `rgba(${r}, ${g}, ${b}, 0.52)`);
    mistGrad.addColorStop(1.0, `rgba(${r}, ${g}, ${b}, 0.0)`);

    ctx.fillStyle = mistGrad;
    ctx.fillRect(0, horizonY - 45, w, 75);
  }

  /**
   * 4. HAMPARAN PADANG RUMPUT LUAS
   */
  renderMeadowHills(ctx, w, h) {
    const horizonY = h * 0.56;

    // Bukit rumput latar belakang (tersinari matahari hangat)
    const backHillGrad = ctx.createLinearGradient(0, horizonY - 15, 0, h);
    backHillGrad.addColorStop(0.0, '#8ad16a');
    backHillGrad.addColorStop(0.35, '#4ea34d');
    backHillGrad.addColorStop(1.0, '#1e5731');

    ctx.fillStyle = backHillGrad;
    ctx.beginPath();
    ctx.moveTo(0, h);
    for (let x = 0; x <= w; x += 24) {
      const y = this.getMeadowGroundY(x, 0.0);
      ctx.lineTo(x, y);
    }
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fill();

    // Gelombang cahaya keemasan di atas padang rumput
    const sunWash = ctx.createRadialGradient(w * 0.78, horizonY + 20, 20, w * 0.75, horizonY + 80, w * 0.65);
    sunWash.addColorStop(0.0, 'rgba(255, 240, 165, 0.34)');
    sunWash.addColorStop(0.6, 'rgba(180, 230, 110, 0.14)');
    sunWash.addColorStop(1.0, 'rgba(46, 125, 71, 0.0)');
    ctx.fillStyle = sunWash;
    ctx.fillRect(0, horizonY - 25, w, h - horizonY + 25);
  }

  /**
   * 5. BUNGA PUTIH KECIL INTERAKTIF & KARAKTER
   */
  renderInteractiveFloraAndCharacters(ctx) {
    // A. Bilah rumput hijau
    ctx.save();
    for (let i = 0; i < this.grassBlades.length; i++) {
      const g = this.grassBlades[i];
      const tipX = g.x + Math.sin(g.angle) * g.height;
      const tipY = g.y - Math.cos(g.angle) * g.height;

      const lightness = Math.round(34 + g.depth * 22 + (g.angle > 0.15 ? 8 : 0));
      ctx.strokeStyle = `hsl(${115 + g.hueOffset}, 55%, ${lightness}%)`;
      ctx.lineWidth = 1.1 + g.depth * 1.2;
      ctx.beginPath();
      ctx.moveTo(g.x, g.y);
      ctx.quadraticCurveTo(g.x + (tipX - g.x) * 0.35, g.y - g.height * 0.55, tipX, tipY);
      ctx.stroke();
    }
    ctx.restore();

    // B. Bunga Putih Kecil (Bagian Belakang: depth < 0.52)
    for (let i = 0; i < this.flowers.length; i++) {
      const f = this.flowers[i];
      if (f.depth < 0.52) {
        this.drawSingleWhiteFlower(ctx, f);
      }
    }

    // C. Karakter di Tengah Padang Bunga (depth = 0.52)
    this.renderProtagonist(ctx);
    this.renderHeroineAlya(ctx);

    // D. Bunga Putih Kecil (Bagian Depan: depth >= 0.52, menutupi kaki karakter)
    for (let i = 0; i < this.flowers.length; i++) {
      const f = this.flowers[i];
      if (f.depth >= 0.52) {
        this.drawSingleWhiteFlower(ctx, f);
      }
    }
  }

  /**
   * Menggambar satu bunga putih kecil yang melengkung mengikuti fisika koordinat karakter
   */
  drawSingleWhiteFlower(ctx, f) {
    const tipX = f.x + Math.sin(f.angle) * f.stemHeight;
    const tipY = f.y - Math.cos(f.angle) * f.stemHeight;

    // Tangkai bunga
    ctx.strokeStyle = f.depth > 0.5 ? '#3d8c45' : '#58a856';
    ctx.lineWidth = Math.max(1, 1.4 * f.scale);
    ctx.beginPath();
    ctx.moveTo(f.x, f.y);
    ctx.quadraticCurveTo(
      f.x + (tipX - f.x) * 0.35,
      f.y - f.stemHeight * 0.55,
      tipX,
      tipY
    );
    ctx.stroke();

    // Mahkota bunga putih kecil
    ctx.save();
    ctx.translate(tipX, tipY);
    ctx.rotate(f.angle * 0.65);

    const r = f.blossomSize;
    ctx.fillStyle = '#ffffff';
    for (let p = 0; p < f.petalCount; p++) {
      const a = (p / f.petalCount) * Math.PI * 2;
      const px = Math.cos(a) * r * 0.72;
      const py = Math.sin(a) * r * 0.55;
      ctx.beginPath();
      ctx.arc(px, py, r * 0.52, 0, Math.PI * 2);
      ctx.fill();
    }

    // Inti sari kuning keemasan hangat
    ctx.fillStyle = '#f7c948';
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.42, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  /**
   * Menggambar Protagonis (Raka) di Padang Rumput
   */
  renderProtagonist(ctx) {
    const px = this.protagonist.x * this.width;
    const py = this.protagonist.y;
    const dir = this.protagonist.facing;
    const isRunning = this.protagonist.isRunning;
    const phase = this.protagonist.runPhase;

    const bounce = isRunning ? Math.abs(Math.sin(phase)) * 6 : Math.sin(this.time * 2.4) * 1.5;
    const legSwing = isRunning ? Math.sin(phase) * 13 : 0;
    const armSwing = isRunning ? -Math.sin(phase) * 14 : 0;

    ctx.save();
    ctx.translate(px, py - bounce);

    // Bayangan di rumput
    ctx.fillStyle = 'rgba(18, 52, 28, 0.32)';
    ctx.beginPath();
    ctx.ellipse(0, bounce, 18, 5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Kaki (Celana Navy)
    ctx.strokeStyle = '#1e2f4d';
    ctx.lineWidth = 6.5;
    ctx.lineCap = 'round';

    ctx.beginPath();
    ctx.moveTo(-4, -34);
    ctx.lineTo(-5 + legSwing, -4);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(4, -34);
    ctx.lineTo(5 - legSwing, -4);
    ctx.stroke();

    // Kemeja Linen Putih dengan Rim-Light Matahari
    ctx.fillStyle = '#f8f9fa';
    ctx.beginPath();
    ctx.roundRect(-12, -74, 24, 42, 8);
    ctx.fill();

    // Syal / Kerah Biru Langit yang Melambai
    const scarfWave = Math.sin(this.time * 4.5 + phase) * 6 + (isRunning ? -dir * 12 : -dir * 5);
    ctx.strokeStyle = '#3889d6';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(0, -72);
    ctx.quadraticCurveTo(scarfWave, -68, scarfWave * 1.6, -58);
    ctx.stroke();

    // Lengan (Saat berlari bersama, tangan terulur ke arah Alya!)
    ctx.strokeStyle = '#f8f9fa';
    ctx.lineWidth = 5.5;
    ctx.beginPath();
    ctx.moveTo(0, -68);
    if (this.isRunningTogether) {
      ctx.lineTo(dir * 18, -55 + Math.sin(phase) * 3);
    } else {
      ctx.lineTo(armSwing * 0.7, -45);
    }
    ctx.stroke();

    // Kepala & Rambut Hitam
    ctx.fillStyle = '#ffe0c8';
    ctx.beginPath();
    ctx.arc(0, -86, 11.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#1b2436';
    ctx.beginPath();
    ctx.arc(-1 * dir, -89, 12, Math.PI * 0.85, Math.PI * 2.15);
    ctx.fill();

    ctx.restore();
  }

  /**
   * Menggambar Karakter Wanita Tsundere (Alya Kirana) di Padang Bunga
   */
  renderHeroineAlya(ctx) {
    const hx = this.heroine.x * this.width;
    const hy = this.heroine.y;
    const dir = this.heroine.facing;
    const isRunning = this.heroine.isRunning;
    const phase = this.heroine.runPhase;

    const bounce = isRunning ? Math.abs(Math.sin(phase)) * 6.5 : Math.sin(this.time * 2.6 + 1) * 1.6;
    const legSwing = isRunning ? Math.sin(phase) * 13 : 0;

    ctx.save();
    ctx.translate(hx, hy - bounce);

    // Aura cahaya hangat saat mencapai ketulusan (Dere / Resolusi)
    if (this.kepekaanNormalized >= 0.75 || this.isRunningTogether) {
      const aura = ctx.createRadialGradient(0, -55, 8, 0, -55, 58);
      aura.addColorStop(0.0, 'rgba(255, 236, 170, 0.38)');
      aura.addColorStop(1.0, 'rgba(255, 236, 170, 0.0)');
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(0, -55, 58, 0, Math.PI * 2);
      ctx.fill();
    }

    // Bayangan di padang rumput
    ctx.fillStyle = 'rgba(18, 52, 28, 0.30)';
    ctx.beginPath();
    ctx.ellipse(0, bounce, 18, 5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Rambut Panjang Chestnut-Auburn yang Berkibar Ditiup Angin (Bagian Belakang)
    const hairFlow = Math.sin(this.time * 3.8 + phase) * 7 + (isRunning ? -dir * 18 : 10);
    ctx.fillStyle = '#6e352c';
    ctx.beginPath();
    ctx.moveTo(-8, -86);
    ctx.quadraticCurveTo(hairFlow * 0.8, -68, hairFlow * 1.45, -42);
    ctx.quadraticCurveTo(hairFlow * 0.6, -45, 7, -82);
    ctx.closePath();
    ctx.fill();

    // Kaki
    ctx.strokeStyle = '#ffd9c0';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-4, -30);
    ctx.lineTo(-4 + legSwing, -3);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(4, -30);
    ctx.lineTo(4 - legSwing, -3);
    ctx.stroke();

    // Gaun Musim Panas Putih Gading yang Melambai di Padang Bunga
    const skirtSway = Math.sin(this.time * 3.2 + phase) * 5 + (isRunning ? -dir * 10 : 4);
    const dressGrad = ctx.createLinearGradient(0, -72, 0, -22);
    dressGrad.addColorStop(0.0, '#fffdf9');
    dressGrad.addColorStop(1.0, '#f3ead8');

    ctx.fillStyle = dressGrad;
    ctx.beginPath();
    ctx.moveTo(-9, -70);
    ctx.lineTo(9, -70);
    ctx.lineTo(17 + skirtSway, -24);
    ctx.quadraticCurveTo(0 + skirtSway * 0.5, -19, -16 + skirtSway * 0.4, -24);
    ctx.closePath();
    ctx.fill();

    // Cardigan Biru Muda & Pita Merah Muda
    ctx.fillStyle = '#5b9bd5';
    ctx.beginPath();
    ctx.roundRect(-10, -71, 20, 22, 6);
    ctx.fill();

    // Pose Lengan sesuai Dinamika Tsundere
    ctx.strokeStyle = '#ffd9c0';
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    if (this.isRunningTogether || this.heroine.pose === 'open_joy') {
      // Lengan terbuka gembira / menggapai tangan protagonis
      ctx.moveTo(-6, -65);
      ctx.lineTo(-18, -74 + Math.sin(phase) * 5);
      ctx.moveTo(6, -65);
      ctx.lineTo(18, -56 - Math.sin(phase) * 5);
    } else if (this.heroine.pose === 'crossed_away') {
      // Pose Tsun: melipat tangan defensif
      ctx.moveTo(-8, -64);
      ctx.lineTo(8, -56);
      ctx.moveTo(8, -64);
      ctx.lineTo(-8, -56);
    } else {
      // Pose Fluktuatif / Dere malu-malu: memegang pita/dada
      ctx.moveTo(0, -64);
      ctx.lineTo(dir * 7, -58);
    }
    ctx.stroke();

    // Kepala & Wajah
    ctx.fillStyle = '#ffe2cc';
    ctx.beginPath();
    ctx.arc(0, -83, 11, 0, Math.PI * 2);
    ctx.fill();

    // Rona pipi (Blush)
    ctx.fillStyle = 'rgba(235, 110, 130, 0.55)';
    ctx.beginPath();
    ctx.arc(dir * 4, -81, 3.2, 0, Math.PI * 2);
    ctx.fill();

    // Poni Rambut & Pita Putih
    ctx.fillStyle = '#7a3b32';
    ctx.beginPath();
    ctx.arc(0, -86, 11.5, Math.PI * 0.9, Math.PI * 2.1);
    ctx.fill();

    // Pita Putih di Rambut Alya
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.moveTo(-5, -93);
    ctx.lineTo(-13, -98);
    ctx.lineTo(-11, -89);
    ctx.closePath();
    ctx.fill();

    ctx.restore();
  }

  /**
   * 6. KELOPAK BUNGA PUTIH & PARTIKEL CAHAYA HARAPAN
   */
  renderFloatingPetalsAndMotes(ctx) {
    // Bokeh sun motes
    ctx.save();
    this.sunMotes.forEach((m) => {
      const pulse = Math.sin(this.time * 2 + m.phase) * 0.2 + 0.8;
      ctx.fillStyle = `rgba(255, 244, 195, ${m.alpha * pulse})`;
      ctx.beginPath();
      ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
      ctx.fill();
    });

    // Kelopak bunga putih yang beterbangan
    this.petals.forEach((pt) => {
      ctx.save();
      ctx.translate(pt.x, pt.y);
      ctx.rotate(pt.rot);
      ctx.fillStyle = `rgba(255, 255, 255, ${pt.alpha * Math.min(1, pt.life * 2)})`;
      ctx.beginPath();
      ctx.ellipse(0, 0, pt.size, pt.size * 0.52, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });
    ctx.restore();
  }
}

window.MeadowWorld = MeadowWorld;
