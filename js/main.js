/**
 * ============================================================================
 * MAIN CONTROLLER V2: CHRONIC ROMANTIC — PORTRAIT MOBILE APK EDITION
 * ============================================================================
 * Mengintegrasikan:
 * - Layar Judul, Auto-Save Offline (localStorage) & Meta-Progress 4 Ending
 * - Kontrol Jempol Portrait: Floating Virtual Analog 2.5D, Lompat, Lari & Tombol Kontekstual
 * - Walk-and-Talk lintas 4 Zona Bukit Bunga & Koleksi Tas Kenangan
 * - Typewriter Dialog + Live Animated SVG Portrait (Lip-sync, Kedip, Mahkota Bunga)
 * - Sistem Fokus Lensa Kepekaan (Tanpa Spoiler Gratis) & 3 Touch Mini-Games
 * - 4 Multi-Ending Filosofis Friedrich Nietzsche
 */

const SAVE_KEY_STATE = 'chronic_romantic_save_v2';
const SAVE_KEY_META = 'chronic_romantic_meta_v2';

class ChronicRomanticGame {
  constructor() {
    this.canvas = document.getElementById('world-canvas');
    this.audio = new window.AudioEngine();

    // Settings & Meta-Progression
    this.hapticEnabled = true;
    this.meta = this.loadMeta();

    // Active Playthrough State
    this.stageMode = 'title'; // 'title' | 'explore' | 'dialogue'
    this.kepekaan = 35;
    this.focusCharges = 2;
    this.currentNodeIndex = 0;
    this.nodeCompleted = false;
    this.awaitingNextNode = false;
    this.isFreeRunVictory = false;
    this.hasFlowerCrown = false;
    this.collectedItems = []; // array of hotspot IDs
    this.lensUnlockedNodes = {};
    this.narrativeLog = [];

    // Live Portrait & Typewriter State
    this.portraitState = {
      expression: 'look_away_sharp',
      moodState: 'TSUN_DINGIN',
      isBlinking: false,
      blinkCountdown: 2.8,
      mouthFrame: 0,
      windPhase: 0
    };
    this.typewriter = {
      fullText: '',
      charIndex: 0,
      isTyping: false,
      timer: null,
      onDone: null
    };

    this.toastTimer = null;

    // Initialize World & MiniGames
    this.world = new window.MeadowWorld(this.canvas, {
      onMove: (speedRatio) => this.audio.playFlowerRustle(speedRatio),
      onProximityChange: (target) => this.handleProximityUI(target)
    });

    this.miniGames = new window.PortraitMiniGames(this.audio, (ms) => this.vibrate(ms));

    this.cacheDOM();
    this.bindEvents();
    this.bindVirtualJoystick();
    this.refreshTitleScreen();
    this.setStageMode('title');
    this.startLoop();
  }

  vibrate(pattern = 18) {
    if (!this.hapticEnabled) return;
    if (navigator && typeof navigator.vibrate === 'function') {
      try {
        navigator.vibrate(pattern);
      } catch (_) {
        // Ignore on unsupported browsers
      }
    }
  }

