/**
 * ============================================================================
 * MAIN CONTROLLER: CHRONIC ROMANTIC — DI BAWAH LANGIT HARAPAN
 * ============================================================================
 * Mengintegrasikan:
 * - MeadowWorld (HTML5 Canvas: Langit Harapan, Awan Kumulus, Pegunungan Biru Statis,
 *   Hamparan Bunga Putih Interaktif, Animasi Karakter)
 * - AudioEngine (Web Audio API: Musik Kontemplatif & Musik Ceria saat Resolusi)
 * - Tsundere Narrative Engine (Array Dialog Tsun/Dere, Variabel Kepekaan,
 *   Lensa Subteks Isyarat Hati, dan Transisi Halus Adegan Berlari Bersama)
 */

class ChronicRomanticGame {
  constructor() {
    this.canvas = document.getElementById('world-canvas');
    this.audio = new window.AudioEngine();

    this.world = new window.MeadowWorld(this.canvas, (speedRatio) => {
      this.audio.playFlowerRustle(speedRatio);
    });

    // Core Narrative Variables
    this.kepekaan = 35; // Ambang kemenangan naratif: >= 70
    this.victoryThreshold = 70;
    this.currentNodeIndex = 0;
    this.awaitingNextNode = false;
    this.isResolutionMode = false;
    this.resolutionStep = 0;
    this.narrativeLog = [];

    this.cacheDOM();
    this.bindEvents();
    this.loadDialogueNode(0);
    this.startLoop();
  }

  cacheDOM() {
    this.elChapterSubtitle = document.getElementById('chapter-subtitle');
    this.elKepekaanVal = document.getElementById('kepekaan-value');
    this.elKepekaanFill = document.getElementById('kepekaan-fill');
    this.elDistanceVal = document.getElementById('distance-value');
    this.elDistanceFill = document.getElementById('distance-fill');
    this.elMoodLabel = document.getElementById('mood-label');
    this.elMoodDot = document.getElementById('mood-dot');

    this.elPortraitContainer = document.getElementById('portrait-svg-container');
    this.elPortraitMoodTag = document.getElementById('portrait-mood-tag');
    this.elSpeakerName = document.getElementById('speaker-name');
    this.elSpeakerRole = document.getElementById('speaker-role');
    this.elPoeticNarration = document.getElementById('poetic-narration');
    this.elSpokenDialogue = document.getElementById('spoken-dialogue');
    this.elReactionFeedback = document.getElementById('reaction-feedback');
    this.elChoicesContainer = document.getElementById('choices-container');
    this.elNextActionRow = document.getElementById('next-action-row');
    this.elNextBtn = document.getElementById('next-scene-btn');

    this.elSubtextBox = document.getElementById('subtext-lens-box');
    this.elSubtextClue = document.getElementById('subtext-dere-clue');
    this.elLensBtn = document.getElementById('toggle-lens-btn');

    this.elStageBottom = document.getElementById('vn-stage-bottom');
    this.elTransitionBloom = document.getElementById('transition-bloom');

    this.elBtnAudio = document.getElementById('btn-audio-toggle');
    this.elBtnMeadowView = document.getElementById('btn-meadow-view');
    this.elBtnInstantResolution = document.getElementById('btn-instant-resolution');
    this.elBtnLog = document.getElementById('btn-open-log');
    this.elBtnReset = document.getElementById('btn-reset-story');

    this.elModalLog = document.getElementById('modal-log');
    this.elModalLogBody = document.getElementById('modal-log-body');
    this.elBtnCloseLog = document.getElementById('btn-close-log');
  }

