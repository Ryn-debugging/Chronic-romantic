/**
 * ============================================================================
 * WORLD ENGINE V2: 4-ZONE SCROLLING MEADOW, 2.5D INERTIA & 2-BONE KINEMATICS
 * ============================================================================
 * Dirancang khusus untuk kenyamanan layar Portrait Android (60 FPS):
 * 1. Bentang Dunia Luas (3.4x Lebar Layar) dengan Kamera Smooth-Follow & 4 Zona:
 *    - Zona 1: Jalan Setapak Kaki Bukit
 *    - Zona 2: Pohon Ek Harapan & Bangku Kayu
 *    - Zona 3: Telaga Cermin Langit
 *    - Zona 4: Puncak Padang Bunga Putih
 * 2. Fisika Gerak Halus Anti-Kaku: Akselerasi/deselerasi ber-inersia, gerak
 *    kedalaman 2.5D, lompatan pegas (squash & stretch), serta dash/sprint.
 * 3. Animasi Karakter Multi-Sendi (2-Bone Kinematics): Lutut & siku menekuk
 *    alami, condong tubuh (body lean), ayunan syal/rambut, kedipan mata,
 *    mahkota bunga putih di kepala Alya, dan balon dialog ambient di dunia.
 * 4. Siklus Waktu Dinamis: Siang Cerah -> Golden Hour -> Senja -> Fajar Harapan.
 */

class MeadowWorld {
  constructor(canvas, callbacks = {}) {
    if (typeof callbacks === 'function') {
      this.onCharacterMove = callbacks;
      this.onProximityChange = () => {};
    } else {
      this.onCharacterMove = callbacks.onMove || (() => {});
      this.onProximityChange = callbacks.onProximityChange || (() => {});
    }

    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');

    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);

    // 4-Zone Scrolling World Dimensions
    this.worldWidth = Math.max(1500, Math.round(this.width * 3.5));
    this.cameraX = 0;

    this.time = 0;
    this.windStrength = 1.0;

    // Emotional & Visual Atmosphere State
    this.kepekaanNormalized = 0.35;
    this.isRunningTogether = false;
    this.moodState = 'TSUN_DINGIN';
    this.timeOfDay = 'day'; // 'day' | 'golden' | 'twilight' | 'hope'
    this.hasFlowerCrown = false;
    this.exploreEnabled = false;

    // Input State (Virtual Analog + Keyboard + Tap-to-Move)
    this.keys = { left: false, right: false, up: false, down: false, sprint: false };
    this.joystick = { x: 0, y: 0, active: false };
    this.isDashHeld = false;
    this.tapTarget = null; // { worldX, depth, ripple }
    this.cursorWorld = { x: -999, y: -999, vx: 0 };

    // Protagonist (Raka) in World Pixel Coordinates
    this.protagonist = {
      wx: 240,
      depth: 0.54, // [0.42 .. 0.72]
      y: 0,
      vx: 0,
      vDepth: 0,
      jumpZ: 0,
      jumpVel: 0,
      squash: 1.0,
      lean: 0,
      facing: 1,
      gaitPhase: 0,
      speedRatio: 0,
      scarfLag: 0
    };

    // Heroine (Alya Kirana) in World Pixel Coordinates
    this.heroine = {
      wx: 390,
      targetWx: 390,
      depth: 0.53,
      y: 0,
      vx: 0,
      jumpZ: 0,
      jumpVel: 0,
      lean: 0,
      facing: -1,
      gaitPhase: 0,
      speedRatio: 0,
      pose: 'crossed_away',
      hairLag: 0,
      blinkTimer: 2.5,
      isBlinking: false,
      ambientBubble: '',
      ambientTimer: 0
    };

    // World Hotspots (Items & Landmarks in the 4 Zones)
    this.hotspots = [];
    this.activeProximityTarget = null;

    // Scene Collections
    this.cumulusClouds = [];
    this.staticMountainLayers = [];
    this.flowers = [];
    this.grassBlades = [];
    this.petals = [];
    this.sunMotes = [];
    this.oakLeaves = [];

