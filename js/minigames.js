/**
 * ============================================================================
 * PORTRAIT TOUCH MINI-GAMES ENGINE (CHRONIC ROMANTIC)
 * ============================================================================
 * Menyediakan 3 momen interaktif singkat yang nyaman dimainkan satu jempol:
 * 1. 'handkerchief_wind' : Menangkap saputangan bordir Alya yang tertiup angin
 * 2. 'floral_crown'      : Merangkai 5 bunga putih mekar menjadi Mahkota Bunga
 * 3. 'heartbeat_hold'    : Menyelaraskan detak keberanian untuk meraih tangan Alya
 */

class PortraitMiniGames {
  constructor(audio, triggerHaptic) {
    this.audio = audio;
    this.haptic = triggerHaptic || (() => {});

    this.elOverlay = document.getElementById('minigame-overlay');
    this.elBadge = document.getElementById('minigame-badge');
    this.elTitle = document.getElementById('minigame-title');
    this.elDesc = document.getElementById('minigame-desc');
    this.elStage = document.getElementById('minigame-stage');
    this.elStatus = document.getElementById('minigame-status');

    this.activeTimer = null;
    this.activeRaf = null;
  }

  cleanup() {
    if (this.activeTimer) {
      clearInterval(this.activeTimer);
      this.activeTimer = null;
    }
    if (this.activeRaf) {
      cancelAnimationFrame(this.activeRaf);
      this.activeRaf = null;
    }
    this.elStage.innerHTML = '';
  }

  start(type, onComplete) {
    this.cleanup();
    this.elOverlay.classList.remove('hidden');

    if (type === 'handkerchief_wind') {
      this.runHandkerchiefGame(onComplete);
    } else if (type === 'floral_crown') {
      this.runFloralCrownGame(onComplete);
    } else {
      this.runHeartbeatGame(onComplete);
    }
  }

  finish(result, onComplete) {
    this.cleanup();
    setTimeout(() => {
      this.elOverlay.classList.add('hidden');
      if (onComplete) onComplete(result);
    }, 550);
  }