  bindEvents() {
    // Inisialisasi audio pada interaksi pertama (termasuk sentuhan layar Android)
    const unlockAudio = () => {
      this.audio.init();
      window.removeEventListener('pointerdown', unlockAudio);
      window.removeEventListener('touchstart', unlockAudio);
      window.removeEventListener('keydown', unlockAudio);
    };
    window.addEventListener('pointerdown', unlockAudio, { passive: true });
    window.addEventListener('touchstart', unlockAudio, { passive: true });
    window.addEventListener('keydown', unlockAudio);

    // Lensa Subteks ("Baca Isyarat Hati")
    this.elLensBtn.addEventListener('click', () => {
      this.audio.playLensChime();
      this.elSubtextBox.classList.toggle('visible');
    });

    // Tombol Lanjut Babak Berikutnya
    this.elNextBtn.addEventListener('click', () => {
      this.handleNextStep();
    });

    // Tombol Audio Mute/Unmute
    this.elBtnAudio.addEventListener('click', () => {
      const muted = this.audio.toggleMute();
      this.elBtnAudio.textContent = muted ? 'Suara: Mati' : 'Suara: Aktif';
    });

    // Mode Eksplorasi Padang Bunga (Sembunyikan/Tampilkan Kotak Dialog)
    this.elBtnMeadowView.addEventListener('click', () => {
      const minimized = this.elStageBottom.classList.toggle('minimized');
      this.elBtnMeadowView.classList.toggle('active-mode', minimized);
      this.elBtnMeadowView.textContent = minimized ? 'Tampilkan Dialog' : 'Eksplorasi Padang Bunga';
    });

    // Tombol Demo Langsung Adegan Resolusi Berlari Bersama
    this.elBtnInstantResolution.addEventListener('click', () => {
      this.kepekaan = Math.max(this.kepekaan, 92);
      this.updateTelemetryUI('DERE_TULUS', 'Ketulusan Penuh (100% Dere)', '#4cd137');
      this.triggerResolutionVictory();
    });

    // Modal Log Narasi
    this.elBtnLog.addEventListener('click', () => {
      this.renderNarrativeLogModal();
      this.elModalLog.classList.add('visible');
    });

    this.elBtnCloseLog.addEventListener('click', () => {
      this.elModalLog.classList.remove('visible');
    });

    this.elModalLog.addEventListener('click', (e) => {
      if (e.target === this.elModalLog) {
        this.elModalLog.classList.remove('visible');
      }
    });

    // Tombol Ulangi Kisah
    this.elBtnReset.addEventListener('click', () => {
      this.resetGame();
    });
  }

  /**
   * Memuat node dialog dari TSUNDERE_DIALOGUE_ARRAY
   */
  loadDialogueNode(index) {
    const node = window.TSUNDERE_DIALOGUE_ARRAY[index];
    if (!node) return;

    this.currentNodeIndex = index;
    this.awaitingNextNode = false;
    this.isResolutionMode = false;

    this.elChapterSubtitle.textContent = node.chapter;
    this.elSpeakerName.textContent = 'Alya Kirana';
    this.elSpeakerRole.textContent = 'Pasangan Tsundere · Di Padang Bunga Putih';

    this.elPoeticNarration.textContent = node.poeticNarration;
    this.elSpokenDialogue.innerHTML = `
      <span>${node.tsunSurface}</span>
      <div style="margin-top:6px; font-size:0.83rem; color:#ffe099; font-style:italic;">
        ✦ Tindakan Tersembunyi: ${node.dereHiddenCues}
      </div>
    `;

    this.elSubtextClue.textContent = node.subtextHint;
    this.elSubtextBox.classList.remove('visible');
    this.elLensBtn.style.display = 'inline-flex';

    this.elReactionFeedback.classList.remove('visible');
    this.elNextActionRow.classList.remove('visible');

    // Update potret ekspresi Alya & status mood
    this.updatePortrait(node.portraitExpression, node.moodState);
    this.updateTelemetryUI(node.moodState, node.moodLabel, node.moodColor);

    // Render pilihan respons pemain
    this.elChoicesContainer.innerHTML = '';
    node.choices.forEach((choice, cIdx) => {
      const btn = document.createElement('button');
      btn.className = 'choice-btn';
      btn.id = `choice-btn-${index}-${cIdx}`;
      btn.innerHTML = `
        <span class="choice-tone-tag">${choice.tone}</span>
        <span>${choice.text}</span>
      `;
      btn.addEventListener('click', () => this.selectChoice(node, choice));
      this.elChoicesContainer.appendChild(btn);
    });

    this.world.syncNarrativeState({
      kepekaan: this.kepekaan,
      moodState: node.moodState,
      isRunningTogether: false
    });
  }

