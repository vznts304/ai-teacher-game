/* ==========================================================================
   js/audio.js — Optional WebAudio blips (off by default) + Read Aloud helper
   No external audio files or API calls.
   ========================================================================== */
(function () {
  window.AITeacher = window.AITeacher || {};

  var audioCtx = null;
  var soundEnabled = false;

  function ensureContext() {
    if (!audioCtx) {
      var Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) {
        audioCtx = new Ctx();
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(function () {});
    }
    return audioCtx;
  }

  function setEnabled(flag) {
    soundEnabled = Boolean(flag);
    if (soundEnabled) {
      play('tap');
    }
  }

  function isEnabled() {
    return soundEnabled;
  }

  function playTone(freq, duration, type, startDelay, gainPeak) {
    var ctx = ensureContext();
    if (!ctx) return;
    var now = ctx.currentTime + (startDelay || 0);
    var osc = ctx.createOscillator();
    var gain = ctx.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak || 0.12, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function play(kind) {
    if (!soundEnabled) return;
    try {
      if (kind === 'tap') {
        playTone(520, 0.07, 'sine', 0, 0.08);
      } else if (kind === 'good') {
        playTone(523.25, 0.11, 'triangle', 0, 0.12);
        playTone(659.25, 0.14, 'triangle', 0.09, 0.12);
      } else if (kind === 'bad') {
        playTone(260, 0.14, 'sawtooth', 0, 0.07);
        playTone(210, 0.18, 'sawtooth', 0.11, 0.07);
      } else if (kind === 'fanfare') {
        playTone(523.25, 0.12, 'triangle', 0, 0.13);
        playTone(659.25, 0.12, 'triangle', 0.11, 0.13);
        playTone(783.99, 0.14, 'triangle', 0.22, 0.13);
        playTone(1046.5, 0.3, 'triangle', 0.35, 0.15);
      }
    } catch (e) {
      // Ignore audio errors on restricted devices
    }
  }

  // Built-in offline browser Read Aloud (speechSynthesis)
  function canSpeak() {
    return typeof window.speechSynthesis !== 'undefined' && typeof window.SpeechSynthesisUtterance !== 'undefined';
  }

  function stopSpeaking() {
    if (canSpeak()) {
      try {
        window.speechSynthesis.cancel();
      } catch (e) {}
    }
  }

  function speakText(text, btnEl) {
    if (!canSpeak()) return;
    stopSpeaking();
    try {
      var utter = new window.SpeechSynthesisUtterance(text);
      utter.rate = 0.96;
      utter.pitch = 1.04;
      if (btnEl) {
        btnEl.classList.add('speaking');
        utter.onend = function () { btnEl.classList.remove('speaking'); };
        utter.onerror = function () { btnEl.classList.remove('speaking'); };
      }
      window.speechSynthesis.speak(utter);
    } catch (e) {}
  }

  window.AITeacher.audio = {
    setEnabled: setEnabled,
    isEnabled: isEnabled,
    play: play,
    canSpeak: canSpeak,
    speakText: speakText,
    stopSpeaking: stopSpeaking
  };
})();