    this.setupResize();
    this.setupInputs();
    this.initHotspots();
    this.initSceneObjects();
  }

  setupResize() {
    const resize = () => {
      const prevWorldW = this.worldWidth || 1500;
      const pNorm = this.protagonist.wx / prevWorldW;
      const hNorm = this.heroine.wx / prevWorldW;
      const hTargetNorm = this.heroine.targetWx / prevWorldW;

      this.width = window.innerWidth;
      this.height = window.innerHeight;
      this.worldWidth = Math.max(1500, Math.round(this.width * 3.5));

      this.canvas.width = Math.floor(this.width * this.dpr);
      this.canvas.height = Math.floor(this.height * this.dpr);
      this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);

      this.protagonist.wx = Math.max(90, Math.min(this.worldWidth - 90, pNorm * this.worldWidth));
      this.heroine.wx = Math.max(110, Math.min(this.worldWidth - 90, hNorm * this.worldWidth));
      this.heroine.targetWx = Math.max(110, Math.min(this.worldWidth - 90, hTargetNorm * this.worldWidth));

      this.repositionHotspots();
      this.initSceneObjects();
    };
    window.addEventListener('resize', resize);
    resize();
  }

  initHotspots() {
    this.hotspots = [
      {
        id: 'termos_chamomile',
        normX: 0.14,
        depth: 0.57,
        icon: '🍵',
        label: 'Periksa Termos Teh',
        title: 'Termos Chamomile Berinisial "R"',
        description: 'Termos kedua yang disembunyikan Alya di balik batu jalan setapak. Masih hangat dengan stiker kecil bertuliskan namamu.',
        collected: false,
        focusBonus: 1
      },
      {
        id: 'sketsa_bukit',
        normX: 0.39,
        depth: 0.50,
        icon: '📓',
        label: 'Baca Buku Sketsa',
        title: 'Sketsa Pensil di Bawah Pohon Ek',
        description: 'Halaman buku catatan Alya yang terbuka di bangku kayu—berisi sketsa punggungmu saat menatap langit harapan.',
        collected: false,
        focusBonus: 1
      },
      {
        id: 'bunga_kelopak_enam_1',
        normX: 0.51,
        depth: 0.62,
        icon: '🌼',
        label: 'Petik Bunga Langka',
        title: 'Bunga Putih Kelopak Enam (I)',
        description: 'Bunga putih langka yang berkilau keemasan. Konon membawa keberanian untuk mengungkapkan ketulusan.',
        collected: false,
        focusBonus: 1
      },
      {
        id: 'saputangan_telaga',
        normX: 0.66,
        depth: 0.56,
        icon: '🧣',
        label: 'Ambil Saputangan',
        title: 'Saputangan Bordir Bunga Putih',
        description: 'Saputangan lembut beraroma lavender milik Alya yang tersangkut di rerumputan tepi Telaga Cermin.',
        collected: false,
        focusBonus: 1
      },
      {
        id: 'bunga_kelopak_enam_2',
        normX: 0.84,
        depth: 0.58,
        icon: '🌼',
        label: 'Petik Bunga Puncak',
        title: 'Bunga Putih Kelopak Enam (II)',
        description: 'Mekar tepat menghadap puncak pegunungan biru. Pelengkap sempurna untuk merangkai Mahkota Bunga Putih.',
        collected: false,
        focusBonus: 1
      }
    ];
    this.repositionHotspots();
  }

  repositionHotspots() {
    if (!this.hotspots) return;
    this.hotspots.forEach((hs) => {
      hs.wx = hs.normX * this.worldWidth;
      hs.y = this.getMeadowGroundY(hs.wx, hs.depth);
    });
  }

  setJoystickInput(nx, ny, active = true) {
    this.joystick.x = Math.max(-1, Math.min(1, nx));
    this.joystick.y = Math.max(-1, Math.min(1, ny));
    this.joystick.active = active && (Math.abs(nx) > 0.04 || Math.abs(ny) > 0.04);
    if (this.joystick.active) {
      this.tapTarget = null;
    }
  }

  setDash(active) {
    this.isDashHeld = Boolean(active);
  }

  triggerJump() {
    if (this.protagonist.jumpZ <= 1) {
      this.protagonist.jumpVel = 315;
      this.protagonist.squash = 1.22;
      this.spawnCelebrationPetals(7, this.protagonist.wx, this.protagonist.y - 12);
      if (this.isRunningTogether && this.heroine.jumpZ <= 1) {
        setTimeout(() => {
          this.heroine.jumpVel = 305;
        }, 110);
      }
      return true;
    }
    return false;
  }

  showAlyaBubble(text, duration = 3.6) {
    this.heroine.ambientBubble = text;
    this.heroine.ambientTimer = duration;
  }

  setAlyaZonePosition(normX, instant = false) {
    const target = Math.max(150, Math.min(this.worldWidth - 130, normX * this.worldWidth));
    this.heroine.targetWx = target;
    if (instant) {
      this.heroine.wx = target;
    }
  }

  setProtagonistZonePosition(normX) {
    this.protagonist.wx = Math.max(100, Math.min(this.worldWidth - 100, normX * this.worldWidth));
    this.cameraX = Math.max(0, Math.min(this.worldWidth - this.width, this.protagonist.wx - this.width * 0.42));
  }

  getCurrentZoneInfo() {
    const norm = this.protagonist.wx / Math.max(1, this.worldWidth);
    if (norm < 0.27) return { id: 1, name: 'Jalan Setapak Bukit' };
    if (norm < 0.53) return { id: 2, name: 'Pohon Ek & Bangku Kayu' };
    if (norm < 0.78) return { id: 3, name: 'Telaga Cermin Langit' };
    return { id: 4, name: 'Puncak Padang Bunga' };
  }

  setupInputs() {
    window.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        this.keys.left = true;
        this.tapTarget = null;
      }
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        this.keys.right = true;
        this.tapTarget = null;
      }
      if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
        this.keys.up = true;
        this.tapTarget = null;
      }
      if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') {
        this.keys.down = true;
        this.tapTarget = null;
      }
      if (e.key === 'Shift') {
        this.keys.sprint = true;
      }
      if (e.key === ' ') {
        if (this.exploreEnabled) this.triggerJump();
      }
    });

    window.addEventListener('keyup', (e) => {
      if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') this.keys.left = false;
      if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') this.keys.right = false;
      if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') this.keys.up = false;
      if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') this.keys.down = false;
      if (e.key === 'Shift') this.keys.sprint = false;
    });

    // Tap-to-move on open meadow canvas + flower brushing
    this.canvas.addEventListener('pointerdown', (e) => {
      const rect = this.canvas.getBoundingClientRect();
      const sx = e.clientX - rect.left;
      const sy = e.clientY - rect.top;
      this.cursorWorld.x = sx + this.cameraX;
      this.cursorWorld.y = sy;

      if (!this.exploreEnabled) return;

      const horizonY = this.height * 0.54;
      if (sy > horizonY - 25) {
        const targetWx = Math.max(85, Math.min(this.worldWidth - 85, sx + this.cameraX));
        const normY = Math.max(0, Math.min(1, (sy - horizonY) / (this.height * 0.44)));
        const targetDepth = Math.max(0.43, Math.min(0.70, 0.42 + normY * 0.30));
        this.tapTarget = {
          wx: targetWx,
          depth: targetDepth,
          y: sy,
          ripple: 1.0
        };
      }
    });

    this.canvas.addEventListener('pointermove', (e) => {
      const rect = this.canvas.getBoundingClientRect();
      const sx = e.clientX - rect.left;
      const sy = e.clientY - rect.top;
      const nwx = sx + this.cameraX;
      this.cursorWorld.vx = nwx - this.cursorWorld.x;
      this.cursorWorld.x = nwx;
      this.cursorWorld.y = sy;
    });
  }

  initSceneObjects() {
    const w = this.width;
    const ww = this.worldWidth;
    const h = this.height;
    const horizonY = h * 0.54;

    // 1. Awan Kumulus Megah di sepanjang langit
    this.cumulusClouds = [
      this.createCumulusCluster(w * 0.16, h * 0.21, 1.05, 11),
      this.createCumulusCluster(w * 0.56, h * 0.17, 1.32, 23),
      this.createCumulusCluster(w * 0.94, h * 0.24, 1.0, 37),
      this.createCumulusCluster(w * 1.34, h * 0.19, 1.18, 51)
    ];

    // 2. Pegunungan Biru di Kejauhan (3 lapis kedalaman megah)
    this.staticMountainLayers = [
      {
        baseY: horizonY,
        parallax: 0.05,
        colorTop: '#1d3d63',
        colorBottom: '#436f9e',
        snowColor: 'rgba(236, 247, 255, 0.74)',
        hasSnow: true,
        points: [
          [-0.1, 0.14], [0.06, 0.23], [0.16, 0.32], [0.25, 0.19],
          [0.35, 0.35], [0.46, 0.23], [0.55, 0.30], [0.65, 0.17],
          [0.76, 0.36], [0.87, 0.24], [0.97, 0.31], [1.08, 0.18], [1.2, 0.14]
        ]
      },
      {
        baseY: horizonY + 8,
        parallax: 0.10,
        colorTop: '#2e5785',
        colorBottom: '#6592bd',
        hasSnow: false,
        points: [
          [-0.1, 0.09], [0.09, 0.18], [0.21, 0.12], [0.32, 0.22],
          [0.43, 0.14], [0.55, 0.24], [0.68, 0.13], [0.79, 0.21],
          [0.91, 0.14], [1.04, 0.18], [1.2, 0.10]
        ]
      },
      {
        baseY: horizonY + 16,
        parallax: 0.16,
        colorTop: '#4c7aa6',
        colorBottom: '#8eb6d9',
        hasSnow: false,
        points: [
          [-0.1, 0.06], [0.14, 0.11], [0.30, 0.07], [0.47, 0.13],
          [0.64, 0.08], [0.82, 0.12], [0.98, 0.07], [1.2, 0.05]
        ]
      }
    ];

    // 3. Ratusan Bunga Putih & Rumput Tersebar di Seluruh 4 Zona (dengan Viewport Culling 60fps!)
    this.flowers = [];
    this.grassBlades = [];

    const flowerCount = Math.min(720, Math.max(420, Math.floor(ww * 0.34)));
    for (let i = 0; i < flowerCount; i++) {
      const depth = Math.pow(Math.random(), 1.12);
      const fx = Math.random() * ww;
      // Kosongkan bagian tengah Telaga Cermin agar air tampak bersih
      const normX = fx / ww;
      if (normX > 0.57 && normX < 0.72 && depth > 0.34 && depth < 0.54) continue;

      const hillY = this.getMeadowGroundY(fx, depth);
      const scale = 0.48 + depth * 0.92;
      const isSummit = normX > 0.76;

      this.flowers.push({
        x: fx,
        y: hillY,
        depth,
        scale: isSummit ? scale * 1.12 : scale,
        stemHeight: (17 + Math.random() * 19) * scale,
        angle: 0,
        angularVel: 0,
        naturalPhase: Math.random() * Math.PI * 2,
        petalCount: isSummit && i % 5 === 0 ? 6 : 5 + (i % 2),
        blossomSize: (4.2 + Math.random() * 2.6) * scale,
        lastPetalBurst: 0
      });
    }
    this.flowers.sort((a, b) => a.depth - b.depth);

    const grassCount = Math.min(860, Math.max(480, Math.floor(ww * 0.42)));
    for (let i = 0; i < grassCount; i++) {
      const depth = Math.random();
      const gx = Math.random() * ww;
      const normX = gx / ww;
      if (normX > 0.57 && normX < 0.72 && depth > 0.35 && depth < 0.53) continue;

      const gy = this.getMeadowGroundY(gx, depth);
      const scale = 0.42 + depth * 0.88;
      this.grassBlades.push({
        x: gx,
        y: gy,
        depth,
        height: (13 + Math.random() * 20) * scale,
        angle: 0,
        angularVel: 0,
        phase: Math.random() * Math.PI * 2,
        hueOffset: (Math.random() - 0.5) * 14
      });
    }

    // 4. Sun Motes
    this.sunMotes = [];
    for (let i = 0; i < 38; i++) {
      this.sunMotes.push({
        x: Math.random() * w,
        y: Math.random() * h * 0.85,
        r: 1.2 + Math.random() * 2.8,
        vx: 0.14 + Math.random() * 0.3,
        vy: -0.07 - Math.random() * 0.18,
        alpha: 0.2 + Math.random() * 0.5,
        phase: Math.random() * Math.PI * 2
      });
    }

    this.repositionHotspots();
  }

  createCumulusCluster(cx, cy, scale, seed) {
    const puffs = [];
    const layout = [
      { dx: -85, dy: 26, r: 44, tier: 'base' },
      { dx: -38, dy: 30, r: 52, tier: 'base' },
      { dx: 16, dy: 28, r: 56, tier: 'base' },
      { dx: 70, dy: 26, r: 46, tier: 'base' },
      { dx: -56, dy: -2, r: 50, tier: 'mid' },
      { dx: -8, dy: -16, r: 64, tier: 'mid' },
      { dx: 46, dy: -8, r: 52, tier: 'mid' },
      { dx: -22, dy: -52, r: 50, tier: 'crown' },
      { dx: 24, dy: -45, r: 45, tier: 'crown' },
      { dx: 2, dy: -78, r: 38, tier: 'crest' }
    ];
    layout.forEach((p, idx) => {
      const jitter = Math.sin(seed + idx * 3.7) * 7;
      puffs.push({
        dx: (p.dx + jitter) * scale,
        dy: (p.dy + jitter * 0.5) * scale,
        r: p.r * scale,
        tier: p.tier
      });
    });
    return { x: cx, y: cy, scale, speed: 0.11 + (seed % 5) * 0.022, puffs };
  }

  getMeadowGroundY(wx, depth) {
    const horizonY = this.height * 0.54;
    const norm = wx / Math.max(1, this.worldWidth);
    // Bukit bergelombang lembut menuju puncak di Zona 4
    const summitLift = norm > 0.7 ? (norm - 0.7) * 65 : 0;
    const hillWave =
      Math.sin(norm * Math.PI * 5.2 + 0.4) * 14 +
      Math.cos(norm * Math.PI * 2.6) * 10 -
      summitLift;
    return horizonY + hillWave * (1 - depth * 0.42) + depth * (this.height * 0.43);
  }

  syncNarrativeState({ kepekaan, moodState, isRunningTogether, timeOfDay, hasFlowerCrown }) {
    if (typeof kepekaan === 'number') {
      this.kepekaanNormalized = Math.max(0, Math.min(1, kepekaan / 100));
    }
    if (moodState) this.moodState = moodState;
    if (timeOfDay) this.timeOfDay = timeOfDay;
    if (typeof hasFlowerCrown === 'boolean') this.hasFlowerCrown = hasFlowerCrown;

    if (isRunningTogether && !this.isRunningTogether) {
      this.isRunningTogether = true;
      this.spawnCelebrationPetals(60, this.heroine.wx, this.heroine.y - 45);
    } else if (typeof isRunningTogether === 'boolean' && !isRunningTogether) {
      this.isRunningTogether = false;
    }

    if (this.isRunningTogether) {
      this.heroine.pose = 'open_joy';
    } else if (this.moodState === 'TSUN_DINGIN' || this.moodState === 'TSUN_TAJAM') {
      this.heroine.pose = 'crossed_away';
    } else if (this.moodState === 'FLUKTUATIF_RAGU') {
      this.heroine.pose = 'side_glance';
    } else {
      this.heroine.pose = 'shy_touch';
    }
  }

  spawnCelebrationPetals(count = 24, originWx = null, originY = null) {
    for (let i = 0; i < count; i++) {
      const wx = originWx !== null ? originWx + (Math.random() - 0.5) * 60 : this.cameraX + Math.random() * this.width;
      const py = originY !== null ? originY + (Math.random() - 0.5) * 24 : this.height * (0.52 + Math.random() * 0.4);
      this.petals.push({
        wx,
        y: py,
        vx: 1.1 + Math.random() * 2.8,
        vy: -1.1 - Math.random() * 2.3,
        size: 3.0 + Math.random() * 4.2,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.14,
        alpha: 0.85 + Math.random() * 0.15,
        life: 1.0
      });
    }
  }

  update(dt = 1 / 60) {
    this.time += dt;
    const ww = this.worldWidth;

    // 1. Hitung Vektor Input Analog / Keyboard / Tap-to-Move
    let moveX = 0;
    let moveZ = 0;

    if (this.keys.left) moveX -= 1;
    if (this.keys.right) moveX += 1;
    if (this.keys.up) moveZ -= 1;
    if (this.keys.down) moveZ += 1;

    if (this.joystick.active) {
      moveX = this.joystick.x;
      moveZ = this.joystick.y;
    } else if (moveX === 0 && moveZ === 0 && this.tapTarget) {
      const dx = this.tapTarget.wx - this.protagonist.wx;
      const dz = (this.tapTarget.depth - this.protagonist.depth) * 420;
      const dist = Math.hypot(dx, dz);
      if (dist > 10) {
        moveX = Math.max(-1, Math.min(1, dx / 90));
        moveZ = Math.max(-1, Math.min(1, dz / 90));
      } else {
        this.tapTarget = null;
      }
    }

    if (this.tapTarget) {
      this.tapTarget.ripple = Math.max(0, this.tapTarget.ripple - dt * 1.4);
    }

    const isSprinting = this.keys.sprint || this.isDashHeld || this.isRunningTogether;
    const maxSpeed = isSprinting ? 310 : 205; // px/sec in world coordinates

    // 2. Update Fisika Ber-Inersia Protagonis (Raka)
    const p = this.protagonist;
    if (this.isRunningTogether && Math.abs(moveX) < 0.05) {
      moveX = 0.85;
    }

    const targetVx = moveX * maxSpeed;
    const accelRate = Math.abs(targetVx) > Math.abs(p.vx) ? 10.5 : 8.5;
    p.vx += (targetVx - p.vx) * Math.min(1, accelRate * dt);
    if (Math.abs(p.vx) < 2 && Math.abs(moveX) < 0.02) p.vx = 0;

    p.wx += p.vx * dt;
    if (this.isRunningTogether) {
      if (p.wx > ww - 110) {
        p.wx = 130;
        this.heroine.wx = 195;
      } else if (p.wx < 90) {
        p.wx = ww - 140;
        this.heroine.wx = ww - 95;
      }
    } else {
      p.wx = Math.max(75, Math.min(ww - 75, p.wx));
    }

    // 2.5D Depth Movement
    const targetVDepth = moveZ * 0.24;
    p.vDepth += (targetVDepth - p.vDepth) * Math.min(1, 9 * dt);
    p.depth = Math.max(0.43, Math.min(0.71, p.depth + p.vDepth * dt));

    // Lompatan Pegas & Squash-Stretch
    if (p.jumpZ > 0 || p.jumpVel !== 0) {
      p.jumpZ += p.jumpVel * dt;
      p.jumpVel -= 880 * dt;
      if (p.jumpZ <= 0) {
        p.jumpZ = 0;
        p.jumpVel = 0;
        p.squash = 0.84; // Squash lembut saat mendarat
        this.spawnCelebrationPetals(4, p.wx, p.y - 6);
      }
    }
    p.squash += (1.0 - p.squash) * Math.min(1, 12 * dt);

    if (Math.abs(p.vx) > 8) {
      p.facing = p.vx >= 0 ? 1 : -1;
    }
    p.speedRatio = Math.min(1.35, Math.hypot(p.vx, p.vDepth * 300) / 210);
    if (p.speedRatio > 0.08) {
      p.gaitPhase += dt * (5.5 + p.speedRatio * 7.2);
      this.onCharacterMove(p.speedRatio);
    }

    // Kemiringan tubuh (body lean) & ayunan syal
    const targetLean = (p.vx / 310) * 0.20;
    p.lean += (targetLean - p.lean) * Math.min(1, 11 * dt);
    p.scarfLag += (-p.vx * 0.075 - p.scarfLag) * Math.min(1, 8 * dt);
    p.y = this.getMeadowGroundY(p.wx, p.depth);

    // 3. Update Fisika & AI Pendamping Karakter Tsundere (Alya Kirana)
    const h = this.heroine;
    if (this.isRunningTogether) {
      const targetAlyaWx = p.wx + 58 * p.facing;
      const dxAlya = targetAlyaWx - h.wx;
      h.vx += (dxAlya * 5.2 - h.vx) * Math.min(1, 9 * dt);
      h.wx += h.vx * dt;
      h.depth += (p.depth - 0.02 - h.depth) * Math.min(1, 5 * dt);
      h.facing = p.facing;
    } else {
      // Alya bergerak halus menuju titik zona cerita atau menjaga jarak nyaman
      const dxTarget = h.targetWx - h.wx;
      if (Math.abs(dxTarget) > 4) {
        const desiredSpeed = Math.max(-185, Math.min(185, dxTarget * 2.4));
        h.vx += (desiredSpeed - h.vx) * Math.min(1, 7 * dt);
        h.wx += h.vx * dt;
        h.facing = h.vx >= 0 ? 1 : -1;
      } else {
        h.vx *= 0.82;
        if (Math.abs(h.vx) < 2) h.vx = 0;
        // Menghadap ke Raka (atau membuang muka sedikit jika sedang Tsun dingin!)
        const towardRaka = p.wx < h.wx ? -1 : 1;
        h.facing = this.moodState === 'TSUN_DINGIN' && Math.abs(p.wx - h.wx) > 130 ? -towardRaka : towardRaka;
      }
    }

    if (h.jumpZ > 0 || h.jumpVel !== 0) {
      h.jumpZ += h.jumpVel * dt;
      h.jumpVel -= 880 * dt;
      if (h.jumpZ <= 0) {
        h.jumpZ = 0;
        h.jumpVel = 0;
      }
    }

    h.speedRatio = Math.min(1.3, Math.abs(h.vx) / 195);
    if (h.speedRatio > 0.06) {
      h.gaitPhase += dt * (5.6 + h.speedRatio * 7.0);
    }
    h.lean += ((h.vx / 280) * 0.18 - h.lean) * Math.min(1, 10 * dt);
    h.hairLag += (-h.vx * 0.08 - h.hairLag) * Math.min(1, 7 * dt);
    h.y = this.getMeadowGroundY(h.wx, h.depth);

    // Kedipan mata alami Alya & timer balon dialog ambient
    h.blinkTimer -= dt;
    if (h.blinkTimer <= 0) {
      h.isBlinking = !h.isBlinking;
      h.blinkTimer = h.isBlinking ? 0.13 : 2.4 + Math.random() * 2.8;
    }
    if (h.ambientTimer > 0) {
      h.ambientTimer -= dt;
      if (h.ambientTimer <= 0) h.ambientBubble = '';
    }

    // 4. Kamera Smooth-Follow (Menjaga Raka & Alya tetap proporsional di layar Portrait)
    const focusCenter =
      Math.abs(h.wx - p.wx) < this.width * 0.65
        ? p.wx * 0.68 + h.wx * 0.32
        : p.wx + p.facing * 45;
    const desiredCamX = Math.max(0, Math.min(ww - this.width, focusCenter - this.width * 0.46));
    this.cameraX += (desiredCamX - this.cameraX) * Math.min(1, 6.5 * dt);

    // 5. Deteksi Proximity Interaksi (Alya & World Hotspots) untuk Tombol Jempol Kanan
    this.evaluateProximity();

    // 6. Update Awan Kumulus
    this.cumulusClouds.forEach((cloud) => {
      cloud.x += cloud.speed;
      if (cloud.x - 240 * cloud.scale > this.width * 1.35) {
        cloud.x = -220 * cloud.scale;
      }
    });

    // 7. Update Fisika Bunga Putih & Rumput di Sekitar Viewport (60 FPS Optimal)
    const viewMinX = this.cameraX - 110;
    const viewMaxX = this.cameraX + this.width + 110;
    const interactionRadius = 86;

    for (let i = 0; i < this.flowers.length; i++) {
      const f = this.flowers[i];
      if (f.x < viewMinX || f.x > viewMaxX) continue;

      const windAngle =
        Math.sin(this.time * 1.9 + f.x * 0.012 + f.naturalPhase) * 0.14 * this.windStrength +
        0.08 * this.windStrength;

      // Reaksi terhadap Raka
      const dxP = f.x - p.wx;
      const dyP = (f.y - p.y) * 1.4;
      const distP = Math.hypot(dxP, dyP);
      if (distP < interactionRadius && p.jumpZ < 45) {
        const proximity = 1 - distP / interactionRadius;
        const pushDir = dxP >= 0 ? 1 : -1;
        const speedBoost = 1 + Math.min(2.4, Math.abs(p.vx) * 0.012);
        f.angularVel += pushDir * proximity * 0.082 * speedBoost;

        if (p.speedRatio > 0.35 && proximity > 0.55 && this.time - f.lastPetalBurst > 0.75) {
          f.lastPetalBurst = this.time;
          if (this.petals.length < 130 && Math.random() < 0.32) {
            this.spawnCelebrationPetals(1, f.x, f.y - f.stemHeight);
          }
        }
      }

      // Reaksi terhadap Alya
      const dxH = f.x - h.wx;
      const dyH = (f.y - h.y) * 1.4;
      const distH = Math.hypot(dxH, dyH);
      if (distH < interactionRadius) {
        const proximity = 1 - distH / interactionRadius;
        const pushDir = dxH >= 0 ? 1 : -1;
        const speedBoost = 1 + Math.min(2.4, Math.abs(h.vx) * 0.012);
        f.angularVel += pushDir * proximity * 0.082 * speedBoost;
      }

      // Reaksi terhadap sentuhan jari di layar
      const dxC = f.x - this.cursorWorld.x;
      const dyC = f.y - this.cursorWorld.y;
      const distC = Math.hypot(dxC, dyC);
      if (distC < 62) {
        f.angularVel += Math.sign(this.cursorWorld.vx || dxC || 1) * (1 - distC / 62) * 0.045;
      }

      const springForce = (windAngle - f.angle) * 0.12;
      f.angularVel = (f.angularVel + springForce) * 0.84;
      f.angle = Math.max(-1.18, Math.min(1.18, f.angle + f.angularVel));
    }

    for (let i = 0; i < this.grassBlades.length; i++) {
      const g = this.grassBlades[i];
      if (g.x < viewMinX || g.x > viewMaxX) continue;
      const wind = Math.sin(this.time * 2.2 + g.x * 0.015 + g.phase) * 0.18 + 0.09;
      const distP = Math.hypot(g.x - p.wx, (g.y - p.y) * 1.4);
      if (distP < 72 && p.jumpZ < 40) {
        g.angularVel += (g.x >= p.wx ? 1 : -1) * (1 - distP / 72) * 0.07;
      }
      g.angularVel = (g.angularVel + (wind - g.angle) * 0.14) * 0.82;
      g.angle = Math.max(-1.1, Math.min(1.1, g.angle + g.angularVel));
    }

    // 8. Update Partikel Kelopak Bunga & Bokeh
    for (let i = this.petals.length - 1; i >= 0; i--) {
      const pt = this.petals[i];
      pt.wx += pt.vx + Math.sin(this.time * 3 + pt.rot) * 0.6;
      pt.y += pt.vy;
      pt.vy += 0.013;
      pt.rot += pt.vRot;
      pt.life -= 0.0055;
      if (pt.life <= 0 || pt.y > this.height + 30) {
        this.petals.splice(i, 1);
      }
    }

    this.sunMotes.forEach((m) => {
      m.x += m.vx;
      m.y += m.vy;
      if (m.x > this.width + 10) m.x = -10;
      if (m.y < -10) m.y = this.height * 0.75;
    });
  }

  evaluateProximity() {
    const p = this.protagonist;
    let bestTarget = null;
    let bestDist = Infinity;

    // Cek jarak ke Hotspot Item yang belum diambil
    for (const hs of this.hotspots) {
      if (hs.collected) continue;
      const d = Math.hypot(hs.wx - p.wx, (hs.depth - p.depth) * 260);
      if (d < 92 && d < bestDist) {
        bestDist = d;
        bestTarget = { type: 'hotspot', id: hs.id, icon: hs.icon, label: hs.label, data: hs };
      }
    }

    // Cek jarak ke Alya Kirana
    const distAlya = Math.hypot(this.heroine.wx - p.wx, (this.heroine.depth - p.depth) * 240);
    if (!bestTarget && distAlya < 125) {
      bestTarget = { type: 'alya', id: 'alya', icon: '💬', label: 'Bicara dengan Alya' };
    }

    const prevKey = this.activeProximityTarget ? `${this.activeProximityTarget.type}:${this.activeProximityTarget.id}` : '';
    const nextKey = bestTarget ? `${bestTarget.type}:${bestTarget.id}` : '';
    if (prevKey !== nextKey) {
      this.activeProximityTarget = bestTarget;
      this.onProximityChange(bestTarget);
    }
  }

  /**
   * ==========================================================================
   * RENDER PIPELINE
   * ==========================================================================
   */
  render() {
    const ctx = this.ctx;
    const w = this.width;
    const h = this.height;

    ctx.clearRect(0, 0, w, h);

    this.renderSkyOfHope(ctx, w, h);
    this.renderCumulusClouds(ctx, w, h);
    this.renderGodRays(ctx, w, h);
    this.renderStaticBlueMountains(ctx, w, h);
    this.renderMeadowHillsAndLandmarks(ctx, w, h);
    this.renderInteractiveFloraAndCharacters(ctx, w, h);
    this.renderFloatingPetalsAndMotes(ctx, w, h);
  }

  getPaletteByTime() {
    if (this.timeOfDay === 'golden') {
      return {
        zenith: '#1a3c73',
        mid: '#4a7bb8',
        low: '#e8a568',
        horizon: '#ffe1a1',
        sunXRatio: 0.75,
        sunYRatio: 0.25,
        sunCore: '#fff8e3',
        sunHalo: 'rgba(255, 198, 105, 0.65)'
      };
    }
    if (this.timeOfDay === 'twilight') {
      return {
        zenith: '#16234d',
        mid: '#464d8c',
        low: '#b86b8f',
        horizon: '#f7b28b',
        sunXRatio: 0.70,
        sunYRatio: 0.34,
        sunCore: '#ffe6c7',
        sunHalo: 'rgba(245, 146, 132, 0.58)'
      };
    }
    if (this.timeOfDay === 'hope') {
      return {
        zenith: '#0f4c91',
        mid: '#2b86d9',
        low: '#82d4fa',
        horizon: '#ffecb8',
        sunXRatio: 0.78,
        sunYRatio: 0.16,
        sunCore: '#ffffff',
        sunHalo: 'rgba(255, 236, 165, 0.75)'
      };
    }
    // Default 'day'
    return {
      zenith: '#104482',
      mid: '#2874c2',
      low: '#6bbef0',
      horizon: this.kepekaanNormalized > 0.55 ? '#ffe7b8' : '#f5e4c8',
      sunXRatio: 0.80,
      sunYRatio: 0.16,
      sunCore: '#fffef7',
      sunHalo: 'rgba(255, 236, 175, 0.58)'
    };
  }

  renderSkyOfHope(ctx, w, h) {
    const horizonY = h * 0.56;
    const pal = this.getPaletteByTime();

    const skyGrad = ctx.createLinearGradient(0, 0, 0, horizonY);
    skyGrad.addColorStop(0.0, pal.zenith);
    skyGrad.addColorStop(0.36, pal.mid);
    skyGrad.addColorStop(0.74, pal.low);
    skyGrad.addColorStop(1.0, pal.horizon);

    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, w, horizonY + 30);

    // Bintang samar saat Senja (Twilight)
    if (this.timeOfDay === 'twilight') {
      ctx.save();
      for (let s = 0; s < 18; s++) {
        const sx = ((s * 97) % 100) * 0.01 * w;
        const sy = ((s * 53) % 100) * 0.0025 * h + 18;
        const twinkle = 0.35 + Math.sin(this.time * 2.5 + s) * 0.25;
        ctx.fillStyle = `rgba(255, 250, 235, ${twinkle})`;
        ctx.beginPath();
        ctx.arc(sx, sy, 1.3, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    const sunX = w * pal.sunXRatio;
    const sunY = h * pal.sunYRatio;
    const outerGlow = ctx.createRadialGradient(sunX, sunY, 8, sunX, sunY, Math.max(w, h) * 0.42);
    outerGlow.addColorStop(0.0, 'rgba(255, 252, 235, 0.92)');
    outerGlow.addColorStop(0.16, pal.sunHalo);
    outerGlow.addColorStop(0.45, 'rgba(255, 200, 110, 0.16)');
    outerGlow.addColorStop(1.0, 'rgba(255, 190, 100, 0.0)');

    ctx.fillStyle = outerGlow;
    ctx.fillRect(0, 0, w, horizonY + 40);

    ctx.save();
    ctx.beginPath();
    ctx.arc(sunX, sunY, 30, 0, Math.PI * 2);
    ctx.fillStyle = pal.sunCore;
    ctx.shadowColor = '#ffd56b';
    ctx.shadowBlur = 40;
    ctx.fill();
    ctx.restore();
  }

  renderCumulusClouds(ctx) {
    const isWarm = this.timeOfDay === 'golden' || this.timeOfDay === 'twilight';
    this.cumulusClouds.forEach((cloud) => {
      ctx.save();
      ctx.translate(cloud.x - this.cameraX * 0.08, cloud.y);
      cloud.puffs.forEach((puff) => {
        const grad = ctx.createRadialGradient(
          puff.dx + puff.r * 0.28,
          puff.dy - puff.r * 0.32,
          puff.r * 0.08,
          puff.dx,
          puff.dy,
          puff.r
        );
        if (puff.tier === 'crest' || puff.tier === 'crown') {
          grad.addColorStop(0.0, isWarm ? '#fff6e5' : '#ffffff');
          grad.addColorStop(0.5, isWarm ? '#ffe2ba' : '#fffaf0');
          grad.addColorStop(0.8, isWarm ? '#d9b5c4' : '#e3eefc');
          grad.addColorStop(1.0, 'rgba(185, 208, 238, 0.0)');
        } else {
          grad.addColorStop(0.0, isWarm ? '#f7dfd4' : '#eef5fc');
          grad.addColorStop(0.6, isWarm ? '#b894b6' : '#a8c2e0');
          grad.addColorStop(1.0, 'rgba(120, 152, 192, 0.0)');
        }
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(puff.dx, puff.dy, puff.r, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.restore();
    });
  }

  renderGodRays(ctx, w, h) {
    const pal = this.getPaletteByTime();
    const sunX = w * pal.sunXRatio;
    const sunY = h * pal.sunYRatio;
    const rayAngles = [-0.9, -0.7, -0.52, -0.34];

    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    rayAngles.forEach((offset, idx) => {
      const shimmer = Math.sin(this.time * 0.7 + idx * 1.4) * 0.025 + 0.075;
      const boost = this.isRunningTogether ? 1.4 : 1.0;
      const grad = ctx.createLinearGradient(sunX, sunY, sunX + offset * w * 0.95, h * 0.88);
      grad.addColorStop(0.0, `rgba(255, 240, 195, ${shimmer * boost})`);
      grad.addColorStop(0.65, `rgba(255, 215, 140, ${shimmer * 0.42 * boost})`);
      grad.addColorStop(1.0, 'rgba(255, 215, 140, 0.0)');

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(sunX, sunY);
      ctx.lineTo(sunX + (offset - 0.07) * w, h * 0.92);
      ctx.lineTo(sunX + (offset + 0.07) * w, h * 0.92);
      ctx.closePath();
      ctx.fill();
    });
    ctx.restore();
  }

  renderStaticBlueMountains(ctx, w, h) {
    const horizonY = h * 0.54;
    this.staticMountainLayers.forEach((layer) => {
      const offsetX = -this.cameraX * layer.parallax;
      const spanW = w * 1.35;
      const grad = ctx.createLinearGradient(0, horizonY - h * 0.35, 0, layer.baseY);
      grad.addColorStop(0.0, layer.colorTop);
      grad.addColorStop(1.0, layer.colorBottom);

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(-60, layer.baseY);
      layer.points.forEach(([px, py]) => {
        ctx.lineTo(offsetX + px * spanW, layer.baseY - py * h);
      });
      ctx.lineTo(w + 60, layer.baseY);
      ctx.closePath();
      ctx.fill();

      if (layer.hasSnow) {
        ctx.save();
        ctx.strokeStyle = layer.snowColor;
        ctx.lineWidth = 2.0;
        ctx.beginPath();
        layer.points.forEach(([px, py], idx) => {
          const x = offsetX + px * spanW;
          const y = layer.baseY - py * h;
          if (idx === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        });
        ctx.stroke();
        ctx.restore();
      }
    });

    const mistGrad = ctx.createLinearGradient(0, horizonY - 40, 0, horizonY + 26);
    const warmBlend = this.kepekaanNormalized;
    const r = Math.round(175 + warmBlend * 80);
    const g = Math.round(210 + warmBlend * 25);
    const b = Math.round(238 - warmBlend * 55);
    mistGrad.addColorStop(0.0, `rgba(${r}, ${g}, ${b}, 0.0)`);
    mistGrad.addColorStop(0.55, `rgba(${r}, ${g}, ${b}, 0.5)`);
    mistGrad.addColorStop(1.0, `rgba(${r}, ${g}, ${b}, 0.0)`);
    ctx.fillStyle = mistGrad;
    ctx.fillRect(0, horizonY - 40, w, 70);
  }

  /**
   * Menggambar Padang Rumput + 4 Landmark Ikonik di Sepanjang Dunia Scrolling
   */
  renderMeadowHillsAndLandmarks(ctx, w, h) {
    const horizonY = h * 0.54;
    const backHillGrad = ctx.createLinearGradient(0, horizonY - 20, 0, h);
    if (this.timeOfDay === 'golden') {
      backHillGrad.addColorStop(0.0, '#a6cf63');
      backHillGrad.addColorStop(0.4, '#5ba148');
      backHillGrad.addColorStop(1.0, '#1f4f2b');
    } else if (this.timeOfDay === 'twilight') {
      backHillGrad.addColorStop(0.0, '#629c6b');
      backHillGrad.addColorStop(0.45, '#356b4a');
      backHillGrad.addColorStop(1.0, '#173828');
    } else {
      backHillGrad.addColorStop(0.0, '#8ad16a');
      backHillGrad.addColorStop(0.38, '#4ea34d');
      backHillGrad.addColorStop(1.0, '#1e5731');
    }

    ctx.fillStyle = backHillGrad;
    ctx.beginPath();
    ctx.moveTo(0, h);
    for (let sx = -20; sx <= w + 24; sx += 22) {
      const wx = sx + this.cameraX;
      ctx.lineTo(sx, this.getMeadowGroundY(wx, 0.0));
    }
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fill();

    // Jalan setapak tanah hangat berliku halus di kedalaman tengah
    ctx.save();
    ctx.strokeStyle = 'rgba(232, 210, 166, 0.28)';
    ctx.lineWidth = 26;
    ctx.lineCap = 'round';
    ctx.beginPath();
    for (let sx = -20; sx <= w + 24; sx += 30) {
      const wx = sx + this.cameraX;
      const py = this.getMeadowGroundY(wx, 0.54) + 3;
      if (sx === -20) ctx.moveTo(sx, py);
      else ctx.lineTo(sx, py);
    }
    ctx.stroke();
    ctx.restore();

    // LANDMARK ZONA 1: Papan Penunjuk Kayu Kaki Bukit (normX = 0.09)
    this.renderWoodenSignpost(ctx, this.worldWidth * 0.09 - this.cameraX, this.getMeadowGroundY(this.worldWidth * 0.09, 0.36));

    // LANDMARK ZONA 2: Pohon Ek Harapan & Bangku Kayu (normX = 0.38)
    this.renderOakTreeAndBench(ctx, this.worldWidth * 0.38 - this.cameraX, this.getMeadowGroundY(this.worldWidth * 0.38, 0.32));

    // LANDMARK ZONA 3: Telaga Cermin Langit (normX = 0.64)
    this.renderSkyMirrorPond(ctx, this.worldWidth * 0.64 - this.cameraX, this.getMeadowGroundY(this.worldWidth * 0.64, 0.44));

    // LANDMARK ZONA 4: Batu Prasasti Puncak Harapan (normX = 0.90)
    this.renderSummitVistaStone(ctx, this.worldWidth * 0.90 - this.cameraX, this.getMeadowGroundY(this.worldWidth * 0.90, 0.38));
  }

  renderWoodenSignpost(ctx, sx, sy) {
    if (sx < -120 || sx > this.width + 120) return;
    ctx.save();
    ctx.translate(sx, sy);
    ctx.fillStyle = '#5c3d28';
    ctx.fillRect(-3, -52, 6, 54);
    ctx.fillStyle = '#7c5338';
    ctx.beginPath();
    ctx.moveTo(-26, -46);
    ctx.lineTo(24, -46);
    ctx.lineTo(32, -38);
    ctx.lineTo(24, -30);
    ctx.lineTo(-26, -30);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#ffe9b8';
    ctx.font = '600 9px sans-serif';
    ctx.fillText('Puncak →', -18, -35);
    ctx.restore();
  }

  renderOakTreeAndBench(ctx, sx, sy) {
    if (sx < -220 || sx > this.width + 220) return;
    ctx.save();
    ctx.translate(sx, sy);

    // Bayangan rimbun pohon
    ctx.fillStyle = 'rgba(16, 48, 24, 0.24)';
    ctx.beginPath();
    ctx.ellipse(6, 8, 92, 16, 0, 0, Math.PI * 2);
    ctx.fill();

    // Batang & dahan pohon ek
    ctx.strokeStyle = '#4e3324';
    ctx.lineWidth = 18;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, 4);
    ctx.quadraticCurveTo(-4, -55, -8, -98);
    ctx.stroke();

    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.moveTo(-5, -72);
    ctx.lineTo(-46, -105);
    ctx.moveTo(-6, -82);
    ctx.lineTo(42, -112);
    ctx.stroke();

    // Kanopi daun berlapis tersinari matahari
    const sway = Math.sin(this.time * 1.4) * 3.5;
    const canopyPuffs = [
      { x: -48 + sway, y: -115, r: 42, c: '#3a8442' },
      { x: 42 + sway, y: -118, r: 44, c: '#489949' },
      { x: -8 + sway, y: -138, r: 54, c: '#5cb352' },
      { x: 18 + sway, y: -146, r: 38, c: '#86d166' }
    ];
    canopyPuffs.forEach((cp) => {
      ctx.fillStyle = cp.c;
      ctx.beginPath();
      ctx.arc(cp.x, cp.y, cp.r, 0, Math.PI * 2);
      ctx.fill();
    });

    // Bangku kayu taman di bawah pohon
    ctx.fillStyle = '#6e4730';
    ctx.fillRect(26, -16, 46, 5);
    ctx.fillRect(26, -25, 46, 4);
    ctx.fillRect(31, -11, 4, 14);
    ctx.fillRect(63, -11, 4, 14);

    ctx.restore();
  }

  renderSkyMirrorPond(ctx, sx, sy) {
    if (sx < -240 || sx > this.width + 240) return;
    ctx.save();
    ctx.translate(sx, sy);

    const pondGrad = ctx.createLinearGradient(0, -24, 0, 24);
    pondGrad.addColorStop(0.0, 'rgba(135, 210, 250, 0.85)');
    pondGrad.addColorStop(0.6, 'rgba(56, 140, 212, 0.88)');
    pondGrad.addColorStop(1.0, 'rgba(34, 92, 158, 0.92)');

    ctx.fillStyle = pondGrad;
    ctx.beginPath();
    ctx.ellipse(0, 0, 128, 22, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = 'rgba(255, 245, 215, 0.48)';
    ctx.lineWidth = 1.6;
    ctx.stroke();

    // Kilau riak air matahari
    for (let r = -2; r <= 2; r++) {
      const rx = r * 34 + Math.sin(this.time * 2 + r) * 8;
      const ry = r * 3;
      ctx.strokeStyle = 'rgba(255, 250, 224, 0.55)';
      ctx.beginPath();
      ctx.moveTo(rx - 14, ry);
      ctx.lineTo(rx + 14, ry);
      ctx.stroke();
    }
    ctx.restore();
  }

  renderSummitVistaStone(ctx, sx, sy) {
    if (sx < -150 || sx > this.width + 150) return;
    ctx.save();
    ctx.translate(sx, sy);
    ctx.fillStyle = '#5c728a';
    ctx.beginPath();
    ctx.moveTo(-24, 4);
    ctx.lineTo(-14, -36);
    ctx.lineTo(8, -44);
    ctx.lineTo(24, -14);
    ctx.lineTo(28, 4);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  /**
   * Depth-Sorted Rendering: Grass -> Back Flowers -> Hotspots & Characters -> Front Flowers
   */
  renderInteractiveFloraAndCharacters(ctx) {
    const viewMinX = this.cameraX - 80;
    const viewMaxX = this.cameraX + this.width + 80;

    // Indikator lingkaran cahaya Tap-to-Move di rumput
    if (this.tapTarget && this.tapTarget.ripple > 0) {
      const tx = this.tapTarget.wx - this.cameraX;
      const ty = this.getMeadowGroundY(this.tapTarget.wx, this.tapTarget.depth);
      ctx.save();
      ctx.strokeStyle = `rgba(255, 232, 160, ${this.tapTarget.ripple * 0.8})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(tx, ty, 22 * (1.3 - this.tapTarget.ripple * 0.5), 7, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // A. Bilah Rumput
    ctx.save();
    for (let i = 0; i < this.grassBlades.length; i++) {
      const g = this.grassBlades[i];
      if (g.x < viewMinX || g.x > viewMaxX) continue;
      const sx = g.x - this.cameraX;
      const tipX = sx + Math.sin(g.angle) * g.height;
      const tipY = g.y - Math.cos(g.angle) * g.height;
      const lightness = Math.round(34 + g.depth * 22 + (g.angle > 0.15 ? 8 : 0));
      ctx.strokeStyle = `hsl(${115 + g.hueOffset}, 55%, ${lightness}%)`;
      ctx.lineWidth = 1.1 + g.depth * 1.1;
      ctx.beginPath();
      ctx.moveTo(sx, g.y);
      ctx.quadraticCurveTo(sx + (tipX - sx) * 0.35, g.y - g.height * 0.55, tipX, tipY);
      ctx.stroke();
    }
    ctx.restore();

    const charSplitDepth = Math.min(this.protagonist.depth, this.heroine.depth);

    // B. Bunga Putih Belakang
    for (let i = 0; i < this.flowers.length; i++) {
      const f = this.flowers[i];
      if (f.x < viewMinX || f.x > viewMaxX) continue;
      if (f.depth < charSplitDepth) {
        this.drawSingleWhiteFlower(ctx, f);
      }
    }

    // C. World Hotspots (Item Kenangan Bercahaya)
    this.renderWorldHotspots(ctx);

    // D. Karakter Diurutkan Berdasarkan Kedalaman 2.5D
    if (this.protagonist.depth <= this.heroine.depth) {
      this.renderProtagonist(ctx);
      this.renderHeroineAlya(ctx);
    } else {
      this.renderHeroineAlya(ctx);
      this.renderProtagonist(ctx);
    }

    // E. Bunga Putih Latar Depan (Membingkai Langkah Kaki)
    for (let i = 0; i < this.flowers.length; i++) {
      const f = this.flowers[i];
      if (f.x < viewMinX || f.x > viewMaxX) continue;
      if (f.depth >= charSplitDepth) {
        this.drawSingleWhiteFlower(ctx, f);
      }
    }
  }

  renderWorldHotspots(ctx) {
    for (const hs of this.hotspots) {
      if (hs.collected) continue;
      const sx = hs.wx - this.cameraX;
      if (sx < -60 || sx > this.width + 60) continue;

      const bob = Math.sin(this.time * 3.1 + hs.normX * 10) * 5;
      const sy = hs.y;

      ctx.save();
      ctx.translate(sx, sy);

      // Cincin kilau di rumput
      const glow = ctx.createRadialGradient(0, -14 + bob, 3, 0, -14 + bob, 26);
      glow.addColorStop(0.0, 'rgba(255, 238, 170, 0.85)');
      glow.addColorStop(1.0, 'rgba(255, 238, 170, 0.0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(0, -14 + bob, 26, 0, Math.PI * 2);
      ctx.fill();

      // Lencana mengambang
      ctx.fillStyle = 'rgba(15, 27, 48, 0.84)';
      ctx.strokeStyle = 'rgba(247, 201, 72, 0.8)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(0, -18 + bob, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.font = '14px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(hs.icon, 0, -17 + bob);
      ctx.restore();
    }
  }

  drawSingleWhiteFlower(ctx, f) {
    const sx = f.x - this.cameraX;
    const tipX = sx + Math.sin(f.angle) * f.stemHeight;
    const tipY = f.y - Math.cos(f.angle) * f.stemHeight;

    ctx.strokeStyle = f.depth > 0.5 ? '#3d8c45' : '#58a856';
    ctx.lineWidth = Math.max(1, 1.35 * f.scale);
    ctx.beginPath();
    ctx.moveTo(sx, f.y);
    ctx.quadraticCurveTo(sx + (tipX - sx) * 0.35, f.y - f.stemHeight * 0.55, tipX, tipY);
    ctx.stroke();

    ctx.save();
    ctx.translate(tipX, tipY);
    ctx.rotate(f.angle * 0.65);

    const r = f.blossomSize;
    ctx.fillStyle = '#ffffff';
    for (let p = 0; p < f.petalCount; p++) {
      const a = (p / f.petalCount) * Math.PI * 2;
      ctx.beginPath();
      ctx.arc(Math.cos(a) * r * 0.72, Math.sin(a) * r * 0.55, r * 0.52, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = '#f7c948';
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.42, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  /**
   * Helper: Menggambar Tungkai 2-Sendi (Hip -> Knee -> Ankle) agar gerakan luwes tidak kaku
   */
  drawTwoBoneLimb(ctx, x0, y0, kneeX, kneeY, footX, footY, width, color, shoeColor = null) {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.lineTo(kneeX, kneeY);
    ctx.lineTo(footX, footY);
    ctx.stroke();

    if (shoeColor) {
      ctx.fillStyle = shoeColor;
      ctx.beginPath();
      ctx.ellipse(footX, footY, width * 0.78, width * 0.48, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  /**
   * Menggambar Protagonis (Raka) dengan Animasi 2-Sendi, Squash-Stretch & Body Lean
   */
  renderProtagonist(ctx) {
    const p = this.protagonist;
    const sx = p.wx - this.cameraX;
    if (sx < -80 || sx > this.width + 80) return;

    const dir = p.facing;
    const moving = p.speedRatio > 0.08;
    const ph = p.gaitPhase;
    const depthScale = 0.84 + p.depth * 0.34;

    const stride = Math.min(1, p.speedRatio);
    const bounce = moving ? Math.abs(Math.sin(ph)) * 5.5 * stride : Math.sin(this.time * 2.5) * 1.4;

    ctx.save();
    ctx.translate(sx, p.y);
    ctx.scale(depthScale, depthScale);

    // Bayangan proporsional terhadap tinggi lompatan
    const shadowScale = Math.max(0.45, 1 - p.jumpZ / 160);
    ctx.fillStyle = 'rgba(15, 45, 24, 0.32)';
    ctx.beginPath();
    ctx.ellipse(0, 2, 18 * shadowScale, 5 * shadowScale, 0, 0, Math.PI * 2);
    ctx.fill();

    // Transformasi lompat, squash & kemiringan badan
    ctx.translate(0, -p.jumpZ - bounce);
    ctx.scale(2 - p.squash, p.squash);
    ctx.rotate(p.lean);

    // Kinematika 2-Sendi Kaki Belakang & Kaki Depan
    for (const side of [-1, 1]) {
      const legPhase = ph + (side === -1 ? Math.PI : 0);
      const swing = moving ? Math.sin(legPhase) * 14 * stride : side * 2.5;
      const lift = moving ? Math.max(0, -Math.cos(legPhase)) * 9 * stride : 0;
      const jumpBend = p.jumpZ > 4 ? 7 : 0;

      const hipX = side * 3;
      const hipY = -36;
      const kneeX = hipX + swing * 0.55 + dir * (3.5 + jumpBend * 0.5);
      const kneeY = -19 - lift * 0.45 - jumpBend * 0.4;
      const footX = hipX + swing - dir * (lift * 0.25);
      const footY = -3 - lift - jumpBend * 0.3;

      this.drawTwoBoneLimb(
        ctx,
        hipX,
        hipY,
        kneeX,
        kneeY,
        footX,
        footY,
        6.2,
        side === -1 ? '#17253d' : '#223556',
        '#2c1f19'
      );
    }

    // Lengan Belakang (2-Sendi)
    const backArmSwing = moving ? Math.sin(ph) * 13 * stride : Math.sin(this.time * 2.2) * 2;
    this.drawTwoBoneLimb(
      ctx,
      -dir * 3,
      -68,
      -dir * 2 + backArmSwing * 0.5,
      -55,
      backArmSwing,
      -44,
      5.0,
      '#e3e8ef'
    );

    // Torso Kemeja Linen Putih
    ctx.fillStyle = '#f8f9fa';
    ctx.beginPath();
    ctx.roundRect(-11.5, -74, 23, 40, 8);
    ctx.fill();

    // Syal Biru Langit dengan Spring Lag
    const scarfTipX = p.scarfLag - dir * 10 + Math.sin(this.time * 5 + ph) * 4.5;
    ctx.strokeStyle = '#3889d6';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, -72);
    ctx.quadraticCurveTo(scarfTipX * 0.55, -67, scarfTipX, -56);
    ctx.stroke();

    // Lengan Depan (2-Sendi; terulur saat berlari bersama Alya)
    if (this.isRunningTogether) {
      this.drawTwoBoneLimb(ctx, dir * 3, -68, dir * 11, -60, dir * 20, -55 + Math.sin(ph) * 3, 5.2, '#ffffff');
    } else {
      const frontArmSwing = moving ? -Math.sin(ph) * 14 * stride : -Math.sin(this.time * 2.2) * 2;
      this.drawTwoBoneLimb(
        ctx,
        dir * 2,
        -68,
        dir * 4 + frontArmSwing * 0.45,
        -55,
        frontArmSwing + dir * 2,
        -43,
        5.2,
        '#ffffff'
      );
    }

    // Kepala & Wajah
    ctx.fillStyle = '#ffe0c8';
    ctx.beginPath();
    ctx.arc(0, -86, 11.5, 0, Math.PI * 2);
    ctx.fill();

    // Mata menghadap arah jalan
    ctx.fillStyle = '#1b2436';
    ctx.beginPath();
    ctx.arc(dir * 5.2, -85.5, 1.5, 0, Math.PI * 2);
    ctx.fill();

    // Rambut Hitam Bertekstur
    ctx.fillStyle = '#1a2336';
    ctx.beginPath();
    ctx.arc(-1.5 * dir, -89.5, 12.2, Math.PI * 0.8, Math.PI * 2.18);
    ctx.fill();

    ctx.restore();
  }

  /**
   * Menggambar Karakter Tsundere (Alya Kirana) dengan Animasi 2-Sendi, Mahkota Bunga & Balon Emosi
   */
  renderHeroineAlya(ctx) {
    const h = this.heroine;
    const sx = h.wx - this.cameraX;
    if (sx < -100 || sx > this.width + 100) return;

    const dir = h.facing;
    const moving = h.speedRatio > 0.06;
    const ph = h.gaitPhase;
    const depthScale = 0.84 + h.depth * 0.34;
    const stride = Math.min(1, h.speedRatio);
    const bounce = moving ? Math.abs(Math.sin(ph)) * 5.8 * stride : Math.sin(this.time * 2.6 + 1) * 1.5;

    ctx.save();
    ctx.translate(sx, h.y);
    ctx.scale(depthScale, depthScale);

    // Aura hangat saat Kepekaan tinggi
    if (this.kepekaanNormalized >= 0.7 || this.isRunningTogether) {
      const aura = ctx.createRadialGradient(0, -56, 8, 0, -56, 56);
      aura.addColorStop(0.0, 'rgba(255, 236, 170, 0.36)');
      aura.addColorStop(1.0, 'rgba(255, 236, 170, 0.0)');
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(0, -56, 56, 0, Math.PI * 2);
      ctx.fill();
    }

    // Bayangan tanah
    ctx.fillStyle = 'rgba(15, 45, 24, 0.30)';
    ctx.beginPath();
    ctx.ellipse(0, 2, 17, 4.8, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.translate(0, -h.jumpZ - bounce);
    ctx.rotate(h.lean);

    // Rambut Panjang Chestnut Melambai (Secondary Physics)
    const hairFlow = h.hairLag - dir * 8 + Math.sin(this.time * 3.6 + ph) * 6;
    ctx.fillStyle = '#6e352c';
    ctx.beginPath();
    ctx.moveTo(-8, -86);
    ctx.quadraticCurveTo(hairFlow * 0.8, -66, hairFlow * 1.4, -39);
    ctx.quadraticCurveTo(hairFlow * 0.5, -43, 8, -82);
    ctx.closePath();
    ctx.fill();

    // Kaki 2-Sendi Alya + Sepatu Mary-Jane
    for (const side of [-1, 1]) {
      const legPhase = ph + (side === -1 ? Math.PI : 0);
      const swing = moving ? Math.sin(legPhase) * 12.5 * stride : side * 2;
      const lift = moving ? Math.max(0, -Math.cos(legPhase)) * 8 * stride : 0;
      const hipX = side * 3;
      const kneeX = hipX + swing * 0.5 + dir * 2.5;
      const kneeY = -17 - lift * 0.4;
      const footX = hipX + swing;
      const footY = -3 - lift;
      this.drawTwoBoneLimb(ctx, hipX, -31, kneeX, kneeY, footX, footY, 4.8, '#ffd9c0', '#5c342e');
    }

    // Gaun Musim Panas Putih Gading yang Melambai
    const skirtSway = h.hairLag * 0.55 + Math.sin(this.time * 3.2 + ph) * 4.5;
    const dressGrad = ctx.createLinearGradient(0, -72, 0, -22);
    dressGrad.addColorStop(0.0, '#fffdf9');
    dressGrad.addColorStop(1.0, '#f2e8d5');
    ctx.fillStyle = dressGrad;
    ctx.beginPath();
    ctx.moveTo(-9, -70);
    ctx.lineTo(9, -70);
    ctx.lineTo(17 + skirtSway, -23);
    ctx.quadraticCurveTo(skirtSway * 0.5, -18, -16 + skirtSway * 0.4, -23);
    ctx.closePath();
    ctx.fill();

    // Cardigan Biru Langit
    ctx.fillStyle = '#5b9bd5';
    ctx.beginPath();
    ctx.roundRect(-10, -71, 20, 22, 6);
    ctx.fill();

    // Lengan 2-Sendi sesuai Pose Tsundere
    if (this.isRunningTogether || h.pose === 'open_joy') {
      this.drawTwoBoneLimb(ctx, -5, -65, -12, -70, -18, -75 + Math.sin(ph) * 4, 4.3, '#ffd9c0');
      this.drawTwoBoneLimb(ctx, 5, -65, 12, -60, 19, -55 - Math.sin(ph) * 4, 4.3, '#ffd9c0');
    } else if (h.pose === 'crossed_away' && !moving) {
      this.drawTwoBoneLimb(ctx, -7, -65, -9, -56, 6, -57, 4.3, '#ffd9c0');
      this.drawTwoBoneLimb(ctx, 7, -65, 9, -56, -6, -57, 4.3, '#ffd9c0');
    } else if (moving) {
      const armSw = -Math.sin(ph) * 11 * stride;
      this.drawTwoBoneLimb(ctx, 0, -65, dir * 3 + armSw * 0.4, -55, armSw + dir * 2, -45, 4.3, '#ffd9c0');
    } else {
      // Pose malu memegang pita dada
      this.drawTwoBoneLimb(ctx, 3 * dir, -65, 8 * dir, -57, 3 * dir, -59, 4.3, '#ffd9c0');
    }

    // Kepala & Wajah
    ctx.fillStyle = '#ffe2cc';
    ctx.beginPath();
    ctx.arc(0, -83, 11, 0, Math.PI * 2);
    ctx.fill();

    // Mata (berkedip alami) & Rona Pipi
    ctx.fillStyle = 'rgba(235, 110, 130, 0.58)';
    ctx.beginPath();
    ctx.arc(dir * 4.5, -81, 3.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#263850';
    if (h.isBlinking) {
      ctx.fillRect(dir * 3.5, -84, 3.2, 1.1);
    } else {
      ctx.beginPath();
      ctx.arc(dir * 5, -83.8, 1.5, 0, Math.PI * 2);
      ctx.fill();
    }

    // Poni Rambut & Pita Putih
    ctx.fillStyle = '#7a3b32';
    ctx.beginPath();
    ctx.arc(0, -86, 11.5, Math.PI * 0.9, Math.PI * 2.1);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.moveTo(-5, -93);
    ctx.lineTo(-13, -98);
    ctx.lineTo(-11, -89);
    ctx.closePath();
    ctx.fill();

    // Mahkota Bunga Putih (Jika sudah dirangkai pemain!)
    if (this.hasFlowerCrown) {
      const crownOffsets = [-7, -2.5, 2.5, 7];
      crownOffsets.forEach((cx, idx) => {
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(cx, -93.5 - (idx % 2) * 1.2, 2.6, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#f7c948';
        ctx.beginPath();
        ctx.arc(cx, -93.5 - (idx % 2) * 1.2, 1.1, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    // Balon Dialog / Emosi Ambient di Atas Kepala Alya
    if (h.ambientBubble) {
      this.renderAmbientBubble(ctx, h.ambientBubble);
    }

    ctx.restore();
  }

  renderAmbientBubble(ctx, text) {
    ctx.save();
    ctx.font = '600 11px sans-serif';
    const padX = 10;
    const textW = Math.min(185, ctx.measureText(text).width + padX * 2);
    const boxH = 24;
    const by = -126 + Math.sin(this.time * 4) * 2;

    ctx.fillStyle = 'rgba(15, 26, 46, 0.88)';
    ctx.strokeStyle = 'rgba(247, 201, 72, 0.75)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.roundRect(-textW / 2, by, textW, boxH, 12);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#fff6de';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, 0, by + boxH / 2 + 0.5, textW - 12);
    ctx.restore();
  }

  renderFloatingPetalsAndMotes(ctx) {
    ctx.save();
    this.sunMotes.forEach((m) => {
      const pulse = Math.sin(this.time * 2 + m.phase) * 0.2 + 0.8;
      ctx.fillStyle = `rgba(255, 244, 195, ${m.alpha * pulse})`;
      ctx.beginPath();
      ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
      ctx.fill();
    });

    this.petals.forEach((pt) => {
      const sx = pt.wx - this.cameraX;
      if (sx < -30 || sx > this.width + 30) return;
      ctx.save();
      ctx.translate(sx, pt.y);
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