  /**
   * Memproses pilihan pemain, memperbarui variabel Kepekaan, dan menampilkan reaksi Tsundere
   */
  selectChoice(node, choice) {
    if (this.awaitingNextNode) return;
    this.awaitingNextNode = true;

    // Update variabel Kepekaan (0 - 100)
    this.kepekaan = Math.max(5, Math.min(100, this.kepekaan + choice.kepekaanDelta));
    this.audio.playChoiceChime(choice.kepekaanDelta);

    // Catat ke dalam log narasi
    this.narrativeLog.push({
      chapter: node.chapter,
      alyaLine: node.tsunSurface,
      playerChoice: choice.text,
      alyaReaction: choice.alyaReaction,
      delta: choice.kepekaanDelta
    });

    // Update potret & mood reaksi
    const newMoodLabel =
      choice.kepekaanDelta >= 18
        ? 'Dere Terbuka (+Kepekaan Tinggi)'
        : choice.kepekaanDelta > 0
        ? 'Fluktuatif Melunak (+Kepekaan)'
        : 'Tsun Menguat (Jarak Bertambah)';
    const newColor =
      choice.kepekaanDelta >= 18 ? '#4cd137' : choice.kepekaanDelta > 0 ? '#f5b041' : '#e87a90';

    this.updatePortrait(choice.reactionExpression, choice.reactionMood);
    this.updateTelemetryUI(choice.reactionMood, newMoodLabel, newColor);

    // Tampilkan respons Alya & narasi puitis
    this.elSpokenDialogue.textContent = choice.alyaReaction;
    const sign = choice.kepekaanDelta >= 0 ? `+${choice.kepekaanDelta}` : `${choice.kepekaanDelta}`;
    this.elReactionFeedback.innerHTML = `
      <strong>[Kepekaan ${sign}%]</strong> ${choice.narratorFeedback}
    `;
    this.elReactionFeedback.classList.add('visible');

    // Bersihkan tombol pilihan & tampilkan tombol lanjut
    this.elChoicesContainer.innerHTML = '';
    this.elNextActionRow.classList.add('visible');

    const isLastNode = this.currentNodeIndex >= window.TSUNDERE_DIALOGUE_ARRAY.length - 1;
    if (isLastNode) {
      this.elNextBtn.textContent =
        this.kepekaan >= this.victoryThreshold
          ? 'Buka Resolusi: Berlari Bersama di Padang Bunga ✦'
          : 'Lihat Resolusi Perasaan Alya →';
    } else {
      this.elNextBtn.textContent = 'Melangkah ke Babak Berikutnya →';
    }

    // Jika kepekaan naik tinggi, terbangkan kelopak bunga putih di sekitar Alya
    if (choice.kepekaanDelta >= 15) {
      this.world.spawnCelebrationPetals(18, this.world.heroine.x * this.world.width, this.world.heroine.y - 40);
    }

    this.world.syncNarrativeState({
      kepekaan: this.kepekaan,
      moodState: choice.reactionMood,
      isRunningTogether: false
    });
  }

  handleNextStep() {
    if (this.isResolutionMode) {
      const victoryScenes = window.RESOLUTION_SCENES.victory;
      if (this.resolutionStep < victoryScenes.length - 1) {
        this.resolutionStep++;
        this.renderVictoryResolutionStep(this.resolutionStep);
      } else {
        // Mode Epilog Interaktif: Berlari Bebas Bersama di Padang Bunga
        this.world.spawnCelebrationPetals(45);
        this.elReactionFeedback.innerHTML =
          '✦ <strong>Kemenangan Naratif Tercapai:</strong> Gunakan tombol <strong>A / D</strong>, <strong>Panah Kiri / Kanan</strong>, atau <strong>Klik Padang Rumput</strong> untuk terus berlari bersama Alya menyibak hamparan bunga putih!';
        this.elReactionFeedback.classList.add('visible');
      }
      return;
    }

    const nextIdx = this.currentNodeIndex + 1;
    if (nextIdx < window.TSUNDERE_DIALOGUE_ARRAY.length) {
      this.loadDialogueNode(nextIdx);
    } else {
      // Evaluasi variabel Kepekaan untuk membuka Resolusi
      if (this.kepekaan >= this.victoryThreshold) {
        this.triggerResolutionVictory();
      } else {
        this.triggerBittersweetReflection();
      }
    }
  }