  /**
   * MINI-GAME 1: Menangkap Saputangan Alya di Angin Bukit
   */
  runHandkerchiefGame(onComplete) {
    this.elBadge.textContent = 'MOMEN INTERAKTIF I · ANGIN BUKIT';
    this.elTitle.textContent = 'Tangkap Saputangan Alya!';
    this.elDesc.textContent = 'Angin kencang menerbangkan saputangan bordir Alya. Tap saputangan itu 3 kali sebelum terbawa ke telaga!';

    let catches = 0;
    const goal = 3;
    let timeLeft = 9.0;
    this.elStatus.textContent = `Tertangkap: 0 / ${goal} · Waktu: ${timeLeft.toFixed(1)}d`;

    const item = document.createElement('button');
    item.type = 'button';
    item.className = 'mg-target-item';
    item.textContent = '🧣';
    this.elStage.appendChild(item);

    let px = 50;
    let py = 50;
    let vx = 38;
    let vy = 29;
    let lastTs = performance.now();
    let done = false;

    const relocateBoost = () => {
      px = 20 + Math.random() * 60;
      py = 22 + Math.random() * 56;
      vx = (Math.random() > 0.5 ? 1 : -1) * (42 + catches * 14);
      vy = (Math.random() > 0.5 ? 1 : -1) * (34 + catches * 12);
    };

    item.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      if (done) return;
      catches++;
      this.haptic(22);
      if (this.audio) this.audio.playCollectChime();
      this.elStatus.textContent = `Tertangkap: ${catches} / ${goal} ✦`;

      if (catches >= goal) {
        done = true;
        this.elStatus.textContent = '✦ Berhasil! Saputangan bordir Alya selamat di tanganmu.';
        this.finish({ success: true, kepekaanBonus: 12, itemUnlocked: 'saputangan_bordir' }, onComplete);
      } else {
        relocateBoost();
      }
    });

    const step = (now) => {
      if (done) return;
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      timeLeft = Math.max(0, timeLeft - dt);

      px += vx * dt;
      py += (vy + Math.sin(now * 0.006) * 16) * dt;
      if (px < 15 || px > 85) vx *= -1;
      if (py < 18 || py > 82) vy *= -1;
      px = Math.max(14, Math.min(86, px));
      py = Math.max(17, Math.min(83, py));

      item.style.left = `${px}%`;
      item.style.top = `${py}%`;
      this.elStatus.textContent = `Tertangkap: ${catches} / ${goal} · Waktu: ${timeLeft.toFixed(1)}d`;

      if (timeLeft <= 0) {
        done = true;
        this.elStatus.textContent = 'Saputangan tersangkut di tepi rumput—kau tetap berhasil mengambilnya dengan terengah!';
        this.finish({ success: false, kepekaanBonus: 5, itemUnlocked: 'saputangan_bordir' }, onComplete);
        return;
      }
      this.activeRaf = requestAnimationFrame(step);
    };
    this.activeRaf = requestAnimationFrame(step);
  }

  /**
   * MINI-GAME 2: Merangkai Mahkota Bunga Putih (Membuka Secret Ending Nietzsche Zarathustra)
   */
  runFloralCrownGame(onComplete) {
    this.elBadge.textContent = 'MOMEN INTERAKTIF II · KERAJINAN HATI';
    this.elTitle.textContent = 'Rangkai Mahkota Bunga Putih';
    this.elDesc.textContent = 'Sentuh 5 kuntum bunga putih yang mekar berkilau untuk merangkainya menjadi mahkota bagi Alya.';

    const totalNeeded = 5;
    let woven = 0;
    this.elStatus.textContent = `Kuntum Terjalin: 0 / ${totalNeeded}`;

    // Lingkaran jalinan mahkota di tengah panggung
    const wreath = document.createElement('div');
    wreath.style.cssText = `
      position:absolute; left:50%; top:50%; width:136px; height:136px;
      transform:translate(-50%,-50%); border-radius:50%;
      border:3px dashed rgba(154, 224, 132, 0.72);
      box-shadow: inset 0 0 22px rgba(255, 240, 175, 0.2);
      pointer-events:none;
    `;
    this.elStage.appendChild(wreath);

    const ringAngles = [-90, -18, 54, 126, 198];

    const spawnBlossom = (idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'mg-target-item';
      btn.textContent = '🌼';
      const bx = 18 + ((idx * 29 + 13) % 64);
      const by = 20 + ((idx * 37 + 19) % 60);
      btn.style.left = `${bx}%`;
      btn.style.top = `${by}%`;

      btn.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        if (btn.dataset.woven) return;
        btn.dataset.woven = '1';
        this.haptic(20);
        if (this.audio) this.audio.playCollectChime();

        // Pindahkan bunga dengan mulus ke posisi lingkaran mahkota
        const angleRad = (ringAngles[woven] * Math.PI) / 180;
        const targetX = 50 + Math.cos(angleRad) * 24;
        const targetY = 50 + Math.sin(angleRad) * 26;
        btn.style.transition = 'left 0.35s ease, top 0.35s ease, transform 0.35s ease';
        btn.style.left = `${targetX}%`;
        btn.style.top = `${targetY}%`;
        btn.style.transform = 'scale(0.78)';

        woven++;
        this.elStatus.textContent = `Kuntum Terjalin: ${woven} / ${totalNeeded} ✦`;

        if (woven >= totalNeeded) {
          this.elStatus.textContent = '✦ Mahkota Bunga Putih selesai dirangkai!';
          this.finish({ success: true, kepekaanBonus: 15, crownCrafted: true }, onComplete);
        } else {
          spawnBlossom(woven + 2);
        }
      });

      this.elStage.appendChild(btn);
    };

    // Munculkan 2 bunga awal sekaligus agar responsif
    spawnBlossom(0);
    spawnBlossom(1);
  }

  /**
   * MINI-GAME 3: Detak Keberanian — Genggam Tangan Alya di Senja Bukit
   */
  runHeartbeatGame(onComplete) {
    this.elBadge.textContent = 'MOMEN INTERAKTIF III · DETAK KEBERANIAN';
    this.elTitle.textContent = 'Raih Tangan Alya';
    this.elDesc.textContent = 'Tekan tombol 💗 tepat saat cincin emas masuk ke lingkaran hijau detak hatinya (2 kali).';

    const wrap = document.createElement('div');
    wrap.className = 'mg-heartbeat-wrap';
    wrap.innerHTML = `
      <div class="mg-ring-outer">
        <div class="mg-ring-sweetspot"></div>
        <div id="mg-pulse-ring" class="mg-ring-shrinking" style="width:146px;height:146px;"></div>
        <button id="mg-heart-trigger" type="button" class="mg-heart-btn" aria-label="Genggam Tangan">💗</button>
      </div>
    `;
    this.elStage.appendChild(wrap);

    const pulseRing = wrap.querySelector('#mg-pulse-ring');
    const heartBtn = wrap.querySelector('#mg-heart-trigger');

    let hits = 0;
    let attempts = 0;
    let ringSize = 148;
    let done = false;
    let lastTs = performance.now();
    this.elStatus.textContent = 'Selaraskan Detak: 0 / 2';

    heartBtn.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      if (done) return;
      attempts++;
      // Sweetspot size around 88px (accept 66px .. 108px generously for comfortable mobile feel)
      if (ringSize >= 64 && ringSize <= 110) {
        hits++;
        this.haptic(30);
        if (this.audio) this.audio.playChoiceChime(20);
        this.elStatus.textContent = `✦ Selaras Sempurna! (${hits} / 2)`;
        ringSize = 150;
        if (hits >= 2) {
          done = true;
          this.elStatus.textContent = '✦ Jemari Alya menggenggam balik tanganmu erat-erat!';
          this.finish({ success: true, kepekaanBonus: 16 }, onComplete);
        }
      } else {
        this.haptic(12);
        if (this.audio) this.audio.playChoiceChime(5);
        this.elStatus.textContent = 'Terlalu cepat/lambat—rasakan iramanya sekali lagi!';
        ringSize = 150;
        if (attempts >= 5) {
          done = true;
          this.elStatus.textContent = 'Meski tanganmu gemetar, kau tetap menggenggam jemarinya.';
          this.finish({ success: false, kepekaanBonus: 8 }, onComplete);
        }
      }
    });

    const step = (now) => {
      if (done) return;
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      ringSize -= 78 * dt;
      if (ringSize < 44) {
        ringSize = 150;
      }
      pulseRing.style.width = `${ringSize}px`;
      pulseRing.style.height = `${ringSize}px`;
      this.activeRaf = requestAnimationFrame(step);
    };
    this.activeRaf = requestAnimationFrame(step);
  }
}

window.PortraitMiniGames = PortraitMiniGames;