  loadMeta() {
    try {
      const raw = localStorage.getItem(SAVE_KEY_META);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          unlockedEndings: Array.isArray(parsed.unlockedEndings) ? parsed.unlockedEndings : [],
          discoveredItems: Array.isArray(parsed.discoveredItems) ? parsed.discoveredItems : []
        };
      }
    } catch (_) {}
    return { unlockedEndings: [], discoveredItems: [] };
  }

  saveMeta() {
    try {
      localStorage.setItem(SAVE_KEY_META, JSON.stringify(this.meta));
    } catch (_) {}
  }

  hasSavedGame() {
    try {
      return Boolean(localStorage.getItem(SAVE_KEY_STATE));
    } catch (_) {
      return false;
    }
  }

  saveGameProgress() {
    if (this.isFreeRunVictory) return;
    try {
      const payload = {
        kepekaan: this.kepekaan,
        focusCharges: this.focusCharges,
        currentNodeIndex: this.currentNodeIndex,
        nodeCompleted: this.nodeCompleted,
        hasFlowerCrown: this.hasFlowerCrown,
        collectedItems: this.collectedItems,
        lensUnlockedNodes: this.lensUnlockedNodes,
        narrativeLog: this.narrativeLog,
        protagonistNormX: this.world.protagonist.wx / Math.max(1, this.world.worldWidth)
      };
      localStorage.setItem(SAVE_KEY_STATE, JSON.stringify(payload));
    } catch (_) {}
  }

  clearSavedGame() {
    try {
      localStorage.removeItem(SAVE_KEY_STATE);
    } catch (_) {}
  }

  cacheDOM() {
    this.elGameStage = document.getElementById('game-stage');
    this.elTransitionBloom = document.getElementById('transition-bloom');

    // Title Screen
    this.elTitleScreen = document.getElementById('title-screen');
    this.elTitleEndingsCount = document.getElementById('title-endings-count');
    this.elTitleItemsCount = document.getElementById('title-items-count');
    this.elBtnContinue = document.getElementById('btn-continue-game');
    this.elBtnNewGame = document.getElementById('btn-new-game');
    this.elBtnTitleGallery = document.getElementById('btn-title-gallery');

    // Compact Top HUD
    this.elBtnTelemetryPill = document.getElementById('btn-telemetry-pill');
    this.elTelemetryPopover = document.getElementById('telemetry-popover');
    this.elPopoverKepekaan = document.getElementById('popover-kepekaan');
    this.elChapterSubtitle = document.getElementById('chapter-subtitle');
    this.elKepekaanVal = document.getElementById('kepekaan-value');
    this.elKepekaanFill = document.getElementById('kepekaan-fill');
    this.elFocusBadge = document.getElementById('focus-charges-badge');
    this.elDistanceVal = document.getElementById('distance-value');
    this.elDistanceFill = document.getElementById('distance-fill');
    this.elMoodLabel = document.getElementById('mood-label');
    this.elMoodDot = document.getElementById('mood-dot');
    this.elZoneTimeLabel = document.getElementById('zone-time-label');

    this.elBtnOpenBag = document.getElementById('btn-open-bag');
    this.elBagCountBadge = document.getElementById('bag-count-badge');
    this.elBtnMeadowView = document.getElementById('btn-meadow-view');
    this.elModeToggleIcon = document.getElementById('mode-toggle-icon');
    this.elBtnOpenMenu = document.getElementById('btn-open-menu');

    // Objective & Toast
    this.elObjectiveText = document.getElementById('objective-text');
    this.elToast = document.getElementById('toast-notification');

    // Explore Controls
    this.elJoystickArea = document.getElementById('joystick-touch-area');
    this.elJoystickBase = document.getElementById('joystick-base');
    this.elJoystickKnob = document.getElementById('joystick-knob');
    this.elBtnContextAction = document.getElementById('btn-context-action');
    this.elContextIcon = document.getElementById('context-action-icon');
    this.elContextLabel = document.getElementById('context-action-label');
    this.elBtnJump = document.getElementById('btn-jump-action');
    this.elBtnDash = document.getElementById('btn-dash-action');

    // VN Dialogue Stage
    this.elPortraitWrap = document.getElementById('portrait-floating-wrap');
    this.elPortraitContainer = document.getElementById('portrait-svg-container');
    this.elPortraitMoodTag = document.getElementById('portrait-mood-tag');
    this.elPortraitEmote = document.getElementById('portrait-emote-bubble');
    this.elLensBtn = document.getElementById('toggle-lens-btn');
    this.elLensBtnText = document.getElementById('lens-btn-text');
    this.elBtnQuickExplore = document.getElementById('btn-quick-explore');

    this.elSubtextBox = document.getElementById('subtext-lens-box');
    this.elSubtextClue = document.getElementById('subtext-dere-clue');

    this.elDialogueCard = document.getElementById('vn-dialogue-card');
    this.elSpeakerName = document.getElementById('speaker-name');
    this.elSpeakerRole = document.getElementById('speaker-role');
    this.elTypingHint = document.getElementById('typing-skip-hint');
    this.elPoeticNarration = document.getElementById('poetic-narration');
    this.elSpokenDialogue = document.getElementById('spoken-dialogue');
    this.elBodyCue = document.getElementById('body-language-cue');
    this.elReactionFeedback = document.getElementById('reaction-feedback');
    this.elChoicesContainer = document.getElementById('choices-container');
    this.elNextActionRow = document.getElementById('next-action-row');
    this.elNextBtn = document.getElementById('next-scene-btn');

    // Nietzsche Ending Screen
    this.elEndingScreen = document.getElementById('ending-screen');
    this.elEndingCode = document.getElementById('ending-code-badge');
    this.elEndingTitle = document.getElementById('ending-title');
    this.elEndingSub = document.getElementById('ending-subtitle');
    this.elEndingEpilogue = document.getElementById('ending-epilogue-text');
    this.elEndingQuote = document.getElementById('ending-nietzsche-quote');
    this.elEndingSource = document.getElementById('ending-nietzsche-source');
    this.elEndingReflection = document.getElementById('ending-nietzsche-reflection');
    this.elEndingStats = document.getElementById('ending-stats-row');
    this.elBtnEndingFreerun = document.getElementById('btn-ending-freerun');
    this.elBtnEndingGallery = document.getElementById('btn-ending-gallery');
    this.elBtnEndingReplay = document.getElementById('btn-ending-replay');

    // Bottom Sheet Menu & Modals
    this.elMenuSheet = document.getElementById('bottom-menu-sheet');
    this.elBtnCloseMenu = document.getElementById('btn-close-menu');
    this.elBtnAudio = document.getElementById('btn-audio-toggle');
    this.elAudioLabel = document.getElementById('audio-label-text');
    this.elBtnHaptic = document.getElementById('btn-haptic-toggle');
    this.elHapticLabel = document.getElementById('haptic-label-text');
    this.elBtnLog = document.getElementById('btn-open-log');
    this.elBtnGallery = document.getElementById('btn-open-gallery');
    this.elBtnInstantResolution = document.getElementById('btn-instant-resolution');
    this.elBtnBackTitle = document.getElementById('btn-back-title');
    this.elBtnReset = document.getElementById('btn-reset-story');

    this.elModalBag = document.getElementById('modal-bag');
    this.elModalBagBody = document.getElementById('modal-bag-body');
    this.elBtnCloseBag = document.getElementById('btn-close-bag');

    this.elModalLog = document.getElementById('modal-log');
    this.elModalLogBody = document.getElementById('modal-log-body');
    this.elBtnCloseLog = document.getElementById('btn-close-log');

    this.elModalGallery = document.getElementById('modal-gallery');
    this.elModalGalleryBody = document.getElementById('modal-gallery-body');
    this.elBtnCloseGallery = document.getElementById('btn-close-gallery');
  }

  bindEvents() {
    const unlockAudio = () => {
      this.audio.init();
      window.removeEventListener('pointerdown', unlockAudio);
      window.removeEventListener('touchstart', unlockAudio);
      window.removeEventListener('keydown', unlockAudio);
    };
    window.addEventListener('pointerdown', unlockAudio, { passive: true });
    window.addEventListener('touchstart', unlockAudio, { passive: true });
    window.addEventListener('keydown', unlockAudio);

    // Title Screen Actions
    this.elBtnNewGame.addEventListener('click', () => {
      this.vibrate(20);
      this.startNewGame();
    });

    this.elBtnContinue.addEventListener('click', () => {
      this.vibrate(20);
      this.continueSavedGame();
    });

    this.elBtnTitleGallery.addEventListener('click', () => {
      this.vibrate(15);
      this.openGalleryModal();
    });

    // Top HUD Pill Popover
    this.elBtnTelemetryPill.addEventListener('click', (e) => {
      e.stopPropagation();
      this.vibrate(10);
      this.updateZoneTimeTelemetry();
      this.elTelemetryPopover.classList.toggle('visible');
    });

    window.addEventListener('pointerdown', (e) => {
      if (
        this.elTelemetryPopover.classList.contains('visible') &&
        !this.elTelemetryPopover.contains(e.target) &&
        !this.elBtnTelemetryPill.contains(e.target)
      ) {
        this.elTelemetryPopover.classList.remove('visible');
      }
    });

    // Mode Toggle (Explore <-> Dialogue)
    this.elBtnMeadowView.addEventListener('click', () => {
      this.vibrate(15);
      if (this.stageMode === 'dialogue') {
        this.setStageMode('explore');
      } else if (this.stageMode === 'explore') {
        if (this.isFreeRunVictory) {
          this.showToast('Mode Lari Bebas aktif — nikmati berlari bersama Alya!');
        } else {
          this.openCurrentChapterDialogue();
        }
      }
    });

    this.elBtnQuickExplore.addEventListener('click', () => {
      this.vibrate(14);
      this.setStageMode('explore');
    });

    // Tas Kenangan
    this.elBtnOpenBag.addEventListener('click', () => {
      this.vibrate(14);
      this.renderBagModal();
      this.elModalBag.classList.add('visible');
    });
    this.elBtnCloseBag.addEventListener('click', () => this.elModalBag.classList.remove('visible'));
    this.elModalBag.addEventListener('click', (e) => {
      if (e.target === this.elModalBag) this.elModalBag.classList.remove('visible');
    });

    // Right Thumb Exploration Buttons (Context Action, Jump, Dash)
    this.elBtnContextAction.addEventListener('click', () => {
      this.vibrate(22);
      this.triggerProximityInteraction();
    });

    this.elBtnJump.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      if (this.world.triggerJump()) {
        this.vibrate(14);
        this.audio.playJumpSound();
      }
    });

    const startDash = (e) => {
      e.preventDefault();
      this.vibrate(12);
      this.world.setDash(true);
      this.elBtnDash.classList.add('pressed');
    };
    const endDash = () => {
      this.world.setDash(false);
      this.elBtnDash.classList.remove('pressed');
    };
    this.elBtnDash.addEventListener('pointerdown', startDash);
    this.elBtnDash.addEventListener('pointerup', endDash);
    this.elBtnDash.addEventListener('pointercancel', endDash);
    this.elBtnDash.addEventListener('pointerleave', endDash);

    // Tap Dialogue Card to Instant-Complete Typewriter
    this.elDialogueCard.addEventListener('click', (e) => {
      if (e.target.closest('button')) return;
      if (this.typewriter.isTyping) {
        this.finishTypewriterInstantly();
      }
    });

    // Lensa Kepekaan (Fokus Hati)
    this.elLensBtn.addEventListener('click', () => {
      this.handleToggleLens();
    });

    // Next Button in Dialogue
    this.elNextBtn.addEventListener('click', () => {
      this.vibrate(16);
      this.handleNextStep();
    });

    // Bottom Sheet Menu
    this.elBtnOpenMenu.addEventListener('click', () => {
      this.vibrate(14);
      this.elMenuSheet.classList.add('visible');
    });
    this.elBtnCloseMenu.addEventListener('click', () => this.elMenuSheet.classList.remove('visible'));
    this.elMenuSheet.addEventListener('click', (e) => {
      if (e.target === this.elMenuSheet) this.elMenuSheet.classList.remove('visible');
    });

    this.elBtnAudio.addEventListener('click', () => {
      const muted = this.audio.toggleMute();
      this.elAudioLabel.textContent = muted ? 'Suara: Mati' : 'Suara: Aktif';
    });

    this.elBtnHaptic.addEventListener('click', () => {
      this.hapticEnabled = !this.hapticEnabled;
      this.elHapticLabel.textContent = this.hapticEnabled ? 'Getar: Aktif' : 'Getar: Mati';
      if (this.hapticEnabled) this.vibrate(20);
    });

    this.elBtnLog.addEventListener('click', () => {
      this.elMenuSheet.classList.remove('visible');
      this.renderNarrativeLogModal();
      this.elModalLog.classList.add('visible');
    });
    this.elBtnCloseLog.addEventListener('click', () => this.elModalLog.classList.remove('visible'));
    this.elModalLog.addEventListener('click', (e) => {
      if (e.target === this.elModalLog) this.elModalLog.classList.remove('visible');
    });

    this.elBtnGallery.addEventListener('click', () => {
      this.elMenuSheet.classList.remove('visible');
      this.openGalleryModal();
    });
    this.elBtnCloseGallery.addEventListener('click', () => this.elModalGallery.classList.remove('visible'));
    this.elModalGallery.addEventListener('click', (e) => {
      if (e.target === this.elModalGallery) this.elModalGallery.classList.remove('visible');
    });

    this.elBtnInstantResolution.addEventListener('click', () => {
      this.elMenuSheet.classList.remove('visible');
      this.kepekaan = 94;
      this.hasFlowerCrown = true;
      this.world.syncNarrativeState({
        kepekaan: this.kepekaan,
        moodState: 'DERE_TULUS',
        isRunningTogether: true,
        timeOfDay: 'hope',
        hasFlowerCrown: true
      });
      this.presentNietzscheEnding('dancing_star');
    });

    this.elBtnBackTitle.addEventListener('click', () => {
      this.elMenuSheet.classList.remove('visible');
      this.refreshTitleScreen();
      this.setStageMode('title');
    });

    this.elBtnReset.addEventListener('click', () => {
      this.elMenuSheet.classList.remove('visible');
      this.startNewGame();
    });

    // Ending Screen Buttons
    this.elBtnEndingFreerun.addEventListener('click', () => {
      this.vibrate(24);
      this.elEndingScreen.classList.add('hidden');
      this.isFreeRunVictory = true;
      this.elChapterSubtitle.textContent = 'Epilog · Langkah Bersama';
      this.audio.setMusicMode('cheerful');
      this.world.syncNarrativeState({
        kepekaan: Math.max(85, this.kepekaan),
        moodState: 'DERE_TULUS',
        isRunningTogether: true,
        timeOfDay: 'hope',
        hasFlowerCrown: this.hasFlowerCrown
      });
      this.world.spawnCelebrationPetals(65);
      this.setStageMode('explore');
      this.elObjectiveText.textContent =
        'Mode Berlari Bersama: Gunakan analog kiri & tombol Lompat untuk menyibak padang bunga putih bersama Alya!';
    });

    this.elBtnEndingGallery.addEventListener('click', () => {
      this.vibrate(15);
      this.openGalleryModal();
    });

    this.elBtnEndingReplay.addEventListener('click', () => {
      this.vibrate(20);
      this.elEndingScreen.classList.add('hidden');
      this.startNewGame();
    });
  }

  /**
   * Floating Virtual Analog Joystick untuk Jempol Kiri di Layar Portrait HP
   */
  bindVirtualJoystick() {
    let activePointerId = null;
    let originX = 0;
    let originY = 0;
    const maxRadius = 42;

    this.elJoystickArea.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      activePointerId = e.pointerId;
      this.elJoystickArea.setPointerCapture(e.pointerId);
      const rect = this.elJoystickBase.getBoundingClientRect();
      originX = rect.left + rect.width / 2;
      originY = rect.top + rect.height / 2;
      this.elJoystickBase.classList.add('active');
      updateStick(e.clientX, e.clientY);
    });

    const updateStick = (clientX, clientY) => {
      const dx = clientX - originX;
      const dy = clientY - originY;
      const dist = Math.hypot(dx, dy);
      const clampedDist = Math.min(maxRadius, dist);
      const angle = Math.atan2(dy, dx);
      const kx = Math.cos(angle) * clampedDist;
      const ky = Math.sin(angle) * clampedDist;

      this.elJoystickKnob.style.transform = `translate(${kx.toFixed(1)}px, ${ky.toFixed(1)}px)`;
      this.world.setJoystickInput(kx / maxRadius, ky / maxRadius, true);
    };

    this.elJoystickArea.addEventListener('pointermove', (e) => {
      if (e.pointerId !== activePointerId) return;
      updateStick(e.clientX, e.clientY);
    });

    const resetStick = (e) => {
      if (activePointerId !== null && e.pointerId !== undefined && e.pointerId !== activePointerId) return;
      activePointerId = null;
      this.elJoystickBase.classList.remove('active');
      this.elJoystickKnob.style.transform = 'translate(0px, 0px)';
      this.world.setJoystickInput(0, 0, false);
    };

    this.elJoystickArea.addEventListener('pointerup', resetStick);
    this.elJoystickArea.addEventListener('pointercancel', resetStick);
  }

  setStageMode(mode) {
    this.stageMode = mode;
    this.elGameStage.classList.remove('mode-title', 'mode-explore', 'mode-dialogue');
    this.elGameStage.classList.add(`mode-${mode}`);

    this.elTitleScreen.classList.toggle('visible', mode === 'title');
    this.world.exploreEnabled = mode === 'explore';

    if (mode === 'explore') {
      this.elModeToggleIcon.textContent = '💬';
      this.elBtnMeadowView.classList.add('active-mode');
    } else if (mode === 'dialogue') {
      this.elModeToggleIcon.textContent = '🌿';
      this.elBtnMeadowView.classList.remove('active-mode');
      this.world.setJoystickInput(0, 0, false);
    }
  }

  refreshTitleScreen() {
    this.elTitleEndingsCount.textContent = `${this.meta.unlockedEndings.length} / 4`;
    this.elTitleItemsCount.textContent = `${this.meta.discoveredItems.length} / 5`;
    this.elBtnContinue.classList.toggle('hidden', !this.hasSavedGame());
  }

  startNewGame() {
    this.clearSavedGame();
    this.audio.init();
    this.audio.setMusicMode('contemplative');

    this.kepekaan = 35;
    this.focusCharges = 2;
    this.currentNodeIndex = 0;
    this.nodeCompleted = false;
    this.awaitingNextNode = false;
    this.isFreeRunVictory = false;
    this.hasFlowerCrown = false;
    this.collectedItems = [];
    this.lensUnlockedNodes = {};
    this.narrativeLog = [];

    this.world.initHotspots();
    this.world.setProtagonistZonePosition(0.08);
    const firstNode = window.TSUNDERE_DIALOGUE_ARRAY[0];
    this.world.setAlyaZonePosition(firstNode.alyaNormX, true);
    this.world.showAlyaBubble(firstNode.ambientGreeting, 5.0);

    this.world.syncNarrativeState({
      kepekaan: this.kepekaan,
      moodState: firstNode.moodState,
      isRunningTogether: false,
      timeOfDay: firstNode.timeOfDay,
      hasFlowerCrown: false
    });

    this.prepareChapterState(0, false);
    this.setStageMode('explore');
    this.showToast('Babak I dimulai — dekati Alya atau cari kenangan di sekitar bukit!');
  }

  continueSavedGame() {
    try {
      const raw = localStorage.getItem(SAVE_KEY_STATE);
      if (!raw) {
        this.startNewGame();
        return;
      }
      const saved = JSON.parse(raw);
      this.audio.init();
      this.audio.setMusicMode('contemplative');

      this.kepekaan = saved.kepekaan ?? 35;
      this.focusCharges = saved.focusCharges ?? 2;
      this.currentNodeIndex = Math.min(
        window.TSUNDERE_DIALOGUE_ARRAY.length - 1,
        Math.max(0, saved.currentNodeIndex ?? 0)
      );
      this.nodeCompleted = false;
      this.awaitingNextNode = false;
      this.isFreeRunVictory = false;
      this.hasFlowerCrown = Boolean(saved.hasFlowerCrown);
      this.collectedItems = Array.isArray(saved.collectedItems) ? saved.collectedItems : [];
      this.lensUnlockedNodes = saved.lensUnlockedNodes || {};
      this.narrativeLog = Array.isArray(saved.narrativeLog) ? saved.narrativeLog : [];

      this.world.initHotspots();
      this.world.hotspots.forEach((hs) => {
        if (this.collectedItems.includes(hs.id)) hs.collected = true;
      });

      const node = window.TSUNDERE_DIALOGUE_ARRAY[this.currentNodeIndex];
      this.world.setProtagonistZonePosition(saved.protagonistNormX ?? Math.max(0.08, node.alyaNormX - 0.08));
      this.world.setAlyaZonePosition(node.alyaNormX, true);
      this.world.syncNarrativeState({
        kepekaan: this.kepekaan,
        moodState: node.moodState,
        isRunningTogether: false,
        timeOfDay: node.timeOfDay,
        hasFlowerCrown: this.hasFlowerCrown
      });

      this.prepareChapterState(this.currentNodeIndex, false);
      this.setStageMode('explore');
      this.showToast(`Melanjutkan ${node.chapter}`);
    } catch (_) {
      this.startNewGame();
    }
  }

  prepareChapterState(index, openDialogueImmediately = false) {
    const node = window.TSUNDERE_DIALOGUE_ARRAY[index];
    if (!node) return;

    this.currentNodeIndex = index;
    this.nodeCompleted = false;
    this.awaitingNextNode = false;

    this.elChapterSubtitle.textContent = node.chapter;
    this.elObjectiveText.textContent = node.exploreObjective;
    this.updateTelemetryUI(node.moodState, node.moodLabel, node.moodColor);
    this.updateBagAndFocusUI();

    this.world.setAlyaZonePosition(node.alyaNormX, false);
    this.world.syncNarrativeState({
      kepekaan: this.kepekaan,
      moodState: node.moodState,
      isRunningTogether: false,
      timeOfDay: node.timeOfDay,
      hasFlowerCrown: this.hasFlowerCrown
    });
    if (node.ambientGreeting) {
      this.world.showAlyaBubble(node.ambientGreeting, 5.5);
    }

    this.loadDialogueNodeDOM(index);
    if (openDialogueImmediately) {
      this.setStageMode('dialogue');
    }
  }

  openCurrentChapterDialogue() {
    if (this.awaitingNextNode) {
      this.setStageMode('dialogue');
      return;
    }
    this.loadDialogueNodeDOM(this.currentNodeIndex);
    this.setStageMode('dialogue');
  }

  handleProximityUI(target) {
    if (!target || this.isFreeRunVictory) {
      this.elBtnContextAction.classList.add('hidden');
      return;
    }
    this.elContextIcon.textContent = target.icon;
    this.elContextLabel.textContent = target.label;
    this.elBtnContextAction.classList.remove('hidden');
  }

  triggerProximityInteraction() {
    const target = this.world.activeProximityTarget;
    if (!target) return;

    if (target.type === 'hotspot') {
      const hs = target.data;
      if (!hs || hs.collected) return;
      hs.collected = true;
      if (!this.collectedItems.includes(hs.id)) {
        this.collectedItems.push(hs.id);
      }
      if (!this.meta.discoveredItems.includes(hs.id)) {
        this.meta.discoveredItems.push(hs.id);
        this.saveMeta();
      }
      this.focusCharges += hs.focusBonus || 1;
      this.audio.playCollectChime();
      this.world.spawnCelebrationPetals(16, hs.wx, hs.y - 16);
      this.world.activeProximityTarget = null;
      this.handleProximityUI(null);
      this.world.evaluateProximity();
      this.updateBagAndFocusUI();
      this.saveGameProgress();
      this.showToast(`${hs.icon} Ditemukan: ${hs.title} (+1 Fokus Lensa Hati)`);
      return;
    }

    if (target.type === 'alya') {
      this.openCurrentChapterDialogue();
    }
  }

  loadDialogueNodeDOM(index) {
    const node = window.TSUNDERE_DIALOGUE_ARRAY[index];
    if (!node) return;

    this.elChapterSubtitle.textContent = node.chapter;
    this.elSpeakerName.textContent = 'Alya Kirana';
    this.elSpeakerRole.textContent = node.zoneLabel;

    this.elPoeticNarration.textContent = node.poeticNarration;
    this.elBodyCue.textContent = `✦ Bahasa Tubuh: ${node.bodyCue}`;
    this.elSubtextClue.textContent = node.subtextHint;

    const alreadyUnlocked = Boolean(this.lensUnlockedNodes[node.id]);
    this.elSubtextBox.classList.toggle('visible', alreadyUnlocked);
    this.elLensBtn.style.display = 'inline-flex';
    this.refreshLensButtonLabel();

    this.elReactionFeedback.classList.remove('visible');
    this.elNextActionRow.classList.remove('visible');

    this.setPortraitMood(node.portraitExpression, node.moodState, node.emote);
    this.updateTelemetryUI(node.moodState, node.moodLabel, node.moodColor);

    this.startTypewriter(node.tsunSurface);
    this.renderChoicesForNode(node);
  }

  renderChoicesForNode(node) {
    const lensActive = Boolean(this.lensUnlockedNodes[node.id]);
    this.elChoicesContainer.innerHTML = '';
    const letters = ['A', 'B', 'C', 'D'];
    let visibleIdx = 0;

    node.choices.forEach((choice) => {
      if (choice.requiredItem && !this.collectedItems.includes(choice.requiredItem)) {
        return; // Sembunyikan opsi rahasia jika item kenangan belum ditemukan di dunia
      }

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'choice-btn' + (choice.requiredItem ? ' secret-choice' : '');

      const resonanceBadge =
        lensActive && choice.resonance
          ? '<span class="choice-lens-resonance" title="Selaras dengan subteks Dere">✦ Peka</span>'
          : '';

      btn.innerHTML = `
        <span class="choice-bullet">${letters[visibleIdx] || '•'}</span>
        <span>${choice.text}</span>
        ${resonanceBadge}
      `;

      btn.addEventListener('click', () => {
        this.vibrate(18);
        this.selectChoice(node, choice);
      });

      this.elChoicesContainer.appendChild(btn);
      visibleIdx++;
    });
  }

  handleToggleLens() {
    const node = window.TSUNDERE_DIALOGUE_ARRAY[this.currentNodeIndex];
    if (!node) return;

    if (this.lensUnlockedNodes[node.id]) {
      this.vibrate(10);
      this.elSubtextBox.classList.toggle('visible');
      return;
    }

    if (this.focusCharges <= 0) {
      this.vibrate([12, 40, 12]);
      this.showToast('Fokus Hati habis! Jelajahi bukit untuk mencari item kenangan (+Fokus).');
      return;
    }

    this.focusCharges--;
    this.lensUnlockedNodes[node.id] = true;
    this.vibrate(24);
    this.audio.playLensChime();
    this.updateBagAndFocusUI();
    this.refreshLensButtonLabel();
    this.elSubtextBox.classList.add('visible');

    if (!this.awaitingNextNode) {
      this.renderChoicesForNode(node);
    }
    this.saveGameProgress();
  }

  refreshLensButtonLabel() {
    const node = window.TSUNDERE_DIALOGUE_ARRAY[this.currentNodeIndex];
    const unlocked = node && this.lensUnlockedNodes[node.id];
    this.elLensBtn.classList.toggle('unlocked', Boolean(unlocked));
    this.elLensBtnText.textContent = unlocked ? 'Subteks Aktif' : `Lensa Hati (${this.focusCharges})`;
  }

  selectChoice(node, choice) {
    if (this.awaitingNextNode) return;
    this.awaitingNextNode = true;

    const miniGameType = choice.triggerMiniGame || node.miniGameAfterChoice || null;

    const applyChoiceOutcome = (mgBonus = 0) => {
      const totalDelta = choice.kepekaanDelta + mgBonus;
      this.kepekaan = Math.max(5, Math.min(100, this.kepekaan + totalDelta));
      this.audio.playChoiceChime(totalDelta);

      this.narrativeLog.push({
        chapter: node.chapter,
        alyaLine: node.tsunSurface,
        playerChoice: choice.text,
        alyaReaction: choice.alyaReaction,
        delta: totalDelta
      });

      const moodText =
        totalDelta >= 15
          ? 'Dere Terbuka (+Kepekaan Tinggi)'
          : totalDelta > 0
          ? 'Hati Melunak (+Kepekaan)'
          : 'Perisai Tsun Menguat';
      const moodColor = totalDelta >= 15 ? '#4cd137' : totalDelta > 0 ? '#f5b041' : '#e87a90';

      this.setPortraitMood(choice.reactionExpression, choice.reactionMood, choice.reactionEmote || '');
      this.updateTelemetryUI(choice.reactionMood, moodText, moodColor);

      this.elBodyCue.textContent = '';
      this.startTypewriter(choice.alyaReaction);

      const sign = totalDelta >= 0 ? `+${totalDelta}` : `${totalDelta}`;
      this.elReactionFeedback.innerHTML = `<strong>[Kepekaan ${sign}%]</strong> ${choice.narratorFeedback}`;
      this.elReactionFeedback.classList.add('visible');

      this.elChoicesContainer.innerHTML = '';
      this.elNextActionRow.classList.add('visible');

      const isLastNode = this.currentNodeIndex >= window.TSUNDERE_DIALOGUE_ARRAY.length - 1;
      this.elNextBtn.textContent = isLastNode
        ? 'Saksikan Takdir Akhir Perjalanan ✦'
        : 'Lanjutkan Perjalanan di Bukit →';

      if (totalDelta >= 12) {
        this.world.spawnCelebrationPetals(20, this.world.heroine.wx, this.world.heroine.y - 44);
      }

      this.world.syncNarrativeState({
        kepekaan: this.kepekaan,
        moodState: choice.reactionMood,
        isRunningTogether: false,
        hasFlowerCrown: this.hasFlowerCrown
      });

      this.nodeCompleted = true;
      this.saveGameProgress();
    };

    if (miniGameType) {
      this.elChoicesContainer.innerHTML = '';
      this.miniGames.start(miniGameType, (result) => {
        if (result && result.crownCrafted) {
          this.hasFlowerCrown = true;
          this.showToast('🌼 Alya kini mengenakan Mahkota Bunga Putih buatanmu!');
        }
        if (result && result.itemUnlocked === 'saputangan_bordir' && !this.collectedItems.includes('saputangan_telaga')) {
          // Bonus fokus karena menangkap saputangan di angin
          this.focusCharges += 1;
          this.updateBagAndFocusUI();
        }
        applyChoiceOutcome(result ? result.kepekaanBonus || 0 : 0);
      });
    } else {
      applyChoiceOutcome(0);
    }
  }

  handleNextStep() {
    if (this.typewriter.isTyping) {
      this.finishTypewriterInstantly();
      return;
    }

    const nextIdx = this.currentNodeIndex + 1;
    if (nextIdx < window.TSUNDERE_DIALOGUE_ARRAY.length) {
      this.prepareChapterState(nextIdx, false);
      this.setStageMode('explore');
      const nextNode = window.TSUNDERE_DIALOGUE_ARRAY[nextIdx];
      this.showToast(`Alya melangkah menuju ${nextNode.zoneLabel} — susul dia!`);
      this.saveGameProgress();
    } else {
      this.evaluateAndTriggerNietzscheEnding();
    }
  }

  /**
   * Menentukan 1 dari 4 Ending Filosofis Friedrich Nietzsche berdasarkan Kepekaan & Mahkota Bunga
   */
  evaluateAndTriggerNietzscheEnding() {
    let endingKey = 'mountain_wanderer';
    if (this.kepekaan >= 80 && this.hasFlowerCrown) {
      endingKey = 'dancing_star';
    } else if (this.kepekaan >= 72) {
      endingKey = 'amor_fati';
    } else if (this.kepekaan >= 50) {
      endingKey = 'eternal_recurrence';
    } else {
      endingKey = 'mountain_wanderer';
    }
    this.clearSavedGame();
    this.presentNietzscheEnding(endingKey);
  }

  presentNietzscheEnding(endingKey) {
    const ending = window.NIETZSCHE_ENDINGS[endingKey] || window.NIETZSCHE_ENDINGS.amor_fati;

    if (!this.meta.unlockedEndings.includes(ending.id)) {
      this.meta.unlockedEndings.push(ending.id);
      this.saveMeta();
    }

    this.vibrate([25, 60, 35]);
    this.elTransitionBloom.classList.add('active');

    if (ending.isVictoryRun) {
      this.audio.setMusicMode('cheerful');
    } else {
      this.audio.setMusicMode('contemplative');
    }

    setTimeout(() => {
      this.world.syncNarrativeState({
        kepekaan: this.kepekaan,
        moodState: ending.isVictoryRun ? 'DERE_TULUS' : 'FLUKTUATIF_RAGU',
        isRunningTogether: ending.isVictoryRun,
        timeOfDay: ending.isVictoryRun ? 'hope' : 'twilight',
        hasFlowerCrown: this.hasFlowerCrown
      });
      if (ending.isVictoryRun) {
        this.world.spawnCelebrationPetals(75);
      }

      this.elEndingCode.textContent = ending.code;
      this.elEndingTitle.textContent = ending.title;
      this.elEndingSub.textContent = ending.subtitle;
      this.elEndingEpilogue.textContent = ending.epilogue;
      this.elEndingQuote.textContent = ending.nietzscheQuote;
      this.elEndingSource.textContent = ending.nietzscheSource;
      this.elEndingReflection.textContent = ending.nietzscheReflection;

      this.elEndingStats.innerHTML = `
        <span class="ending-stat-pill">Kepekaan Akhir: <strong>${Math.round(this.kepekaan)}%</strong></span>
        <span class="ending-stat-pill">Kenangan: <strong>${this.collectedItems.length} / 5</strong></span>
        <span class="ending-stat-pill">Ending Terbuka: <strong>${this.meta.unlockedEndings.length} / 4</strong></span>
      `;

      this.setStageMode('explore');
      this.elEndingScreen.classList.remove('hidden');

      setTimeout(() => {
        this.elTransitionBloom.classList.remove('active');
      }, 600);
    }, 520);
  }

  /**
   * Typewriter Engine + Lip-Sync Potret SVG Hidup
   */
  startTypewriter(text) {
    if (this.typewriter.timer) {
      clearInterval(this.typewriter.timer);
      this.typewriter.timer = null;
    }

    this.typewriter.fullText = text;
    this.typewriter.charIndex = 0;
    this.typewriter.isTyping = true;
    this.elSpokenDialogue.textContent = '';
    this.elTypingHint.style.visibility = 'visible';
    this.elPortraitWrap.classList.add('speaking');

    let tickCounter = 0;
    this.typewriter.timer = setInterval(() => {
      this.typewriter.charIndex += 2;
      if (this.typewriter.charIndex >= this.typewriter.fullText.length) {
        this.finishTypewriterInstantly();
        return;
      }

      this.elSpokenDialogue.textContent = this.typewriter.fullText.slice(0, this.typewriter.charIndex);
      tickCounter++;
      this.portraitState.mouthFrame = (tickCounter % 3 === 0) ? 2 : (tickCounter % 2 === 0 ? 1 : 0);
      this.refreshPortraitSVG();

      if (tickCounter % 3 === 0) {
        this.audio.playTypeTick((tickCounter % 4) * 28);
      }
    }, 26);
  }

  finishTypewriterInstantly() {
    if (this.typewriter.timer) {
      clearInterval(this.typewriter.timer);
      this.typewriter.timer = null;
    }
    this.typewriter.isTyping = false;
    this.elSpokenDialogue.textContent = this.typewriter.fullText;
    this.elTypingHint.style.visibility = 'hidden';
    this.elPortraitWrap.classList.remove('speaking');
    this.portraitState.mouthFrame = 0;
    this.refreshPortraitSVG();
  }

  setPortraitMood(expression, moodState, emote = '') {
    this.portraitState.expression = expression || 'look_away_sharp';
    this.portraitState.moodState = moodState || 'TSUN_DINGIN';

    const tagMap = {
      TSUN_DINGIN: 'TSUN · DEFENSIF',
      TSUN_TAJAM: 'TSUN · MERONA',
      FLUKTUATIF_RAGU: 'FLUKTUATIF · RAGU',
      DERE_TERSEMBUNYI: 'DERE · TERSIRAT',
      DERE_TULUS: 'DERE · KETULUSAN'
    };
    this.elPortraitMoodTag.textContent = tagMap[moodState] || 'TSUNDERE';

    if (emote) {
      this.elPortraitEmote.textContent = emote;
      this.elPortraitEmote.classList.add('visible');
    } else {
      this.elPortraitEmote.classList.remove('visible');
    }

    this.refreshPortraitSVG();
  }

  refreshPortraitSVG() {
    const windOffset = Math.sin(this.portraitState.windPhase) * 2.2;
    this.elPortraitContainer.innerHTML = window.generateAlyaPortraitSVG({
      expression: this.portraitState.expression,
      isBlinking: this.portraitState.isBlinking,
      mouthFrame: this.portraitState.mouthFrame,
      hasFlowerCrown: this.hasFlowerCrown,
      windOffset
    });
  }

  updateLivePortraitAnimation(dt) {
    if (this.stageMode !== 'dialogue') return;
    const prevBlink = this.portraitState.isBlinking;
    this.portraitState.windPhase += dt * 2.3;
    this.portraitState.blinkCountdown -= dt;

    if (this.portraitState.blinkCountdown <= 0) {
      this.portraitState.isBlinking = !this.portraitState.isBlinking;
      this.portraitState.blinkCountdown = this.portraitState.isBlinking
        ? 0.13
        : 2.5 + Math.random() * 2.6;
    }

    if (prevBlink !== this.portraitState.isBlinking && !this.typewriter.isTyping) {
      this.refreshPortraitSVG();
    }
  }

  updateTelemetryUI(moodState, moodLabel, moodColor) {
    const clamped = Math.max(0, Math.min(100, Math.round(this.kepekaan)));
    const distanceKm = Math.max(0, 100 - clamped);

    this.elKepekaanVal.textContent = `${clamped}%`;
    this.elKepekaanFill.style.width = `${clamped}%`;
    this.elPopoverKepekaan.textContent = `${clamped}%`;

    this.elDistanceVal.textContent = `${distanceKm} km`;
    this.elDistanceFill.style.width = `${distanceKm}%`;

    if (moodLabel) this.elMoodLabel.textContent = moodLabel;
    if (moodColor) {
      this.elMoodDot.style.background = moodColor;
      this.elMoodDot.style.boxShadow = `0 0 9px ${moodColor}`;
    }
    this.updateZoneTimeTelemetry();
  }

  updateZoneTimeTelemetry() {
    const zone = this.world.getCurrentZoneInfo();
    const timeNames = {
      day: 'Siang Cerah',
      golden: 'Golden Hour',
      twilight: 'Senja Lembayung',
      hope: 'Langit Harapan'
    };
    this.elZoneTimeLabel.textContent = `${zone.name} · ${timeNames[this.world.timeOfDay] || 'Siang'}`;
  }

  updateBagAndFocusUI() {
    this.elFocusBadge.textContent = `✦ ${this.focusCharges}`;
    this.elBagCountBadge.textContent = `${this.collectedItems.length}`;
    this.refreshLensButtonLabel();
  }

  showToast(message) {
    if (this.toastTimer) clearTimeout(this.toastTimer);
    this.elToast.textContent = message;
    this.elToast.classList.add('visible');
    this.toastTimer = setTimeout(() => {
      this.elToast.classList.remove('visible');
    }, 3200);
  }

  renderBagModal() {
    const allHotspots = this.world.hotspots;
    const crownSection = this.hasFlowerCrown
      ? `
        <div class="bag-card-item" style="border-color: rgba(247, 201, 72, 0.65);">
          <div class="log-entry-speaker">👑 Mahkota Bunga Putih (Dipakai Alya)</div>
          <div>Rangkaian 5 kuntum bunga putih berkelopak enam yang kini menghiasi rambut Alya dan membuka jalan menuju Secret Ending Zarathustra.</div>
        </div>
      `
      : '';

    const itemsMarkup = allHotspots
      .map((hs) => {
        const found = this.collectedItems.includes(hs.id);
        return `
          <div class="bag-card-item" style="opacity: ${found ? '1' : '0.52'};">
            <div class="log-entry-speaker">${found ? hs.icon : '🔒'} ${found ? hs.title : 'Kenangan Belum Ditemukan'}</div>
            <div>${found ? hs.description : 'Jelajahi 4 zona bukit bunga putih saat Mode Eksplorasi untuk menemukan kenangan ini (+1 Fokus Lensa Hati & opsi dialog rahasia).'}</div>
          </div>
        `;
      })
      .join('');

    this.elModalBagBody.innerHTML = crownSection + itemsMarkup;
  }

  renderNarrativeLogModal() {
    if (this.narrativeLog.length === 0) {
      this.elModalLogBody.innerHTML = `
        <p>Belum ada catatan percakapan di perjalanan ini. Dekati Alya di bukit bunga dan pilih responsmu untuk merekam jejak hati kalian.</p>
      `;
      return;
    }

    this.elModalLogBody.innerHTML = this.narrativeLog
      .map(
        (item) => `
          <div class="log-entry">
            <div class="log-entry-speaker">${item.chapter} · (Kepekaan ${item.delta >= 0 ? '+' + item.delta : item.delta}%)</div>
            <div style="margin-bottom:4px;"><strong>Alya:</strong> ${item.alyaLine}</div>
            <div style="margin-bottom:4px; color:#ffe099;"><strong>Raka:</strong> ${item.playerChoice}</div>
            <div><strong>Reaksi Alya:</strong> ${item.alyaReaction}</div>
          </div>
        `
      )
      .join('');
  }

  openGalleryModal() {
    const endingsList = Object.values(window.NIETZSCHE_ENDINGS);
    this.elModalGalleryBody.innerHTML = endingsList
      .map((end) => {
        const unlocked = this.meta.unlockedEndings.includes(end.id);
        return `
          <div class="gallery-card-item ${unlocked ? 'unlocked' : ''}">
            <div class="log-entry-speaker">${unlocked ? '✦' : '🔒'} ${end.code}</div>
            <div style="font-family: var(--font-serif); font-size: 1.15rem; color: #fff3d1; font-weight: 700; margin-bottom: 4px;">
              ${unlocked ? end.title : 'Takdir Filosofis Belum Terbuka'}
            </div>
            ${
              unlocked
                ? `
                  <div style="font-style: italic; color: #ffe099; margin-bottom: 4px;">${end.nietzscheQuote}</div>
                  <div style="font-size: 0.74rem; color: #bcdffb; margin-bottom: 6px;">${end.nietzscheSource}</div>
                  <div style="font-size: 0.8rem;">${end.nietzscheReflection}</div>
                `
                : `<div style="font-size: 0.8rem;"><strong>Syarat Membuka:</strong> ${end.unlockHint}</div>`
            }
          </div>
        `;
      })
      .join('');

    this.elModalGallery.classList.add('visible');
  }

  startLoop() {
    let lastTime = performance.now();
    const tick = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      this.world.update(dt);
      this.world.render();
      this.updateLivePortraitAnimation(dt);
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
}

window.addEventListener('DOMContentLoaded', () => {
  window.gameInstance = new ChronicRomanticGame();
});