  /**
   * SKENARIO AKHIR: RESOLUSI & KEMENANGAN NARATIF
   * Mengaktifkan transisi halus, musik ceria, dan adegan berlari bersama di padang bunga
   */
  triggerResolutionVictory() {
    this.isResolutionMode = true;
    this.resolutionStep = 0;

    // 1. Aktifkan Animasi Transisi Cahaya Halus
    this.elTransitionBloom.classList.add('active');

    // 2. Aktifkan Musik Ceria Prosedural
    this.audio.setMusicMode('cheerful');

    setTimeout(() => {
      // 3. Aktifkan Adegan Berlari Bersama di Padang Bunga Interaktif
      this.world.syncNarrativeState({
        kepekaan: this.kepekaan,
        moodState: 'DERE_TULUS',
        isRunningTogether: true
      });
      this.world.spawnCelebrationPetals(80);

      this.updateTelemetryUI('DERE_TULUS', 'Dere Tulus · Berlari Bersama', '#4cd137');
      this.renderVictoryResolutionStep(0);

      setTimeout(() => {
        this.elTransitionBloom.classList.remove('active');
      }, 650);
    }, 600);
  }

  renderVictoryResolutionStep(stepIdx) {
    const scene = window.RESOLUTION_SCENES.victory[stepIdx];
    if (!scene) return;

    this.elChapterSubtitle.textContent = scene.chapter;
    this.elSpeakerName.textContent = scene.speaker;
    this.elSpeakerRole.textContent = 'Kemenangan Naratif · Ketulusan di Padang Rumput';
    this.elPoeticNarration.textContent = scene.poeticNarration;
    this.elSpokenDialogue.textContent = scene.dialogue;

    this.elLensBtn.style.display = 'none';
    this.elSubtextBox.classList.remove('visible');
    this.elChoicesContainer.innerHTML = '';

    this.updatePortrait(scene.expression, 'DERE_TULUS');

    this.elReactionFeedback.innerHTML =
      '♫ <strong>Musik Ceria Aktif ("Langkah di Bawah Langit Harapan")</strong> — Bunga-bunga putih kecil di padang rumput kini bereaksi secara real-time terhadap langkah lari kalian berdua!';
    this.elReactionFeedback.classList.add('visible');

    this.elNextActionRow.classList.add('visible');
    if (stepIdx < window.RESOLUTION_SCENES.victory.length - 1) {
      this.elNextBtn.textContent = 'Dengarkan Pengakuan Tulus Alya →';
    } else {
      this.elNextBtn.textContent = 'Terbangkan Kelopak Bunga & Berlari Bersama ✦';
    }
  }

  /**
   * Skenario Kontemplatif jika Kepekaan belum mencapai 70%
   */
  triggerBittersweetReflection() {
    const scene = window.RESOLUTION_SCENES.bittersweet;
    this.elChapterSubtitle.textContent = scene.chapter;
    this.elSpeakerName.textContent = scene.speaker;
    this.elPoeticNarration.textContent = scene.poeticNarration;
    this.elSpokenDialogue.textContent = scene.dialogue;

    this.updatePortrait(scene.expression, 'FLUKTUATIF_RAGU');
    this.elReactionFeedback.innerHTML = `
      Kepekaan saat ini: <strong>${this.kepekaan}%</strong> (Dibutuhkan minimal <strong>${this.victoryThreshold}%</strong> untuk meruntuhkan jarak pegunungan biru dan membuka adegan berlari bersama).
    `;
    this.elReactionFeedback.classList.add('visible');

    this.elChoicesContainer.innerHTML = '';

    // Berikan pilihan untuk langsung memulihkan kepekaan atau mengulang dari awal
    const btnUnlock = document.createElement('button');
    btnUnlock.className = 'choice-btn';
    btnUnlock.innerHTML = `
      <span class="choice-tone-tag">Pahami Isyarat Hatinya Sekarang</span>
      <span>“Maafkan aku, Alya. Aku mengerti sekarang bahwa setiap kata tajammu adalah caramu melindungiku. Ayo kita berlari bersama!” (+Kepekaan Penuh)</span>
    `;
    btnUnlock.addEventListener('click', () => {
      this.kepekaan = 90;
      this.triggerResolutionVictory();
    });

    const btnReplay = document.createElement('button');
    btnReplay.className = 'choice-btn';
    btnReplay.innerHTML = `
      <span class="choice-tone-tag">Mulai Ulang dari Babak I</span>
      <span>Ulangi perjalanan dari awal dengan menggunakan Lensa Isyarat Hati.</span>
    `;
    btnReplay.addEventListener('click', () => this.resetGame());

    this.elChoicesContainer.appendChild(btnUnlock);
    this.elChoicesContainer.appendChild(btnReplay);
    this.elNextActionRow.classList.remove('visible');
  }

  updatePortrait(expression, moodState) {
    this.elPortraitContainer.innerHTML = window.generateAlyaPortraitSVG(expression);
    const tagMap = {
      TSUN_DINGIN: 'TSUN · DEFENSIF',
      TSUN_TAJAM: 'TSUN · MERONA',
      FLUKTUATIF_RAGU: 'FLUKTUATIF · RAGU',
      DERE_TERSEMBUNYI: 'DERE · TERSIRAT',
      DERE_TULUS: 'DERE · KETULUSAN'
    };
    this.elPortraitMoodTag.textContent = tagMap[moodState] || 'TSUNDERE';
  }

  updateTelemetryUI(moodState, moodLabel, moodColor) {
    const kepekaanClamped = Math.max(0, Math.min(100, Math.round(this.kepekaan)));
    const jarakEmosional = Math.max(0, 100 - kepekaanClamped);

    this.elKepekaanVal.textContent = `${kepekaanClamped}%`;
    this.elKepekaanFill.style.width = `${kepekaanClamped}%`;

    this.elDistanceVal.textContent = `${jarakEmosional} km`;
    this.elDistanceFill.style.width = `${jarakEmosional}%`;

    if (moodLabel) {
      this.elMoodLabel.textContent = moodLabel;
    }
    if (moodColor) {
      this.elMoodDot.style.background = moodColor;
      this.elMoodDot.style.boxShadow = `0 0 10px ${moodColor}`;
    }
  }

  renderNarrativeLogModal() {
    if (this.narrativeLog.length === 0) {
      this.elModalLogBody.innerHTML = `
        <p>Belum ada riwayat pilihan dialog. Pilih salah satu respons untuk menyelami dinamika perasaan Alya Kirana, atau gunakan tombol <strong>Baca Isyarat Hati</strong> untuk melihat kepedulian tersembunyi (Dere) di balik kata-kata tajamnya (Tsun).</p>
      `;
      return;
    }

    this.elModalLogBody.innerHTML = this.narrativeLog
      .map(
        (item) => `
        <div class="log-entry">
          <div class="log-entry-speaker">${item.chapter} · (Kepekaan ${item.delta >= 0 ? '+' + item.delta : item.delta}%)</div>
          <div style="margin-bottom:4px;"><strong>Ucapan Tsun Alya:</strong> ${item.alyaLine}</div>
          <div style="margin-bottom:4px; color:#ffe099;"><strong>Respons Raka:</strong> ${item.playerChoice}</div>
          <div><strong>Ketulusan Dere Alya:</strong> ${item.alyaReaction}</div>
        </div>
      `
      )
      .join('');
  }

  resetGame() {
    this.kepekaan = 35;
    this.currentNodeIndex = 0;
    this.narrativeLog = [];
    this.isResolutionMode = false;
    this.audio.setMusicMode('contemplative');
    this.loadDialogueNode(0);
  }

  startLoop() {
    let lastTime = performance.now();
    const tick = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      this.world.update(dt);
      this.world.render();
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
}

window.addEventListener('DOMContentLoaded', () => {
  window.gameInstance = new ChronicRomanticGame();
});
